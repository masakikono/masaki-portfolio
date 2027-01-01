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
  {
    slug:"coffee-taste-adjustment",
    ja:{
      title:"コーヒーが酸っぱい・苦いときの抽出調整方法",
      description:"酸味、苦味、渋み、濃度を切り分け、ハンドドリップの挽き目や抽出条件を比較する実践ガイド。",
      sections:[
        {"title":"コーヒーが酸っぱい・苦いと感じたら、最初にすること","body":"ハンドドリップで思い通りの味が出ないときは、いきなりレシピを作り直すより、何が気になっているのかを言葉にするところから始めましょう。レモンのような酸味が心地よいのか、甘さがなく尖った酸っぱさなのか。苦味は飲み込んだ後まで残るのか、単に味が濃すぎるのか。酸味、苦味、渋み、濃度はそれぞれ別の感覚です。少し冷めてからも味を確認し、変えたい特徴を一つだけ選びます。抽出率が低いから酸っぱい、高いから苦いと短絡的に結びつけないことが、改善の出発点です。目指す味は豆の個性と飲む人の好みによって異なります。"},
        {"title":"まず再現できる基準レシピを作る","body":"同じ豆、同じドリッパーとフィルター、同じ水を用意します。比較用の例として、粉15gに湯240g（1:16）、湯温92℃、中挽きで始めましょう。これはすべての豆に最適な値ではなく、比較のための仮の基準です。フィルターの準備、蒸らし、注湯回数などは普段の手順か器具メーカーの案内に合わせて固定します。スケールとタイマーを使い、湯を注いだ量、抽出終了までの時間、カップに回収した液量を記録します。グラインダーの設定は機種によって異なるので、クリック数の絶対値ではなく自分の器具での調整幅を残します。豆の焙煎日や開封日も記録しておくと、後日条件を再現しやすくなります。"},
        {"title":"酸っぱいコーヒーを改善するには","body":"甘さが弱く、酸っぱさだけが目立つときは、抽出不足を候補の一つとして検討します。最初の試行では湯量も湯温も同じにし、挽き目だけを少し細かくして抽出してみます。一般に粒径を小さくすると水と粉が接触する表面積が増え、抽出の進み方や粉層の流れ方も変化します。ただし細かくしすぎると湯が偏って流れたり、目詰まりしたりする場合があります。調整後の一杯で甘さが増すか、酸味と後味のバランスが改善するかを確認してください。もともとの豆が持つ果実味や、焙煎、水質による違いもあるため、酸味が残ったこと自体を失敗とみなす必要はありません。"},
        {"title":"苦味が強いときは濃度と抽出を切り分ける","body":"苦味が強い一杯を、抽出しすぎと決めつける前に希釈の比較を行います。例えば抽出したコーヒーを同量ずつ二つのカップに分け、一方だけに少量の湯を加えます。加水量を記録して、同程度まで冷めた状態で飲み比べます。味の強さだけが問題なら、これだけで飲みやすくなる可能性があります。希釈しても不快な苦味や焦げたような後味が気になる場合は、次の抽出で挽き目を少し粗くして比較します。焙煎に由来する苦味や豆自体の風味は抽出条件だけで完全には消せません。改善しなければ元の挽き目に戻し、別の要因を検討する方が、むやみに湯温を下げ続けるより再現性があります。"},
        {"title":"口が乾くような渋みと雑味への対処","body":"渋みは、舌で感じる味だけでなく口内が乾く、ざらつく、収れんするような感覚です。苦味と同時に感じることはありますが、別々に記録すると原因の検討に役立ちます。例えば粉層の一部だけに勢いよく注湯している、微粉による目詰まりが起きている、攪拌が強すぎる、といった状況を観察します。次の一杯では挽き目を維持して注湯時の攪拌だけを抑える、あるいは注湯を固定して少し粗くするなど、一つの条件だけを変更しましょう。抽出液が途中で流れにくくなった場合も、その様子をメモに残します。渋みは抽出の不均一性以外の要因でも起こり得るので、観察結果と味が一致するかを確かめます。"},
        {"title":"湯温を変える場合に注意すること","body":"湯温は抽出速度や成分の溶け出し方に影響しますが、高温なら必ず苦くなる、低温なら必ず酸っぱいという単純な関係ではありません。Scientific Reportsの2020年の研究では、抽出率と濃度を一定にしたドリップコーヒーを比較した条件下で、湯温単独の感覚特性への影響は小さいと報告されています。これは湯温が無意味という結論ではなく、温度を変えると同時に抽出率や濃度も変わり得ることを意識すべきという示唆です。例えば92℃を基準に、次は90℃か94℃のどちらかだけを試します。味や流れ方、抽出時間の変化を記録し、自分の豆と器具の組み合わせで判断してください。"},
        {"title":"薄い味と弱い抽出を混同しない：TDSとEY","body":"TDSは抽出液に溶けている固形分の質量割合、EY（抽出率）は使用した粉に対してカップの液体に回収した固形分の割合を表す指標です。例えば粉15g、回収したコーヒー210g、TDS 1.35%なら、EYは210×1.35÷15＝18.9%です。これは実測ではなく計算例です。粉量も抽出された固形分も同じなら、抽出後に加水することでTDSは下がりますが、回収済みの固形分量は変わらないのでEYは基本的に変わりません。透過式と浸漬式では粉に残る液体も考慮が必要です。数値は味を補助する記録であって、合格点を決めるものではありません。測定器がなければ、粉量、湯量、時間、味のメモだけでも比較はできます。"},
        {"title":"同じ豆で3杯を比較する具体例","body":"比較記録の例です。Aは基準設定で抽出し、酸味が強く甘さが弱いと感じたと仮定します。Bは挽き目を一段階細かくし、他の条件を固定します。Bの甘さが改善し後味も良ければ、Bを次の基準として採用します。CはBから挽き目をさらに変えず、別の日に同じ設定で再現性を確かめます。反対にBで渋みが増したなら、Aへ戻し、挽き目以外の一つの条件を試します。このような手順は一度に挽き目と湯温と注湯回数を変更するより結果の原因を推測しやすくなります。比較の際は同じ温度帯で味を見て、可能ならカップ名を伏せたり飲む順番を入れ替えたりします。ここで示した味の変化は仮想例であり、実際の結果を保証するものではありません。"},
        {"title":"抽出時間は何分が正解なのか","body":"抽出時間は結果を比較するための便利な記録ですが、全てのコーヒーに共通する理想の分数はありません。同じ合計時間でも注湯回数、粉の粒度分布、ドリッパーの構造、粉と湯の接触の仕方は違います。流れが速い一杯でも甘さや透明感があり好みなら、時間を伸ばす必要はありません。反対に遅くても美味しければ時間だけを理由に変更する必要はありません。記録する場合は、例えば最初の注湯から最後の滴下が終わるまでといった測定の始点と終点を揃えましょう。いつもと違う時間になったら、器具の状態や粉の分布をチェックするきっかけにします。"},
        {"title":"水と豆、器具に原因がありそうな場合","body":"挽き目や湯温を調整しても違和感が変わらなければ、抽出以外の条件を確認します。水のミネラル組成やアルカリ度は、酸味の感じ方や抽出に関わります。また焙煎度、焙煎後の経過、保存状態によっても香味は変わります。器具やグラインダーに古い粉や油分が残っていれば、メーカーの方法に沿って清掃します。水を比較する場合も、同時に豆や温度は変えません。違う豆を使ったときにだけ起きる問題であれば、その豆の個性と自分の好みの相性を考えましょう。高価な器具に買い替える前に、このような再現性のある比較をするのが合理的です。"},
        {"title":"よくある疑問と、明日からの改善方法","body":"酸味を消したければ深煎りにすればよいのでしょうか。焙煎度は味の要因ですが、酸味をなくすこと自体が目的でないなら、浅煎りの魅力を保ちつつ甘さやバランスを改善する方が適切な場合もあります。味が薄いときに挽き目を細かくすべきか迷ったら、まず濃度の問題か風味の問題かを分けましょう。SCAとUC Davisの抽出チャート研究の紹介でも、従来の単純なチャートだけでは香味や嗜好を十分に説明できないことが示されています。STORK COFFEEの無料Brew Taste Advisorは次に試す条件を整理する補助ツールです。EY Calculatorと組み合わせても、最終判断は自分で比較して飲んだ結果に置きましょう。"},
      ],
      exercise:"同じ豆で基準の一杯と挽き目だけを変更した一杯を比較。甘さ、酸味、苦味、後味をメモし、Brew Taste Advisorで次に試す条件を選びましょう。",
    },
    en:{
      title:"How to adjust coffee that tastes sour or bitter",
      description:"Separate acidity, bitterness, astringency and strength, then compare grind size and pour-over brewing conditions.",
      sections:[
        {"title":"Identify the problem before changing the recipe","body":"A bright, citrus-like acidity can be an attractive characteristic, while sharp sourness without sweetness may be something you want to change. Bitterness, mouth-drying astringency and beverage strength are also distinct experiences. Taste the coffee again once it has cooled to a comfortable temperature, decide what you want to improve, and describe it in your own words. A low extraction yield is not the only explanation for sourness, nor is high extraction the only explanation for bitterness. Your aim is a repeatable cup that fits your coffee and preference, not a universal recipe."},
        {"title":"Create a repeatable baseline","body":"Use the same coffee, water, brewer and filter. For a controlled comparison, start with 15 g coffee, 240 g water (a 1:16 ratio), 92°C water and a medium grind. This is an illustrative starting point, not a manufacturer's recipe or an optimum for every coffee. Keep filter preparation, blooming and pouring consistent. Use a scale and timer to record dose, water input, beverage weight and time from the beginning of pouring to the end of drawdown. Write down your grinder setting and roast or opening date. Grinder scales are not interchangeable; the change relative to your own starting setting matters more than an absolute click count."},
        {"title":"Adjust unpleasant sourness","body":"Low extraction is one possibility when acidity dominates and sweetness seems weak. Try a slightly finer grind while keeping dose, water, temperature and pouring fixed. Smaller particles generally increase the surface exposed to water, but grinding finer also changes how water moves through the bed. Avoid going so fine that the bed stalls or water follows preferential paths. Compare sweetness, acidity, clarity and finish with your baseline. If the adjustment improves balance, keep it for another brew. If it introduces dryness, return to the previous setting. Fruit-like acidity is not automatically a defect and may originate from the coffee, roasting or water."},
        {"title":"Separate concentration from bitterness","body":"Before assuming that an unpleasantly bitter cup has been over-extracted, split the finished brew into two portions. Dilute one with a small, measured amount of water. Compare at similar drinking temperatures. If the diluted cup tastes more pleasant, strength may be part of the issue. If bitterness remains unpleasant, try a slightly coarser grind in a separate brew, keeping other variables constant. Roasting and the coffee itself may contribute bitterness, so a different recipe cannot necessarily remove it. Revert to your baseline if a change makes the coffee worse."},
        {"title":"Recognize astringency and uneven flow","body":"Astringency is a drying, rough or puckering sensation rather than simply a bitter taste. Note whether the filter clogs, fines accumulate, or water is poured forcefully into one area. As a separate trial, reduce agitation while keeping the grind setting constant; alternatively, retain the pouring method and adjust the grind slightly coarser. Record both flow and taste. Dryness can have more than one cause, so don't treat a slow drawdown as proof of a specific defect. Repeating the comparison is more informative than changing several settings at once."},
        {"title":"How water temperature fits into the experiment","body":"Water temperature can affect extraction kinetics, but hotter water does not inevitably mean more bitterness. A 2020 Scientific Reports study found relatively little sensory effect from temperature alone when drip brews were compared at fixed beverage strength and extraction yield under its experimental conditions. That is not a claim that temperature never matters. In practice, changing temperature can change the achieved strength and extraction. Test one change, such as 90°C instead of 92°C, rather than changing grind and pouring at the same time. Compare the resulting cups at similar temperatures and record differences."},
        {"title":"Understand strength (TDS) and extraction yield (EY)","body":"Total dissolved solids (TDS) describes the proportion of dissolved solids in the finished liquid. Extraction yield in the cup estimates the recovered solids as a proportion of the dry coffee dose. With 15 g coffee, 210 g beverage and 1.35% TDS, the illustrative calculation is 210 × 1.35 ÷ 15 = 18.9%. Diluting that beverage lowers TDS without fundamentally changing the amount of solids already recovered. Immersion brewing requires care when interpreting cup recovery because some liquid remains in the grounds. These numbers support comparisons; they do not define whether your cup tastes good. You can still test recipes with a scale, timer and sensory notes if you have no refractometer."},
        {"title":"A three-cup practical comparison","body":"Suppose cup A is your baseline and you find sharp sourness with little sweetness. Make cup B slightly finer, retaining your other settings. If B has improved sweetness and finish, repeat B on another occasion as cup C to see if the result is reproducible. If B is worse or more astringent, return to A and investigate a different variable. The tasting outcomes here are hypothetical, not measured performance data. Compare at similar temperatures and, if possible, conceal sample names or alternate the tasting order. One change at a time helps you interpret what happened."},
        {"title":"Is there a correct brew time?","body":"No universal number of minutes can specify a good cup. Different brewers, pours and particle distributions can have similar total times but very different extraction patterns. A fast brew that tastes balanced does not need to be made slower for its own sake. Rather than chasing a target, record a consistent start and end point. An unexpectedly different drawdown is a useful cue to inspect your preparation, filter or grind distribution. Evaluate it alongside the taste, not in isolation."},
        {"title":"Look beyond the recipe","body":"If reasonable adjustments make little difference, examine the water, roast, age and storage of the coffee. Mineral composition and alkalinity can influence flavour and extraction. Old residue in a grinder or brewer can also affect taste; clean equipment using the manufacturer's instructions. Test new water without changing beans or temperature. If a characteristic occurs with only one coffee, it may be part of that coffee or its roast. It is usually wiser to investigate these variables before purchasing new equipment."},
        {"title":"Frequently asked questions and your next step","body":"Should you move to a dark roast to remove acidity? Roast level changes flavour, but acidity can be desirable; balance might be a more appropriate aim. Should a weak cup always be ground finer? First establish whether strength or flavour is the concern. SCA's discussion of UC Davis brewing research highlights why conventional brewing charts can oversimplify sensory characteristics and preference. Use the free Brew Taste Advisor to structure your next trial and the EY Calculator if you have measurement data. Let repeatable tasting results, rather than a fixed chart or target, determine your choice."},
      ],
      exercise:"Compare a baseline cup with one grind adjustment using the same beans. Record sweetness, acidity, bitterness and finish, then choose the next experiment with Brew Taste Advisor.",
    },
    tools:[{href:"/brew-advisor",ja:"無料の抽出改善ツール",en:"Free Brew Taste Advisor"},{href:"/bench",ja:"抽出率・TDSの計算",en:"EY calculator"}],
    sources:[{url:"https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",ja:"SCA：抽出チャートの研究と感覚評価",en:"SCA: Towards a New Brewing Chart"},{url:"https://doi.org/10.1038/s41598-020-73341-4",ja:"Scientific Reports（2020）：抽出率・濃度・湯温と感覚特性",en:"Scientific Reports (2020): brew strength, extraction, temperature and sensory profile"}],
  },
  {
    slug:"coffee-cupping-cva",
    ja:{
      title:"コーヒーカッピングのCVA評価とは？記録と比較の方法",
      description:"SCAのCoffee Value Assessment（CVA）の考え方、記述評価と品質評価の違い、焙煎比較の記録方法を解説します。",
      sections:[
        {"title":"CVAとは何か：なぜコーヒーを一つの点数だけで評価しないのか","body":"コーヒーカッピングは、香味や品質を一定の条件で観察し、豆や焙煎の違いを比較する方法です。SCA（Specialty Coffee Association）のCoffee Value Assessment（CVA）は、コーヒーの価値を多面的に捉えるための評価体系です。従来の点数だけでは、何がどのように感じられたのか、誰にとって魅力的なのか、産地や生産背景にどんな価値があるのかが伝わりにくい場合があります。CVAでは、観察した特徴と品質の印象を区別することで、単なる順位付けではなく、コーヒーの特徴を説明できる記録を目指します。本記事では、とくに個人の焙煎比較に役立つ感覚評価と、記録の読み方を取り上げます。"},
        {"title":"CVAの4つの評価：物理・記述・品質・外的情報","body":"物理評価は生豆の大きさ、欠点、水分など、対象に応じた物理的特徴に着目します。記述評価（Descriptive Assessment）はカップから感じた香り、味、質感の特徴や強度を整理し、品質評価（Affective Assessment）はそれらについて評価者や対象とする市場が抱く品質の印象を扱います。外的評価（Extrinsic Assessment）では、産地、品種、精製、生産者、トレーサビリティなど、カップの感覚特性だけでは伝わらない価値に関する情報を扱います。これらは同じ種類の点数ではなく、全部を足し合わせて一つの総合点にするわけでもありません。正式な評価を行う場合は、対象となる規格とSCAが提供するフォームを確認してください。"},
        {"title":"記述評価：0〜15は香味の強度で、品質の点数ではない","body":"SCA 103の記述評価で重要なのは、どんな特徴がどの程度感じられるかを、好みの判断から切り離すことです。STORK COFFEEのCup Journalでは、フレグランス（乾いた粉の香り）、アロマ（湿った粉や液体の香り）、フレーバー、後味、酸味、甘さ、口当たりについて強度を0〜15で入力できます。0は感じない、15は非常に強いという意味です。例えば酸味を13と記録したのは酸味が強いという観察であり、酸味が素晴らしいという採点ではありません。香りの言葉も、感じたことを具体的に説明するために使います。果実、花、ナッツなどの分類は、当てること自体が目的ではありません。自分が判断しやすい言葉を補足し、次回も比較可能な記録を残しましょう。"},
        {"title":"品質評価：1〜9は感覚の強度とは異なる","body":"SCA 104の品質評価では、評価者が感じた品質の印象を9段階で記録します。Cup Journalでは1を非常に低い、5を中立、9を非常に高い印象として扱い、フレグランス、アロマ、フレーバー、後味、酸味、口当たり、総合評価に加えて甘さを含む8項目を入力します。酸味が強いコーヒーを好む評価者もいれば、丸みのあるバランスを重視する評価者もいます。たとえばAは酸味の強度13で品質5、Bは強度9で品質7という記録が成立します。強度の高い方が優れたコーヒーという意味ではありません。評価の目的が個人の好みなのか、店の提供基準なのか、特定市場の品質印象なのかを事前に明確にすると、結果の解釈がぶれにくくなります。"},
        {"title":"100点満点のスコアはどう計算する？","body":"Cup JournalのCVA Affective Scoreは、8つの品質評価と5杯の均一性・欠点確認が揃った場合に、SCA 104-2024の計算式を用いて表示します。式は8項目の品質評点の合計に0.65625を掛け、52.75を足し、非均一の杯数×2および欠点のある杯数×4を引いた値を0.25点刻みに丸めます。例えば8項目がすべて7で、非均一・欠点の杯がないと仮定すると、合計56、0.65625×56＋52.75＝89.50点です。これは架空の計算例であって、特定のコーヒーの実測点ではありません。記述評価の0〜15の数値はこの計算に含まれません。入力が不足している場合は点数を推測せず、未評価として扱うことが重要です。正式な計算条件や欠点の扱いは必ず規格原文を参照してください。"},
        {"title":"カッピング前の準備と条件を揃える方法","body":"比較では、試料の焙煎日、試飲日、保管条件、粉量、水量、挽き目、水、器具、温度、時間を揃えるか記録します。正式なSCA評価を行う場合はSCA 102の試料調製とテイスティング手順を確認し、規格に沿った環境を用意します。家庭での少量の比較は正式な規格適合評価とは区別しましょう。例えば自分の焙煎バッチAとBを比較するなら、試料を同じ条件で準備し、どちらかが先に古くならないよう配慮します。カップ名には原産地や焙煎の期待値が伝わりにくいコードを使い、評価が終わるまでは条件を伏せると先入観を抑える助けになります。香りや味の強い製品を使用した直後や、評価者の体調が悪いときは感覚が変わる可能性も考慮します。"},
        {"title":"香りから余韻まで：何を順番に記録するか","body":"まず乾燥した粉の香りを観察し、調製後の香りと区別して記録します。次に、試飲ができる安全な温度になってからフレーバー、後味、酸味、甘さ、口当たりなどを確認します。熱いときと少し冷めたときでは知覚される特徴が異なるため、比較対象は同じ温度帯で評価する意識を持ちましょう。正式な手順では規格の段取りに従い、家庭の比較でも試す順番や条件をできるだけ一定にします。酸味の強さと種類、甘さの印象、口当たりの重さと質感など、後で見返したときに意味が分かる言葉を選びます。その後、記述の強度の数字を見て機械的に品質を決めるのではなく、カップ全体を振り返り品質の印象を別に記録します。"},
        {"title":"焙煎のA・B比較を具体的な改善につなげる","body":"例えば同じ生豆を異なるプロファイルで焙煎したとします。Aでは明るい酸味が目立つ一方、後味の品質評価が低いと感じた、Bでは甘さの品質評価が高く、後味が穏やかだった、という仮の記録を残します。Bの方が求める味に近い場合でも、その理由が焙煎のどの条件にあるかは、カッピング結果だけでは確定できません。投入量、焙煎機、温度の推移、一次ハゼ、排出時刻、DTRなども記録し、次の試行では意図的に一つの条件を変更します。全体の得点が同じでも特徴が異なることはあり、逆に数字が異なる理由が豆の質ではなく評価者の状態や調製条件にあることも考えられます。差が小さければ別の日に再評価するのも有効です。"},
        {"title":"複数人の評価と再現性を考える","body":"複数の評価者でカッピングする場合は、最初から意見を共有するのではなく、各自が独立して記録したうえで比較すると、周囲の発言による影響を抑えやすくなります。記述の言葉や強度の感覚が揃っていないときには、どんな特徴を根拠にその言葉を選んだのかを話し合いましょう。品質の印象については、同じ特徴を認識していても好みが違うことがあります。目標とする市場や提供するドリンクによって望まれる特徴が変わるため、意見が異なることを即座に誤りとみなさないことが大切です。品質管理で特定の基準を維持したいなら、その基準と比較できる過去の記録を残し、定期的に同じ条件で評価する習慣を作ります。"},
        {"title":"無料Cup Journalの使い方とデータ保存上の注意","body":"STORK COFFEEのCup Journalは会員登録なしで使えます。豆やロット、焙煎日、試飲日などの基本情報を入力し、記述評価、品質評価、杯の確認、メモを分けて残します。記録一覧から2件を選べば項目ごとの比較ができます。ブラウザ内の記録は端末やサイトのドメインをまたいで自動同期されないため、CSV出力でバックアップしておきましょう。会員保存を選択する場合とブラウザ内だけで使う場合では保存先が異なります。共有するCSVに個人情報や取引先の機密情報が含まれていないことも確認してください。独立の記録ツールでありSCA認定製品ではなく、記述の分類は簡略化されています。物理評価や包括的な外的評価、正式な試料調製の代替にはなりません。"},
        {"title":"よくある疑問：高得点の豆がいつも美味しいのか","body":"高い品質評価はその評価の文脈で高い印象を持ったという情報ですが、全員が必ず好むことを意味しません。例えば華やかな香りがある豆と、落ち着いた甘さのある豆は異なる用途で魅力的になり得ます。評価を始めたばかりなら、100点表示を埋めることに集中するより、自分が何を感じ、なぜその印象を持ったのかを記録することを優先しましょう。正式な評価に必要な確認が足りない場合はスコアを出さず、簡易比較のメモとして活用してください。CVAを学ぶには下記のSCA公式資料を参照し、焙煎の記録と感覚評価の結果を関連付けることで、次の比較の仮説を作っていくのがおすすめです。"},
      ],
      exercise:"同じ豆の2バッチを同じ条件で比較し、それぞれの香味の記述と品質評価を残しましょう。Cup Journalの比較画面で、次の焙煎に活かせる違いを確認してください。",
    },
    en:{
      title:"Coffee cupping and CVA: how to record and compare results",
      description:"Understand the SCA Coffee Value Assessment, distinguish descriptive and affective assessments, and compare roast records.",
      sections:[
        {"title":"What is CVA and why separate different types of value?","body":"Coffee cupping is a way to observe sensory characteristics and compare coffee or roast samples under controlled conditions. The Specialty Coffee Association's Coffee Value Assessment (CVA) framework describes several perspectives on coffee value. A single score cannot always communicate which characteristics are present, how a particular evaluator or market perceives them, and what other information about the coffee may matter. Separating observation from impression helps make records more informative. This guide focuses on sensory assessment and comparison of roast batches, rather than substituting for formal SCA standards."},
        {"title":"The four assessment perspectives","body":"Physical assessment concerns measurable properties of the coffee, such as green coffee characteristics. Descriptive Assessment records sensory attributes and intensity. Affective Assessment records an impression of quality from an evaluator or a target market perspective. Extrinsic Assessment considers information outside cup sensory properties, such as origin, variety, processing, producer and traceability. These are distinct kinds of information, not scores to add together. For a formal assessment, use the relevant standard and the SCA's forms."},
        {"title":"Descriptive Assessment: intensity is not a quality score","body":"In Descriptive Assessment (SCA 103), describe what you perceive and its intensity independently of preference. Cup Journal uses a 0–15 intensity scale for fragrance, aroma, flavor, aftertaste, acidity, sweetness and mouthfeel. Zero means not perceived; 15 means very strong. A perceived acidity intensity of 13 says nothing by itself about whether the acidity is desirable. Use descriptors to clarify your observations, not to guess the correct tasting note. Add words you can understand and compare on a later occasion. The tool uses simplified descriptors rather than reproducing the full formal procedure."},
        {"title":"Affective Assessment: rate the impression of quality","body":"SCA 104 uses a nine-point scale to record quality impressions. Cup Journal records eight characteristics: fragrance, aroma, flavor, aftertaste, acidity, sweetness, mouthfeel and overall impression. In this tool 1 means very low, 5 neutral and 9 very high. A hypothetical sample A might have acidity intensity 13 and acidity quality 5, while sample B has intensity 9 and quality 7. Stronger does not inherently mean better. Decide whether you are assessing individual preference, your shop's intended quality or a specified target market before interpreting the ratings."},
        {"title":"How the score out of 100 is calculated","body":"Cup Journal calculates the CVA Affective Score only after all eight quality ratings and the five-cup uniformity and defect checks are completed. The SCA 104-2024 equation multiplies the sum of eight quality ratings by 0.65625, adds 52.75, subtracts two points per non-uniform cup and four per defective cup, and rounds to the nearest quarter point. If all eight ratings are 7 and there are no non-uniform or defective cups, the illustrative sum is 56 and the score is 89.50. The example is not measured coffee data. Descriptive intensity is not included in this equation. Do not invent missing ratings; consult the standard for formal conditions and the treatment of cups."},
        {"title":"Prepare samples consistently","body":"Record roast date, tasting date, storage, dose, water quantity, grind, water, vessels, temperature and times. Formal assessment must follow the applicable preparation and tasting procedure, including SCA 102. An informal comparison at home is not automatically a standards-compliant evaluation. If you are assessing two roast batches, use comparable preparation and storage conditions. Label them with neutral sample codes to reduce expectations based on origin or roast profile. Be aware of the influence of recent strong aromas or an assessor's condition."},
        {"title":"Record observations in sequence","body":"Distinguish dry fragrance from aroma after preparation. Once samples reach a safe tasting temperature, note flavor, aftertaste, acidity, sweetness and mouthfeel. Compare at similar stages of cooling; perceived attributes can change with temperature. Follow the standard's workflow for formal evaluation. In simpler comparisons, use a consistent order and describe the type as well as strength of sensory impressions. Once you have recorded what you perceive, record the quality impression independently rather than deriving it mechanically from the descriptive scale."},
        {"title":"Turn an A–B roast comparison into an experiment","body":"Imagine that A and B use the same green coffee but different roast profiles. A has pronounced acidity with a less pleasant finish, while B has a higher sweetness impression and a smoother finish. These are hypothetical notes, not proof of a causal relationship. If B is closer to the intended cup, compare the roast records: batch size, roaster, temperature trajectory, first crack, drop time and development time ratio. Choose a single intentional change for the next trial. Even equal total scores can hide different characteristics; different scores can also reflect preparation or evaluator variability. Repeating a tasting may help clarify small differences."},
        {"title":"Compare independent evaluations","body":"When multiple people cup together, consider making independent records before discussing results. Discuss what each person perceived and what they meant by a particular descriptor. The same sensory intensity can lead to different quality impressions because people or markets value different characteristics. Rather than assuming disagreement is a mistake, distinguish the descriptive observation from the preference or quality judgment. In quality control, compare against a defined target and historical records under similar conditions. Repeated evaluations are useful for identifying changes that are more consistent than one isolated score."},
        {"title":"Use Cup Journal and protect your records","body":"STORK COFFEE's Cup Journal is free to use without registration. Enter the coffee and lot details, roast date and tasting date, then record descriptive intensity, affective ratings, cup checks and notes separately. Select two entries in the journal to compare their attributes. Local records are not automatically synchronized across devices or site domains; export a CSV backup before clearing browser data. Explicit member saving uses a different storage location. Check shared exports for personal information or confidential business details. Cup Journal is an independent, simplified recording tool informed by SCA 103/104, not an SCA-certified product or a substitute for physical, detailed extrinsic or formal sample-preparation assessment."},
        {"title":"Frequently asked questions: does a high score mean everyone will like the coffee?","body":"No. A quality impression describes the evaluation in its context, not a guarantee of universal preference. A floral coffee and one with a rounded sweetness may be attractive in different uses. For beginners, explaining what you perceive and why you formed the impression is more useful than filling in a 100-point score without the required checks. Leave incomplete formal scoring uncalculated and keep your notes as an informal tasting record. Consult the official SCA resources below and connect observations to your roast history when planning the next test."},
      ],
      exercise:"Compare two batches of the same coffee under consistent conditions. Record sensory descriptions and quality impressions separately, then use Cup Journal to identify differences for your next roast.",
    },
    tools:[{href:"/cup-journal",ja:"無料カッピング記録ツール",en:"Free Cup Journal"},{href:"/roast-timer",ja:"焙煎タイマー・DTR計算",en:"Roast Timer & DTR calculator"}],
    sources:[{url:"https://sca.coffee/value-assessment/",ja:"SCA公式：Coffee Value Assessment",en:"SCA official Coffee Value Assessment"},{url:"https://sca.coffee/research/coffee-standards/",ja:"SCA公式：コーヒー規格（102・103・104など）",en:"SCA official coffee standards (including 102, 103 and 104)"}],
  },
];

export const guideUrl = guidePath;
