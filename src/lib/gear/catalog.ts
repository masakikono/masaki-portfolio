export type GearId = "neo" | "switch" | "aeropress" | "silk";
export const gearCatalog = [
  {id:"neo",name:"HARIO V60 NEO",slug:"v60-neo",ja:"円錐型の透過式抽出。注湯と挽き目を調整しながら、自分の好みを探りたい方に。",en:"A conical pour-over brewer for exploring pouring technique and grind size.",typeJa:"透過式",typeEn:"Pour-over"},
  {id:"switch",name:"HARIO V60 Switch",slug:"v60-switch",ja:"浸漬式と透過式を一つの器具で比較。抽出の幅を広げたい方に。",en:"Compare immersion and percolation with one brewer.",typeJa:"浸漬・透過式",typeEn:"Immersion / pour-over"},
  {id:"aeropress",name:"AeroPress Original",slug:"aeropress-original",ja:"浸漬と手動加圧を使う抽出器具。少量の抽出やレシピの比較に。",en:"A compact immersion and manual-pressure brewer for small servings and recipe experiments.",typeJa:"浸漬・加圧式",typeEn:"Immersion / pressure"},
  {id:"silk",name:"BEANDY Silk Dripper",slug:"beandy-silk",ja:"一杯分のハンドドリップを楽しむための選択肢。注湯や抽出時間の変化を比較してみましょう。",en:"An option for single-cup hand brewing. Compare pouring and brew time to find your preference.",typeJa:"透過式",typeEn:"Pour-over"},
] as const satisfies readonly {id:GearId;name:string;slug:string;ja:string;en:string;typeJa:string;typeEn:string}[];
export const silkDisclosure = {
  ja:"利益相反の開示：運営者は過去にBEANDYの英国市場開拓・代理店営業に携わりました。",
  en:"Disclosure: the site owner previously worked on BEANDY’s UK market development and distribution sales.",
};
