import { guidePath } from "./seo.mjs";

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
  sources?: {url: string; ja: string; en: string}[];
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
  {
    slug:"extraction-yield",
    ja:{
      title:"コーヒーの抽出率（EY）とTDSの計算方法",
      description:"抽出液の重量・粉量・TDSから抽出率を計算する方法。具体例と測定時の注意点を解説します。",
      sections:[
        {title:"TDSと抽出率は何が違う？",body:"TDSは飲み物に溶け込んだ固形分の質量割合で、濃度の目安です。EYは使った乾燥コーヒー粉に対し、抽出液に回収された固形分の割合です。濃いコーヒーが必ずしも高い抽出率になるわけではありません。"},
        {title:"計算式と具体例",body:"EY（%）＝抽出液重量（g）× TDS（%）÷ 乾燥粉量（g）。例えば粉15g、抽出液210g、TDS 1.35%なら、210 × 1.35 ÷ 15 = 18.9%。注いだ湯が240gでも、計算に使うのはカップに回収した210gです。これは計算例であり、実測データではありません。"},
        {title:"測定を安定させる",body:"抽出液を均一に混ぜ、コーヒー用屈折計の校正、温度、試料のろ過などは機器メーカーの指示に従ってください。TDSの小さな誤差も結果に響きます。例えば上の条件でTDSが1.30%なら18.2%、1.40%なら19.6%になります。"},
        {title:"数字と味を合わせて判断する",body:"抽出率は味の良し悪しを単独で判定する数値ではありません。器具や粉層内の抽出の均一性、豆、水、焙煎、感覚評価も重要です。特に浸漬式では粉に残った液体もあるため、このカップ内の回収量による簡便な計算値と区別して解釈しましょう。"},
      ],
      exercise:"同じ豆・湯量で挽き目だけを変えた2杯を比較。抽出液重量、TDS、EYと味のメモを残し、どちらが好みか確認してみましょう。",
    },
    en:{
      title:"Coffee extraction yield (EY) and TDS: how to calculate",
      description:"Calculate extraction yield from beverage weight, dry dose and TDS, with a worked example and measurement tips.",
      sections:[
        {title:"TDS versus extraction yield",body:"TDS is the mass fraction of dissolved solids in the beverage and describes strength. EY estimates the fraction of the original dry grounds recovered as dissolved solids in the beverage. A stronger cup is not necessarily a higher-yield cup."},
        {title:"Formula and worked example",body:"EY (%) = beverage mass (g) × TDS (%) ÷ dry dose (g). With a 15 g dose, 210 g beverage and 1.35% TDS, the result is 210 × 1.35 ÷ 15 = 18.9%. Even if you poured 240 g of water, use the 210 g collected in the cup. This is an illustrative calculation, not measured data."},
        {title:"Measure consistently",body:"Mix the beverage uniformly and follow your coffee refractometer's instructions for calibration, temperature and sample filtration. Small TDS differences matter: at 1.30% the example yields 18.2%, and at 1.40% it yields 19.6%."},
        {title:"Interpret numbers alongside taste",body:"EY alone does not establish quality. Extraction uniformity, brewer, beans, water, roast and sensory assessment all matter. With immersion, dissolved solids also remain in liquid retained by the grounds; distinguish this simple beverage-recovery estimate from total extraction."},
      ],
      exercise:"Compare two brews with only grind size changed. Record beverage mass, TDS, EY and taste, and decide which you prefer.",
    },
    tools:[{href:"/bench",ja:"無料の抽出率計算ツール",en:"Free EY calculator"},{href:"/brew-advisor",ja:"抽出の味改善ツール",en:"Brew Taste Advisor"}],
    sources:[{url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6668809/",ja:"研究論文：抽出の均一性とEYの計算式（2019）",en:"Research paper: extraction uniformity and the EY equation (2019)"}],
  },
  {
    slug:"roast-development-time-ratio",
    ja:{
      title:"コーヒー焙煎のDTRとは？計算方法と記録のコツ",
      description:"一次ハゼから煎り止めまでの時間と総焙煎時間からDTRを計算し、焙煎記録を比較する方法。",
      sections:[
        {title:"DTRの意味",body:"Development Time Ratio（DTR）は、一次ハゼの開始から排出までのデベロップメントタイムが、投入から排出までの総焙煎時間に占める割合です。時間の比率であり、温度や豆の内部状態を直接示す数値ではありません。"},
        {title:"タイマーで計算する",body:"DTR（%）＝（排出時刻 − 一次ハゼ開始時刻）÷ 総焙煎時間 × 100。例えば総焙煎9分30秒（570秒）、一次ハゼ8分10秒（490秒）ならデベロップメント80秒、DTRは約14.0%。ここでの数値は計算例です。"},
        {title:"記録する基準を統一する",body:"投入を開始点にし、黄変、一次ハゼ開始、排出を同じ判断基準で記録します。ハゼが聞き取りにくい場合には推定だったこともメモに残します。焙煎機や投入量、水分、温度の測定位置も記録しておくと比較しやすくなります。"},
        {title:"DTRだけを目標にしない",body:"同じDTRでも総焙煎時間、温度推移、火力、排出温度などが違えば結果は同じとは限りません。豆の特性とカッピング結果を優先し、DTRは再現性を高める比較指標の一つとして使いましょう。"},
      ],
      exercise:"既存の安全な焙煎手順を守り、黄変・一次ハゼ・排出時刻を記録。次のカッピングで味を比較してみましょう。",
    },
    en:{
      title:"Coffee roasting DTR: calculation and logging",
      description:"Calculate development time ratio from first crack and total roast time, then compare roast records.",
      sections:[
        {title:"What DTR describes",body:"Development time ratio is the share of total roast time from charge to drop that occurs between the start of first crack and drop. It is a time ratio, not a direct measure of temperature or internal bean development."},
        {title:"Calculate from a timer",body:"DTR (%) = (drop time − first-crack start time) ÷ total roast time × 100. If total time is 9:30 (570 seconds) and first crack begins at 8:10 (490 seconds), development lasts 80 seconds and DTR is approximately 14.0%. These are illustrative numbers."},
        {title:"Use consistent logging conventions",body:"Start at charge and log yellowing, the beginning of first crack and drop consistently. Note uncertain first-crack timings, roaster type, batch size, moisture and temperature probe position where available."},
        {title:"Do not optimize DTR alone",body:"Two roasts with the same DTR may differ in total duration, temperature trajectory, energy input and drop temperature. Prioritize bean characteristics and cupping outcomes; use DTR as one comparison metric for repeatability."},
      ],
      exercise:"Follow your existing safe roasting procedure; log yellowing, first crack and drop. Compare the results in a subsequent cupping.",
    },
    tools:[{href:"/roast-timer",ja:"無料の焙煎タイマー",en:"Free Roast Timer"},{href:"/cup-journal",ja:"カッピング記録",en:"Cup Journal"}],
    sources:[{url:"https://www.lecole.jp/topics/blog/detail/3830.php",ja:"レコールバンタン：DTRと焙煎記録の解説",en:"L'École Vantan: DTR and roasting records (Japanese)"}],
  },
];

export const guideUrl = guidePath;
