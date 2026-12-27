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
      subtitle: "Coffee · Business · Technology",
      tagline: "焙煎・法人営業・ツール開発",
      valueProp: "4か国でコーヒーの抽出と焙煎に携わってきました。日本のコーヒー器具ブランド初の英国卸売受注を獲得し、焙煎や抽出に役立つツールも作っています。",
      scroll: "SCROLL"
    },
    about: {
      title: "IDENTITY",
      content: "日本ストライカーで3年間、医療機器の法人営業を担当しました。医師や看護師に製品の使い方を聞き、現場に合う提案を考える。今も、そこが私の仕事の出発点です。\n\n東京、メルボルン、オスロ、ロンドンで約6年半、コーヒーの抽出から新人教育、焙煎、品質管理まで経験しました。英国では抽出デモを通じてドリッパーの使い勝手を伝え、BEANDY初の英国卸売受注につなげました。\n\n焙煎の記録をもっと手軽に読み取れたら。そんな現場での疑問から、焙煎曲線の画像を解析するツールを試作しています。"
    },
    work: {
      title: "CASE STUDIES",
      subtitle: "焙煎記録の分析や抽出の調整を支えるツールと、その開発過程を紹介します。",
      projects: {
        artera: {
          name: "ARTERA Strategist",
          role: "Frontend Developer (Next.js / AI Integration)",
          problem: "コーヒー焙煎のデータ分析が手動で煩雑であり、再現性の高いプロファイル作成に時間がかかっていた。",
          solution: "Vision AIを活用した画像解析機能を実装。焙煎チャートのスクリーンショットから数値を自動抽出し、AIによる改善提案を行うダッシュボードを構築。",
          result: "焙煎データの入力と分析を効率化することを目的としたプロトタイプ。定量的な効果は未検証。"
        }
      },
      otherProjects: [
        {
          name: "EY Calculator",
          role: "Design & Development (Next.js / React)",
          description: "豆量・抽出量・TDSから抽出収率（Extraction Yield）を即時計算するバリスタ向けWebツール。現場の抽出調整を科学的にサポートします。",
          link: "/bench",
          linkLabel: "ツールを試す"
        },
        {
          name: "This Portfolio Site",
          role: "Design & Development (Next.js / Tailwind CSS / Three.js)",
          description: "本サイト自体もAIを活用して設計・開発。日英2言語対応、3D演出、アニメーションを実装したフルスタックプロジェクトです。",
          link: "https://github.com/masakikono/masaki-portfolio",
          linkLabel: "GitHubを見る"
        }
      ]
    },
    journey: {
      title: "CAREER JOURNEY",
      items: [
        {
          year: "2025.02 – 2026.10",
          location: "London, UK",
          role: "焙煎・バリスタ・英国市場開拓",
          description: "Old Spike Roastery（2025年2〜8月）を経て、La Tostadora（2025年8月〜2026年10月）でDiedrich（12kg）を使い、週約450kgを焙煎。IKAWAでサンプルを焙煎し、カッピングの結果を焙煎プロファイルに反映しました。生豆・焙煎豆の在庫管理と出荷を担当し、Glass Coffee（2025年11月〜2026年9月）でもバリスタを兼務しました。\n\n2026年4〜10月は、業務委託でBEANDYの英国市場を開拓。約40社に計100回以上アプローチし、抽出デモから英語での条件交渉まで担当。開始から3か月以内に同ブランド初の英国卸売受注を獲得し、10月に帰国しました。"
        },
        {
          year: "2024.01 – 2024.12",
          location: "Oslo, Norway",
          role: "バリスタ・焙煎アシスタント",
          description: "Supreme Roastworksで浅煎りの抽出と品質管理を学びました。3月からはFuglen Coffee Roastersを兼務し、Probatでの本焙煎補助とROESTでのサンプル焙煎を担当しました。"
        },
        {
          year: "2022.09 – 2023.07",
          location: "Melbourne, Australia",
          role: "バリスタ・トレーナー",
          description: "Axil Coffee Roastersで、1日に数百杯を提供する店舗の抽出と新人教育を担当。複数の店舗で、それぞれの作業手順に合わせてチームを支えました。"
        },
        {
          year: "2019.12 – 2022.08",
          location: "Tokyo, Japan",
          role: "バリスタ・トレーナー",
          description: "スターバックス リザーブ ロースタリー 東京で抽出、ラテアート、新人教育を担当。店舗全体で1日最大約1,500杯を提供する環境で、チームの抽出品質をそろえる指導に取り組みました。入社から約1年間は、平日はエンジニアとして働き、土日は同店でバリスタを務めました。"
        },
        {
          year: "2016.04 – 2019.03",
          location: "Tokyo, Japan",
          role: "医療機器の法人営業",
          description: "日本ストライカーで千葉県内の病院を中心に約20施設を担当。医師・看護師に聞いた課題をもとに人工関節や手術用機器を提案し、購買部門や販売代理店との価格交渉から導入後のフォローまで担いました。"
        },
        {
          year: "〜 2016",
          location: "Japan",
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
    products: {
      title: "SERVICES",
      content: "ポートレート撮影とワーホリ・移住相談。実体験を生かした2つのサービスです。",
      items: [
        {
          id: "portrait-photography",
          name: "ポートレート撮影",
          price: "¥3,000",
          description: "あなたの自然な魅力とプロフェッショナルな一面を引き出すポートレート撮影を行います。",
          image: "/images/laughing-outdoors.jpg",
          checkoutUrl: "/contact?service=portrait#inquiry",
          buttonText: "詳細を問い合わせる"
        },
        {
          id: "wh-migration-consulting",
          name: "ワーホリ・移住コンサル相談",
          price: "¥1,500 / 30分",
          description: "海外でのワーキングホリデーや移住に関する個別コンサルティング。実体験に基づいたリアルな戦略とアドバイスを提供します。",
          image: "/images/Iceland.jpg",
          checkoutUrl: "https://calendar.app.google/ekrsVZwBTgKx9YnV8",
          buttonText: "予約する (Google Calendar)"
        }
      ],
      buyNow: "申し込む",
      checkoutRedirect: "リダイレクト中...",
      features: [
        {
          title: "Real Experience",
          description: "東京・メルボルン・オスロ・ロンドン。4カ国での就労・移住経験に基づくリアルなアドバイス。"
        },
        {
          title: "Easy Booking",
          description: "Googleカレンダーから直接予約可能。時差を考慮した柔軟なスケジュール調整に対応します。"
        },
        {
          title: "Direct Communication",
          description: "仲介なし。ご相談から実施まで、すべて本人が直接対応します。"
        }
      ]
    },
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
      title: "LET'S TALK ABOUT YOUR PROJECT",
      content: "コーヒー関連のコンサルティング、または15分のカジュアル面談を受け付けております。お気軽にご連絡ください。",
      bookCall: "15-MIN DISCOVERY CALL",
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
      subtitle: "Coffee · Business · Technology",
      tagline: "Roasting, B2B sales and software development",
      valueProp: "I’ve worked in specialty coffee across four countries, helped a Japanese coffee equipment brand win its first UK wholesale order and built tools for roasters and baristas.",
      scroll: "SCROLL"
    },
    about: {
      title: "IDENTITY",
      content: "I spent three years selling medical devices at Stryker Japan. I learned to start each conversation by asking doctors and nurses how they used the equipment. I still start there.\n\nOver roughly six and a half years in specialty coffee, I brewed coffee, trained baristas and roasted beans in Tokyo, Melbourne, Oslo and London. In the UK, I showed buyers how BEANDY’s dripper worked by brewing coffee for them. Those demos helped me secure the brand’s first UK wholesale order.\n\nI also build tools for the tasks I know from the roastery. My prototype reads data from screenshots of roast curves so roasters can spend less time entering figures by hand."
    },
    work: {
      title: "CASE STUDIES",
      subtitle: "Tools I’ve built to help roasters review batches and baristas adjust their brews.",
      projects: {
        artera: {
          name: "ARTERA Strategist",
          role: "Frontend Developer (Next.js / AI Integration)",
          problem: "Manually copying data from roast charts made it hard to compare batches.",
          solution: "I built a dashboard that uses computer vision to extract data from roast charts and AI to suggest profile adjustments.",
          result: "The prototype works with screenshots. I haven’t measured time savings or accuracy yet."
        }
      },
      otherProjects: [
        {
          name: "EY Calculator",
          role: "Design & Development (Next.js / React)",
          description: "A web tool for baristas that instantly calculates Extraction Yield from dose, beverage weight, and TDS — bringing scientific precision to everyday brewing.",
          link: "/bench",
          linkLabel: "Try the tool"
        },
        {
          name: "This Portfolio Site",
          role: "Design & Development (Next.js / Tailwind CSS / Three.js)",
          description: "This site itself is a full-stack project designed and built with AI — featuring bilingual support, 3D visuals, and motion design.",
          link: "https://github.com/masakikono/masaki-portfolio",
          linkLabel: "View on GitHub"
        }
      ]
    },
    journey: {
      title: "CAREER JOURNEY",
      items: [
        {
          year: "2025.02 – 2026.10",
          location: "London, UK",
          role: "Roaster, Barista & UK Sales",
          description: "After working at Old Spike Roastery (Feb–Aug 2025), I roasted about 450 kg a week on a 12 kg Diedrich at La Tostadora (Aug 2025–Oct 2026). I sample-roasted on an IKAWA, adjusted profiles after cupping and managed green and roasted coffee stock and dispatch. I also worked shifts at Glass Coffee (Nov 2025–Sep 2026).\n\nFrom April to October 2026, I represented BEANDY in the UK on contract. My outreach included over 100 interactions with around 40 businesses. I demonstrated the dripper and negotiated terms in English. I secured the brand’s first UK wholesale order within three months and returned to Japan in October."
        },
        {
          year: "2024.01 – 2024.12",
          location: "Oslo, Norway",
          role: "Barista & Assistant Roaster",
          description: "At Supreme Roastworks, I studied light-roast brewing and quality control. In March I also joined Fuglen Coffee Roasters, where I assisted with production roasts on a Probat and roasted samples on a ROEST."
        },
        {
          year: "2022.09 – 2023.07",
          location: "Melbourne, Australia",
          role: "Barista & Trainer",
          description: "At Axil Coffee Roasters, I trained new baristas and worked across several cafés, adapting to different workflows in stores serving hundreds of drinks a day."
        },
        {
          year: "2019.12 – 2022.08",
          location: "Tokyo, Japan",
          role: "Barista & Trainer",
          description: "At Starbucks Reserve Roastery Tokyo, I trained new baristas in brewing and latte art, helping the team maintain consistent quality as the store served up to 1,500 drinks a day. For about my first year there, I worked as an engineer on weekdays and as a barista at the roastery on weekends."
        },
        {
          year: "2016.04 – 2019.03",
          location: "Tokyo, Japan",
          role: "Medical Device Sales",
          description: "At Stryker Japan, I managed around 20 accounts, mainly hospitals in Chiba. I worked with doctors and nurses to select joint implants and surgical tools, negotiated pricing with procurement teams and distributors, and supported customers after purchase."
        },
        {
          year: "Until 2016",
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
    products: {
      title: "SERVICES",
      content: "From portrait photography to migration consulting — personal services grounded in real experience across four countries.",
      items: [
        {
          id: "portrait-photography",
          name: "Portrait Photography",
          price: "¥3,000",
          description: "Professional portrait photography sessions to capture your natural essence and unique story.",
          image: "/images/laughing-outdoors.jpg",
          checkoutUrl: "/contact?service=portrait#inquiry",
          buttonText: "CONTACT FOR DETAILS"
        },
        {
          id: "wh-migration-consulting",
          name: "WH & Migration Consulting",
          price: "¥1,500 / 30 mins",
          description: "1-on-1 consulting services for overseas working holidays and migration. Real advice based on authentic global experiences.",
          image: "/images/Iceland.jpg",
          checkoutUrl: "https://calendar.app.google/ekrsVZwBTgKx9YnV8",
          buttonText: "BOOK A CONSULTATION"
        }
      ],
      buyNow: "BOOK NOW",
      checkoutRedirect: "Redirecting...",
      features: [
        {
          title: "Real Experience",
          description: "Advice grounded in hands-on work and migration experience across Tokyo, Melbourne, Oslo, and London."
        },
        {
          title: "Easy Booking",
          description: "Book directly via Google Calendar. Flexible scheduling across time zones."
        },
        {
          title: "Direct Communication",
          description: "No middlemen. Every inquiry and session is handled personally, end to end."
        }
      ]
    },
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
      title: "LET'S TALK ABOUT YOUR PROJECT",
      content: "Accepting coffee-related consulting or 15-minute casual discovery calls. Please feel free to reach out.",
      bookCall: "15-MIN DISCOVERY CALL",
      resume: "LINKEDIN PROFILE"
    },
    footer: {
      builtWith: "Designed & Built with AI"
    }
  }
};
