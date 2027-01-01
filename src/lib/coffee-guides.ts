type Copy = {
  title: string;
  description: string;
  sections: { title: string; body: string }[];
  exercise: string;
};
export type CoffeeGuide = {
  slug: string;
  ja: Copy;
  en: Copy;
  tools: { href: string; ja: string; en: string }[];
};

export const coffeeGuides: CoffeeGuide[] = [
  {
    slug: "v60-switch",
    ja: {
      title: "V60 Switch：浸漬と透過を比較する",
      description: "抽出方法の違いを理解し、自分の好みを再現するための実践ガイド。",
      sections: [
        {title:"浸漬と透過の違い",body:"浸漬式は粉を一定時間湯に浸し、透過式は湯を粉の層に通します。Switchは両方の方法を試せる器具です。味の違いを器具だけで決めつけず、粉と湯の接触時間、注湯、挽き目も含めて考えます。"},
        {title:"比較条件をそろえる",body:"例えば粉15gに湯240g（1:16）を出発点にします。同じ豆と水を使い、湯温と挽き目を固定します。メーカーの使用方法に従って浸漬と透過の二通りを試し、抽出終了までの時間と出来上がり量を記録しましょう。これは比較用の例であり、公式レシピや最適値ではありません。"},
        {title:"味を記録して一つずつ調整する",body:"少し冷めてから香り、酸味、甘さ、苦味、後味を比較します。次に変える条件は一つだけにすると、結果を解釈しやすくなります。"},
      ],
      exercise:"2種類の抽出を試し、好みの理由と次に変える条件を記録してみましょう。",
    },
    en: {
      title:"V60 Switch: comparing immersion and percolation",
      description:"A practical guide to comparing brew methods and reproducing the cup you prefer.",
      sections:[
        {title:"Understand the two methods",body:"Immersion keeps grounds in contact with water for a period of time; percolation passes water through a coffee bed. The Switch allows both approaches. Consider contact time, pouring and grind size instead of attributing every taste difference to the brewer."},
        {title:"Keep the comparison controlled",body:"Start with 15 g of coffee and 240 g of water (1:16), for example. Use the same beans, water, temperature and grind. Follow the manufacturer's instructions for both methods and record the total brew time and beverage weight. This is a comparison exercise, not an official or optimal recipe."},
        {title:"Record taste and change one variable",body:"Allow cups to cool slightly, then compare aroma, acidity, sweetness, bitterness and finish. Change only one variable in your next brew so the result is easier to interpret."},
      ],
      exercise:"Try both methods, record why you prefer one, and choose a single variable to change next.",
    },
    tools:[{href:"/brew-advisor",ja:"抽出の味改善ツール",en:"Brew Taste Advisor"},{href:"/bench",ja:"抽出収率計算",en:"EY Calculator"}],
  },
  {
    "slug": "v60-neo",
    "ja": {
      "title": "V60 NEO：透過式抽出を調整する",
      "description": "注湯・挽き目・抽出時間を比較し、自分の好みを見つける。",
      "sections": [
        {
          "title": "基準のレシピを作る",
          "body": "同じ豆と水を使い、粉量、湯量、湯温、挽き目を記録します。例えば15gの粉に240gの湯を使い、メーカーの説明に従って抽出します。"
        },
        {
          "title": "注湯方法を比較する",
          "body": "湯を注ぐ回数や速度を一つずつ変え、抽出時間と味を比較します。流れの速さだけで品質を判断しないようにしましょう。"
        },
        {
          "title": "挽き目を調整する",
          "body": "酸味、甘さ、苦味、後味を記録します。次の一杯では挽き目など一つの条件だけを変え、結果を比較しましょう。"
        }
      ],
      "exercise": "同じ豆で注湯方法を一つだけ変えて比較しましょう。"
    },
    "en": {
      "title": "V60 NEO: adjusting pour-over brewing",
      "description": "Compare pouring, grind and brew time to find your preference.",
      "sections": [
        {
          "title": "Start with a baseline",
          "body": "Use the same beans and water; record your dose, water quantity, temperature and grind. For example, try 15 g of coffee and 240 g of water, following the manufacturer's instructions."
        },
        {
          "title": "Compare pouring",
          "body": "Vary either the number of pours or the pouring speed. Compare brew time and taste; faster flow alone does not indicate quality."
        },
        {
          "title": "Adjust grind",
          "body": "Record acidity, sweetness, bitterness and finish. Change just one condition, such as grind size, for the next cup."
        }
      ],
      "exercise": "Compare two cups from the same beans with one change to pouring."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      }
    ]
  },
  {
    "slug": "aeropress-original",
    "ja": {
      "title": "AeroPress：浸漬と味の比較",
      "description": "浸漬時間や挽き目を調整し、味わいの違いを記録する。",
      "sections": [
        {
          "title": "安全な使い方を確認",
          "body": "メーカーの使用説明に従い、安定した耐熱容器の上で通常の向きで使用します。強く押し込んだり、不安定な容器を使ったりしないようにしましょう。"
        },
        {
          "title": "比較条件を固定する",
          "body": "同じ豆、粉量、湯量、湯温、挽き目で抽出し、浸漬時間だけを変えます。抽出時間と出来上がり量を記録しましょう。"
        },
        {
          "title": "濃度と味のバランスを確認",
          "body": "出来上がったコーヒーの味を比較します。加水を試す場合は量も記録し、次に変える条件を一つ選びます。"
        }
      ],
      "exercise": "浸漬時間だけを変えた2杯を比較しましょう。"
    },
    "en": {
      "title": "AeroPress: comparing immersion and taste",
      "description": "Vary steeping time or grind and record the differences in taste.",
      "sections": [
        {
          "title": "Follow safe use instructions",
          "body": "Use the brewer in its standard upright position on a stable heat-resistant vessel, following the manufacturer's instructions. Do not force the plunger or use an unstable vessel."
        },
        {
          "title": "Keep conditions fixed",
          "body": "Use the same beans, dose, water amount, temperature and grind. Change only steeping time and record total brew time and beverage weight."
        },
        {
          "title": "Compare concentration and taste",
          "body": "Compare the resulting cups. If adding water, record the amount and select one condition to change next."
        }
      ],
      "exercise": "Compare two brews with different steeping times."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      }
    ]
  },
  {
    "slug": "beandy-silk",
    "ja": {
      "title": "Silk Dripper：一杯の条件を記録する",
      "description": "一杯分の抽出で、注湯や挽き目の違いを観察する。",
      "sections": [
        {
          "title": "器具とフィルターを確認する",
          "body": "使用する器具とフィルターはメーカーの説明に従って準備します。豆、粉量、湯量、湯温、挽き目を記録します。"
        },
        {
          "title": "注湯を一つずつ変える",
          "body": "同じ条件で注湯速度や回数を一つずつ変え、抽出終了までの時間と出来上がり量を比較します。"
        },
        {
          "title": "味を基準に選ぶ",
          "body": "酸味、甘さ、苦味と後味を記録します。一杯の結果だけで器具の優劣は決めず、複数回の比較で好みを見つけましょう。"
        }
      ],
      "exercise": "基準の一杯と注湯だけを変えた一杯を比較しましょう。"
    },
    "en": {
      "title": "Silk Dripper: recording single-cup brewing conditions",
      "description": "Observe how pouring and grind changes affect a single-cup brew.",
      "sections": [
        {
          "title": "Check brewer and filter",
          "body": "Prepare the brewer and filter as instructed by the manufacturer. Record beans, dose, water, temperature and grind."
        },
        {
          "title": "Vary one pouring condition",
          "body": "Keep other conditions the same while varying pouring speed or number of pours. Compare total brew time and beverage weight."
        },
        {
          "title": "Choose by taste",
          "body": "Record acidity, sweetness, bitterness and finish. Do not rank brewers by one cup alone; compare several brews to find your preference."
        }
      ],
      "exercise": "Compare a baseline brew with one change to pouring."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      }
    ]
  },
];

export const guideUrl = (slug: string) => `/insights/coffee/${slug}`;
