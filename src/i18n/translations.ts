import { emailHref } from "../lib/inquiry";

export const translations = {
  ja: {
    nav: {
      about: "ABOUT",
      journey: "JOURNEY",
      portfolio: "PORTFOLIO",
      tools: "COFFEE TOOLS",
      work: "WORK",
      contact: "CONTACT",
      insights: "INSIGHTS",
      products: "SERVICES"
    },
    hero: {
      title: "MASAKI KONO",
      subtitle: "コーヒーの専門性、グローバルな経験、ビジネスの視点。",
      tagline: "焙煎・法人営業・ツール開発",
      valueProp: "日本・オーストラリア・ノルウェー・英国で培ったコーヒーの専門性と法人営業・AI活用の経験を生かし、品質向上や事業の成長に取り組んでいます。",
      careerCta: "キャリアを見る",
      toolsCta: "コーヒーツールを試す",
      contactCta: "お問い合わせ",
      highlightsTitle: "数字で見るキャリア",
      highlights: [
        { value: "4", unit: "か国", label: "就業経験", detail: "日本・豪州・ノルウェー・英国" },
        { value: "865", unit: "点", label: "TOEICスコア", detail: "2026年11月受験" },
        { value: "約20", unit: "施設", label: "法人営業で担当した病院", detail: "日本ストライカー" },
        { value: "初", unit: "", label: "BEANDYの英国卸売受注", detail: "市場開拓開始から3か月以内" }
      ],
      scroll: "SCROLL"
    },
    about: {
      title: "IDENTITY",
      content: "日本ストライカーで3年間、医療機器の法人営業を担当しました。医師や看護師に製品の使い方を聞き、現場に合う提案を考える。今も、そこが私の仕事の出発点です。\n\n東京、メルボルン、オスロ、ロンドンで約6年半、コーヒーの抽出から新人教育、焙煎、品質管理まで経験しました。英国では抽出デモを通じてドリッパーの使い勝手を伝え、BEANDY初の英国卸売受注につなげました。"
    },
    journey: {
      title: "CAREER JOURNEY",
      items: [
        {
          year: "2025.02 – 2026.10",
          location: "London, UK",
          companies: ["Old Spike Roastery", "La Tostadora", "Glass Coffee"],
          place: "ロンドン・イギリス",
          role: "焙煎・バリスタ・英国市場開拓",
          description: "Old Spike Roastery（2025年2〜8月）を経て、La Tostadora（2025年8月〜2026年10月）でDiedrich（12kg）を使い、週約450kgを焙煎。IKAWAでサンプルを焙煎し、カッピングの結果を焙煎プロファイルに反映しました。生豆・焙煎豆の在庫管理と出荷を担当し、Glass Coffee（2025年11月〜2026年9月）でもバリスタを兼務しました。\n\n2026年4〜10月は、業務委託でBEANDYの英国市場を開拓。約40社に計100回以上アプローチし、抽出デモから英語での条件交渉まで担当。開始から3か月以内に同ブランド初の英国卸売受注を獲得し、10月に帰国しました。"
        },
        {
          year: "2024.01 – 2024.12",
          location: "Oslo, Norway",
          companies: ["Supreme Roastworks", "Fuglen"],
          place: "オスロ・ノルウェー",
          role: "バリスタ・焙煎アシスタント",
          description: "Supreme Roastworksで浅煎りの抽出と品質管理を学びました。3月からはFuglen Coffee Roastersを兼務し、Probatでの本焙煎補助とROESTでのサンプル焙煎を担当しました。"
        },
        {
          year: "2022.09 – 2023.07",
          location: "Melbourne, Australia",
          companies: ["Axil Coffee Roasters"],
          place: "メルボルン・オーストラリア",
          role: "バリスタ・トレーナー",
          description: "Axil Coffee Roastersで、1日に数百杯を提供する店舗の抽出と新人教育を担当。複数の店舗で、それぞれの作業手順に合わせてチームを支えました。"
        },
        {
          year: "2019.12 – 2022.08",
          location: "Tokyo, Japan",
          companies: ["Starbucks Reserve Roastery Tokyo"],
          place: "東京・日本",
          role: "バリスタ・トレーナー",
          description: "スターバックス リザーブ ロースタリー 東京で抽出、ラテアート、新人教育を担当。店舗全体で1日最大約1,500杯を提供する環境で、チームの抽出品質をそろえる指導に取り組みました。入社から約1年間は、平日はエンジニアとして働き、土日は同店でバリスタを務めました。"
        },
        {
          year: "2016.04 – 2019.03",
          location: "Tokyo, Japan",
          companies: ["日本ストライカー"],
          place: "東京・日本",
          role: "医療機器の法人営業",
          description: "日本ストライカーで千葉県内の病院を中心に約20施設を担当。医師・看護師に聞いた課題をもとに人工関節や手術用機器を提案し、購買部門や販売代理店との価格交渉から導入後のフォローまで担いました。"
        },
        {
          year: "〜 2016",
          location: "Japan",
          place: "日本",
          role: "大学時代・徒歩で日本縦断",
          description: "大学時代、徒歩での日本縦断を完遂。"
        }
      ]
    },
    bench: {
        title: "EY CALCULATOR",
        description: "豆の量、抽出量、TDS（濃度）から、瞬時に抽出収率（Extraction Yield）を計算します。理想的な一杯を科学的に再現するためのバリスタツールです。",
        currentlyBrewing: "BREW PARAMETERS",
        roastProfile: "EXTRACTION ANALYSIS",
        notes: "BREW RATIO",
        insights: {
          under: "抽出不足（アンダー）の傾向です。より細かい挽き目にするか、温度を上げる、または抽出時間を延ばすことを検討してください。",
          over: "過抽出（オーバー）の傾向です。粗めの挽き目にするか、温度を下げる、または抽出を早めに切り上げることで調整してください。",
          ideal: "理想的な収率です。豆のポテンシャルと甘みが最もバランス良く表現されているポイントです。"
        }
    },
    products: process.env.NEXT_PUBLIC_SERVICES === "enabled" ? {
      title: "SERVICES",
      content: "カフェのWebサイト制作と、海外で働きたい方のための個別相談を承ります。",
      items: [
        {
          id: "cafe-web-design",
          name: "カフェ・ロースター向けWeb制作",
          price: "¥30,000〜",
          description: "カフェ・ロースタリー向けの小規模なWebサイト。コーヒー業界での実務経験を生かし、お客様がメニューや営業時間、アクセスをスマホで確認できるサイトを制作します。",
          scopeTitle: "基本制作プラン",
          scope: ["1ページ・スマートフォン対応", "メニュー・営業時間・アクセス・SNSへの導線", "ご提供いただいた写真と文章を掲載", "初稿後の軽微な修正2回"],
          scopeNote: "日英対応、追加ページ、更新代行は別途見積もり。独自ドメイン・有料サービス・EC・予約システムは基本プランに含まれません。納期・費用は制作前に合意します。相談だけでも構いません。",
          image: "/images/laughing-laptop.jpg",
          checkoutUrl: emailHref,
          buttonText: "Web制作をメールで相談する"
        },
        {
          id: "wh-migration-consulting",
          name: "ワーホリ・移住相談",
          price: "¥1,500 / 30分",
          description: "東京、メルボルン、オスロ、ロンドンで働いた経験をもとに、渡航前の準備や現地での仕事探しについて私が直接お答えします。仮予約後、メールでお支払い方法をご案内します。お支払いの確認後に予約が確定します。",
          schedule: "平日 21:00・21:30・22:00 開始（日本時間）",
          image: "/images/Iceland.jpg",
          checkoutUrl: "https://calendar.app.google/ekrsVZwBTgKx9YnV8",
          buttonText: "Google カレンダーで仮予約"
        }
      ],
      buyNow: "申し込む",
      checkoutRedirect: "リダイレクト中..."
    } : null,
    insights: {
      title: "THOUGHT LEADERSHIP",
      content: "日々の開発や焙煎、海外生活での気づきを言語化し、体系的なナレッジとして発信しています。",
      articles: [
        {
          date: "2024.03",
          category: "Coffee",
          title: "BEANDY Silk Dripper | 友人自作のドリッパーを勝手にレビュー",
          link: "https://note.com/masaki_19931015/n/n8eccb7cfd839",
          image: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg?auto=compress&cs=tinysrgb&w=800&v=6"
        },
        {
          date: "2024.02",
          category: "LifeHack",
          title: "アトピーと食事によるパフォーマンス改善（生存戦略）",
          link: "https://note.com/masaki_19931015/n/n38fa05000094",
          image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=1000&v=2"
        },
        {
          date: "2024.01",
          category: "Career",
          title: "メルボルンでバリスタの仕事が見つかって思うこと",
          link: "https://note.com/masaki_19931015/n/n005581aa2811",
          image: "https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800&v=6"
        }
      ],
      readMore: "READ ON NOTE"
    },
    contact: {
      title: "CONTACT",
      content: "お仕事のご依頼やご質問など、お気軽にご連絡ください。",
      resume: "LINKEDIN PROFILE"
    },
    footer: {
      builtWith: "Designed & Built with AI"
    }
  },
  en: {
    nav: {
      about: "ABOUT",
      journey: "JOURNEY",
      portfolio: "PORTFOLIO",
      tools: "COFFEE TOOLS",
      work: "WORK",
      contact: "CONTACT",
      insights: "INSIGHTS",
      products: "SERVICES"
    },
    hero: {
      title: "MASAKI KONO",
      subtitle: "Coffee Expertise. Global Experience. Business Mindset.",
      tagline: "Roasting, B2B sales and software development",
      valueProp: "I bring together specialty coffee experience across Japan, Australia, Norway and the UK, B2B sales and AI-assisted development to improve coffee quality and support business growth.",
      careerCta: "Explore My Career",
      toolsCta: "Explore Coffee Tools",
      contactCta: "Get in touch",
      highlightsTitle: "Career in numbers",
      highlights: [
        { value: "4", unit: "countries", label: "International work experience", detail: "Japan · Australia · Norway · UK" },
        { value: "865", unit: "", label: "TOEIC score", detail: "November 2026 test" },
        { value: "~20", unit: "", label: "Hospital accounts managed", detail: "Stryker Japan" },
        { value: "1st", unit: "", label: "BEANDY UK wholesale order", detail: "Within 3 months of starting UK outreach" }
      ],
      scroll: "SCROLL"
    },
    about: {
      title: "IDENTITY",
      content: "I spent three years selling medical devices at Stryker Japan. I learned to start each conversation by asking doctors and nurses how they used the equipment. I still start there.\n\nOver roughly six and a half years in specialty coffee, I brewed coffee, trained baristas and roasted beans in Tokyo, Melbourne, Oslo and London. In the UK, I showed buyers how BEANDY’s dripper worked by brewing coffee for them. Those demos helped me secure the brand’s first UK wholesale order."
    },
    journey: {
      title: "CAREER JOURNEY",
      items: [
        {
          year: "2025.02 – 2026.10",
          location: "London, UK",
          companies: ["Old Spike Roastery", "La Tostadora", "Glass Coffee"],
          place: "London, UK",
          role: "Roaster, Barista & UK Sales",
          description: "After working at Old Spike Roastery (Feb–Aug 2025), I roasted about 450 kg a week on a 12 kg Diedrich at La Tostadora (Aug 2025–Oct 2026). I sample-roasted on an IKAWA, adjusted profiles after cupping and managed green and roasted coffee stock and dispatch. I also worked shifts at Glass Coffee (Nov 2025–Sep 2026).\n\nFrom April to October 2026, I represented BEANDY in the UK on contract. My outreach included over 100 interactions with around 40 businesses. I demonstrated the dripper and negotiated terms in English. I secured the brand’s first UK wholesale order within three months and returned to Japan in October."
        },
        {
          year: "2024.01 – 2024.12",
          location: "Oslo, Norway",
          companies: ["Supreme Roastworks", "Fuglen"],
          place: "Oslo, Norway",
          role: "Barista & Assistant Roaster",
          description: "At Supreme Roastworks, I studied light-roast brewing and quality control. In March I also joined Fuglen Coffee Roasters, where I assisted with production roasts on a Probat and roasted samples on a ROEST."
        },
        {
          year: "2022.09 – 2023.07",
          location: "Melbourne, Australia",
          companies: ["Axil Coffee Roasters"],
          place: "Melbourne, Australia",
          role: "Barista & Trainer",
          description: "At Axil Coffee Roasters, I trained new baristas and worked across several cafés, adapting to different workflows in stores serving hundreds of drinks a day."
        },
        {
          year: "2019.12 – 2022.08",
          location: "Tokyo, Japan",
          companies: ["Starbucks Reserve Roastery Tokyo"],
          place: "Tokyo, Japan",
          role: "Barista & Trainer",
          description: "At Starbucks Reserve Roastery Tokyo, I trained new baristas in brewing and latte art, helping the team maintain consistent quality as the store served up to 1,500 drinks a day. For about my first year there, I worked as an engineer on weekdays and as a barista at the roastery on weekends."
        },
        {
          year: "2016.04 – 2019.03",
          location: "Tokyo, Japan",
          companies: ["Stryker Japan"],
          place: "Tokyo, Japan",
          role: "Medical Device Sales",
          description: "At Stryker Japan, I managed around 20 accounts, mainly hospitals in Chiba. I worked with doctors and nurses to select joint implants and surgical tools, negotiated pricing with procurement teams and distributors, and supported customers after purchase."
        },
        {
          year: "Until 2016",
          place: "Japan",
          location: "Japan",
          role: "University & Walking Across Japan",
          description: "I walked the length of Japan while at university."
        }
      ]
    },
    bench: {
        title: "EY CALCULATOR",
        description: "Instantly calculate Extraction Yield from dose, yield, and TDS. A professional barista tool to scientifically reproduce the perfect cup.",
        currentlyBrewing: "BREW PARAMETERS",
        roastProfile: "EXTRACTION ANALYSIS",
        notes: "BREW RATIO",
        insights: {
          under: "Indicative of under-extraction. Consider using a finer grind, increasing water temperature, or extending the brew time.",
          over: "Indicative of over-extraction. Consider using a coarser grind, lowering water temperature, or cutting the brew slightly shorter.",
          ideal: "Ideal extraction yield. This is the sweet spot where the coffee's potential and sweetness are most balanced."
        }
    },
    products: process.env.NEXT_PUBLIC_SERVICES === "enabled" ? {
      title: "SERVICES",
      content: "Website design for coffee businesses and one-to-one advice on working abroad.",
      items: [
        {
          id: "cafe-web-design",
          name: "Web Design for Cafés & Roasters",
          price: "From ¥30,000",
          description: "A compact, mobile-friendly website for cafés and roasteries, informed by my experience in specialty coffee. Help customers find your menu, opening hours and location.",
          scopeTitle: "Starter website package",
          scope: ["One mobile-friendly page", "Menu, opening hours, directions and social links", "Your supplied photos and text", "Two rounds of minor revisions"],
          scopeNote: "Bilingual content, extra pages and ongoing updates are quoted separately. Custom domains, paid services, ecommerce and booking systems are excluded. We agree on timing and price before work starts. Enquiries are welcome.",
          image: "/images/laughing-laptop.jpg",
          checkoutUrl: emailHref,
          buttonText: "EMAIL ABOUT WEB DESIGN"
        },
        {
          id: "wh-migration-consulting",
          name: "Working Holidays & Moving Abroad",
          price: "¥1,500 / 30 mins",
          description: "I’ll answer your questions about moving abroad and finding work, drawing on my experience in Tokyo, Melbourne, Oslo and London. After you request a time, I’ll email payment instructions. Your session is confirmed once payment is received.",
          schedule: "Weekdays at 21:00, 21:30 or 22:00 JST",
          image: "/images/Iceland.jpg",
          checkoutUrl: "https://calendar.app.google/ekrsVZwBTgKx9YnV8",
          buttonText: "REQUEST A TIME ON GOOGLE CALENDAR"
        }
      ],
      buyNow: "BOOK NOW",
      checkoutRedirect: "Redirecting..."
    } : null,
    insights: {
      title: "THOUGHT LEADERSHIP",
      content: "Articulating and structuring daily discoveries from software engineering, coffee roasting, and global living into actionable knowledge.",
      articles: [
        {
          date: "2024.03",
          category: "Coffee",
          title: "BEANDY Silk Dripper | Reviewing my friend's custom dripper",
          link: "https://note.com/masaki_19931015/n/n8eccb7cfd839",
          image: "https://images.pexels.com/photos/374885/pexels-photo-374885.jpeg?auto=compress&cs=tinysrgb&w=800&v=6"
        },
        {
          date: "2024.02",
          category: "LifeHack",
          title: "Performance Optimization through Diet and Atopic Dermatitis Management",
          link: "https://note.com/masaki_19931015/n/n38fa05000094",
          image: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=1000&v=2"
        },
        {
          date: "2024.01",
          category: "Career",
          title: "Reflections on Finding a Barista Job in Melbourne",
          link: "https://note.com/masaki_19931015/n/n005581aa2811",
          image: "https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=800&v=6"
        }
      ],
      readMore: "READ ON NOTE"
    },
    contact: {
      title: "CONTACT",
      content: "Get in touch with questions, project ideas or collaboration requests.",
      resume: "LINKEDIN PROFILE"
    },
    footer: {
      builtWith: "Designed & Built with AI"
    }
  }
};
