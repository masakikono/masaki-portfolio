from pathlib import Path
from lxml import html,etree
import json,re,mimetypes,shutil
from urllib.parse import urlsplit,unquote
from playwright.sync_api import sync_playwright
d=Path('growth-release-cf/out').resolve()
v=Path('growth-release/.next/server/app').resolve()
origin='https://masakikono-portfolio.pages.dev'
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9','x':'http://www.w3.org/1999/xhtml'}
root=etree.parse(str(d/'sitemap.xml'))
urls=root.xpath('//s:loc/text()',namespaces=ns)
assert len(urls)==28 and len(set(urls))==28
slugs=['extraction-yield','roast-development-time-ratio','v60-neo','v60-switch','beandy-silk','aeropress-original','coffee-taste-adjustment','coffee-cupping-cva']
def parse(p):return html.parse(str(p),parser=html.HTMLParser(encoding='utf-8'))
for url in urls:
 r=url.removeprefix(origin).strip('/') or 'index'
 tree=parse(d/(r+'.html'))
 assert tree.xpath('//link[@rel="canonical"]/@href')[0].rstrip('/')==url.rstrip('/'),r
 assert not tree.xpath('//meta[@name="robots" and contains(@content,"noindex")]'),r
assert not any(x in url for x in ['/members','/api','/resume','/cafe-demo'] for url in urls)
for lang in ['ja','en']:
 for slug in slugs:
  route=('/ja' if lang=='ja' else '')+'/insights/coffee/'+slug
  doc=parse(d/(route.strip('/')+'.html'))
  assert doc.xpath('//article/@lang')==[lang]
  alternates={e.get('hreflang'):e.get('href') for e in doc.xpath('//link[@rel="alternate"]')}
  assert alternates=={'ja':origin+'/ja/insights/coffee/'+slug,'en':origin+'/insights/coffee/'+slug,'x-default':origin+'/insights/coffee/'+slug},route
  arr=[json.loads(x) for x in doc.xpath('//script[@type="application/ld+json"]/text()')]
  assert any(x.get('@type')=='Article' and x.get('inLanguage')==lang and x.get('mainEntityOfPage')==origin+route for x in arr)
  if slug in ['coffee-taste-adjustment','coffee-cupping-cva'] and lang=='ja':
   count=len(re.sub(r'\s+','',''.join(doc.xpath('//article//section/p//text()'))))
   assert count>=2500,(slug,count)
  assert len(doc.xpath('//article//h1'))==1 and len(doc.xpath('//article//h2'))>=4
  assert not doc.xpath('//script[contains(@src,"cloudflareinsights")]')
  vercel=parse(v/(route.strip('/')+'.html'))
  assert vercel.xpath('//link[@rel="canonical"]/@href')==[origin+route]
  assert not vercel.xpath('//a[contains(@href,"hb.afl.rakuten.co.jp")]')
  assert not vercel.xpath('//a[@href="/members"]')
for route in ['members','members/privacy','resume','products/cafe-demo']:
 assert parse(d/(route+'.html')).xpath('//meta[@name="robots" and contains(@content,"noindex")]')
assert 'Disallow: /api/' in (d/'robots.txt').read_text()
print('28 sitemap URLs, 16 article pages + reciprocal hreflang and Article markup, Vercel canonical, private noindex: PASS',flush=True)
# local-only browser intercept: no real account, no traffic to production, never send affiliate requests.
snapshots=[];failures=[]
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox'])
 for viewport in [{'width':390,'height':844},{'width':1366,'height':920}]:
  ctx=browser.new_context(viewport=viewport,locale='ja-JP',reduced_motion='reduce')
  member=False
  def intercept(route):
   u=urlsplit(route.request.url)
   if u.scheme!='https' or u.netloc!='masakikono-portfolio.pages.dev':
    route.abort();return
   path=unquote(u.path).strip('/')
   if path.startswith('api/members/'):
    payload={'guest':not member} if path.endswith('ad-state') else {'signedIn':member,'subscribed':False}
    route.fulfill(json=payload);return
   if path.startswith('api/'):
    route.fulfill(status=404,body='');return
   if path=='' : path='index'
   if '..' in path.split('/') or path.startswith('_worker') or path.startswith('_routes'):route.abort();return
   base=d/path
   if 'RSC' in {k.upper() for k in route.request.headers} or '_rsc=' in u.query:
    candidates=[Path(str(base)+'.txt'),base]
   else:candidates=[Path(str(base)+'.html'),base,base/'index.html']
   target=next((f for f in candidates if f.is_file() and f.resolve().is_relative_to(d)),None)
   if target:
    c='text/x-component' if target.suffix=='.txt' and '_rsc=' in u.query else (mimetypes.guess_type(target.name)[0] or 'application/octet-stream')
    route.fulfill(path=str(target),content_type=c)
   else:route.fulfill(status=404,body='')
  ctx.route('**/*',intercept)
  page=ctx.new_page(); errors=[]
  page.on('pageerror',lambda e:errors.append(str(e)))
  for lang in ['ja','en']:
   for slug in slugs:
    route=('/ja' if lang=='ja' else '')+'/insights/coffee/'+slug
    page.goto(origin+route,wait_until='domcontentloaded')
    page.locator('article h1').wait_for(state='visible')
    page.wait_for_function('document.documentElement.lang === '+json.dumps(lang))
    assert page.locator('article').get_attribute('lang')==lang
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'),route
    assert page.locator('article a[href="/bench"],article a[href="/roast-timer"],article a[href="/brew-advisor"]').count()>=1,route
    if slug.startswith('v60') or slug in ['beandy-silk','aeropress-original']:
     page.locator('[data-affiliate-placement]').wait_for(timeout=7000)
     assert page.locator('[data-affiliate-placement]').count()==1
     assert page.locator('[data-affiliate-placement] a').get_attribute('rel')=='nofollow sponsored noopener'
    if viewport['width']==390:
     snapshots.append(dict(route=route,lang=lang,slug=slug,markup=page.locator('main').evaluate('(e)=>e.outerHTML')))
   # directly verify dark mode switch
   page.locator('select[aria-label="表示テーマ"],select[aria-label="Color theme"]').select_option('dark')
   page.wait_for_function('document.documentElement.dataset.theme === "dark"')
   page.locator('select[aria-label="表示テーマ"],select[aria-label="Color theme"]').select_option('light')
   page.wait_for_function('document.documentElement.dataset.theme === "light"')
  # actual language alternate full navigation (anchor)
  page.goto(origin+'/ja/insights/coffee/extraction-yield')
  page.locator('article a[hreflang=en]').click()
  page.wait_for_url('**/insights/coffee/extraction-yield')
  page.wait_for_function('document.documentElement.lang === "en"')
  assert page.locator('article').get_attribute('lang')=='en'
  # Verify both new guide links from the corresponding existing tool, in both languages.
  for lang in ['ja','en']:
   prefix='/ja' if lang=='ja' else ''
   # Set language by visiting an actual locale-specific guide first.
   page.goto(origin+prefix+'/insights/coffee/coffee-taste-adjustment')
   page.wait_for_function('document.documentElement.lang === '+json.dumps(lang))
   for tool, slug in [('brew-advisor','coffee-taste-adjustment'),('cup-journal','coffee-cupping-cva')]:
    page.goto(origin+'/'+tool)
    a=page.locator('main a[href="'+prefix+'/insights/coffee/'+slug+'"]')
    a.wait_for(state='visible')
    a.click()
    page.wait_for_url('**'+prefix+'/insights/coffee/'+slug)
    page.locator('article h1').wait_for()
    assert page.locator('article a[href="/'+tool+'"]').count()>=1
    assert page.locator('[data-affiliate-placement]').count()==0
  # member ads suppressed by mocked status, verify actual markup
  member=True
  page.goto(origin+'/ja/insights/coffee/v60-neo')
  page.locator('a[href="/members"]').first.wait_for(state='visible')
  assert page.locator('[data-affiliate-placement]').count()==0
  assert page.locator('a[href="/members"]').count()>=1
  # list navigates correctly in Japanese and English
  for lang in ['ja','en']:
   page.goto(origin+('/ja' if lang=='ja' else '')+'/insights/coffee/extraction-yield')
   page.wait_for_function('document.documentElement.lang === '+json.dumps(lang))
   page.locator('article a[href="/insights"]').click()
   page.wait_for_url('**/insights')
   expected=('/ja' if lang=='ja' else '')+'/insights/coffee/extraction-yield'
   page.locator('main a[href="'+expected+'"]').wait_for()
   assert page.locator('main a[href^="'+('/ja' if lang=='ja' else '')+'/insights/coffee/"]').count()==8
  print('browser',viewport,'16 pages, language navigation, theme, 8 list links, member no ads: PASS; JS errors:',errors[:3],flush=True)
  failures.extend(errors)
  ctx.close()
 browser.close()
assert not failures,failures
Path('growth-snapshots.json').write_text(json.dumps(snapshots,ensure_ascii=False))
