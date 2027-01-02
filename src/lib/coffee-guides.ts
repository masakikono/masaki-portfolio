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
    "slug": "v60-switch",
    "ja": {
      "title": "HARIO V60 Switchの使い方｜浸漬式と透過式のレシピを比較",
      "description": "ハリオのスイッチの仕組み、サイズ選び、抽出レシピ、味の調整方法を解説。浸漬式と通常のドリップを同じ豆で比較します。",
      "sections": [
        {
          "title": "V60 Switchとはどんなドリッパーか",
          "body": "HARIOのV60 Switchは、円錐形のドリッパーに液体の流出を操作する機構を組み合わせた器具です。スイッチを閉じた状態で粉と湯を接触させ、開くと抽出液をカップへ落とせます。通常のドリッパーでは注いだ湯が粉の層を通って流れますが、Switchは浸漬式と透過式の両方を一つの器具で試せる点が特徴です。特定の味を自動的に作るものではなく、湯量、挽き目、接触時間、操作を調整するための選択肢が増えると考えると分かりやすいでしょう。初めて使う人はメーカーの取扱方法を読み、スイッチが開閉する仕組みを空の状態で確認してから、安全で安定した場所に置いて抽出してください。"
        },
        {
          "title": "浸漬式と透過式の違い",
          "body": "浸漬式は粉と液体が一定時間一緒に接触する方法です。湯を注いだ後に待つ時間を設定できるので、細かな注湯操作を少なくして比較したい場合に便利です。透過式は粉層に湯を通過させながら抽出する方法で、注湯速度や粉の分布、流れ方などが抽出時間にも関わります。浸漬式でも最後に液体が粉層を通って落ちるので、湯を止めて待つ時間だけで全ての抽出が終わるわけではありません。また、透過式の方が必ずクリア、浸漬式の方が必ず甘いと判断するのは早計です。同じ豆を使い、湯量や温度、粉量をそろえて飲み比べることで、抽出方式が自分の好みにどのように影響するかを考える方が実践的です。"
        },
        {
          "title": "サイズは200mLと360mLのどちらが良いか",
          "body": "公式ショップでは実用容量200mLと360mLのモデルが案内されています。閉じて湯をためる操作では、粉も容積を占めるため、容量表記だけを見て限界いっぱいまで注がないでください。普段一人分を少なめに淹れるなら小さいサイズが候補になり、一度に多くの液体をためたい場合は大きいサイズが候補になります。比較の例としてここでは粉12gに湯180gを使いますが、小さいモデルでは粉や泡の量も考慮して十分な余裕を確保し、入らなければ全体を減らしてください。粉15g・湯240gのようなレシピを浸漬で試したい場合は360mLモデルを選び、取扱説明書の使用範囲を守ります。カップやサーバーも全量を受けられる安定した耐熱容器を用意しましょう。"
        },
        {
          "title": "浸漬式で基準となる一杯を作る",
          "body": "安全な状態で器具と適合するペーパーを準備し、同じ水で淹れるところから始めます。比較用の一例として粉12g、湯180g（1:15）、湯温90～92℃程度、中挽きを選びます。これは公式レシピや最適値ではありません。余裕のある容量で、スイッチを閉じ、取扱方法に従って湯を扱い、粉を均等に濡らします。例えばお湯を注いでから2分程度で開放し、落ち切るまでの時間と液量を測ります。浸漬中に器具を持ち上げたり傾けたりせず、開放前に受け容器を確かめます。実際の落ち切り時間は挽き目や粉層の状態によって変わります。結果を評価できるよう、計測開始点、開放時刻、抽出終了時刻を別々に記録してください。"
        },
        {
          "title": "同じ器具で透過式を試す",
          "body": "透過式ではスイッチを開いた状態で通常のドリップを行い、先ほどの豆、粉量、湯量、湯温と挽き目をできるだけ固定します。例えば湯180gのうち30g程度で粉全体を濡らし、約30秒を目安に残りの湯を数回に分けて注ぐ方法が比較の出発点です。あくまで実験用レシピであり、注湯回数や湯温が最良という主張ではありません。粉層を偏って掘らないように、湯を安定して注ぎ、溢れない量に調整します。抽出終了時刻と出来上がり重量を記録し、浸漬式の杯と近い温度まで冷めてから味を比べます。ここでは方式そのものを比較するため、最初から両方の挽き目や比率まで別々に最適化しないことがポイントです。"
        },
        {
          "title": "両方の特徴を組み合わせる場合",
          "body": "Switchは浸漬と透過を組み合わせる実験にも使えます。例えば最初の注湯を透過させ、後半にスイッチを閉じて一定時間待つ方法や、最初に浸漬してから開放する方法があります。どの順序が好みかを判断するには、閉じている時間、開いている時間、各段階の注湯重量を記録し、同じ豆で比較します。閉じた状態の液量が器具の安全な使用範囲内に収まることが最優先です。湯が入ったままスイッチを強く操作したり、ドリッパーを移動したりしないでください。複数の段階を試すと管理項目は増えますが、好みの抽出を言語化するには一つずつ条件を変える方法が有効です。まずは単純な浸漬と透過を比べてから組み合わせを試すと理解しやすくなります。"
        },
        {
          "title": "味の違いはどのように調整するか",
          "body": "尖った酸味が気になる場合、まず同じ豆で基準の杯を再現できるか確かめます。次に挽き目を少し細かくする、あるいは浸漬時間を少し延ばすなど、変更点を一つに限定します。苦味や重さが気になる場合は抽出液を少量取り分けて同じ温度で加水したものと比べると、濃度の問題か別の問題かを検討できます。渋みやざらつき、極端に遅い落ち方があれば粉層やフィルターへの微粉の影響も観察します。いずれの味も抽出率だけで説明できるわけではなく、豆の焙煎や水に由来する味もあります。より良くならない変更は元に戻し、次の調整を選びます。Brew Taste Advisorで味の特徴を整理すると実験の方向を考えやすくなります。"
        },
        {
          "title": "清掃と購入前に確認したいこと",
          "body": "ガラスのドリッパーや機構の部品は、落下、熱、傷などに注意して取り扱う必要があります。洗浄や部品の取り外しはメーカーの説明に従い、熱い状態のまま触れたり急激な温度変化を加えたりしないようにします。使う頻度が高いなら、対応ペーパーの入手性、収納の高さ、カップまたはサーバーとの相性も重要です。スイッチ部分の扱いや洗う手間が加わるため、単純なドリップだけで満足している人には必ずしも必要な購入ではありません。一方で抽出方式を比較したい人や、日によって注湯操作を簡素化したい人にとっては選択肢が増えます。動画や評価を鵜呑みにせず、普段の杯数と片付け方に合うかを判断します。"
        },
        {
          "title": "どんな人に向いているか、他の器具との違い",
          "body": "V60 NEOのような透過式ドリッパーで注湯の違いを学ぶ楽しさと、Switchで接触時間を設定する楽しさは異なります。AeroPressは粉と湯を接触させた後にプランジャーで押し出す器具ですが、Switchは開放して重力で落とすという操作の違いもあります。Silk Dripperのようなウェーブ系ペーパーを使用するドリッパーとはフィルター形状や流れの設計が異なりますが、器具だけで優劣を決めるべきではありません。自分が選びたいのは注湯操作の自由度か、片付けや携帯性か、それとも比較のしやすさかを考えてください。既に違う器具を持っているなら、まず今の器具で味の再現性を高めるのも合理的です。"
        },
        {
          "title": "抽出記録を残し、次の一杯に活かす",
          "body": "同じコーヒーで浸漬式と透過式の二杯を作り、豆、焙煎日、粉量、湯量、温度、挽き目、開放時刻、抽出終了時刻と液量を記録しましょう。少し冷めてから香り、甘さ、酸味、苦味、口当たり、後味を言葉にして比較します。屈折計があればTDSとカップに回収した固形分の推定値を計算できますが、浸漬式では粉に残った液体があることを意識して評価してください。購入の有無によらず、自分がどの味を好むかを記録しておけば、新しい豆でも変更する条件を選びやすくなります。ここで紹介したレシピは比較用で、実測による性能比較ではありません。定番の一杯を持ち、条件を一つずつ検証する習慣を身につけることが器具の特徴を活かす近道です。"
        }
      ],
      "exercise": "同じ豆で浸漬式と透過式を比較し、開放時刻、液量、味を記録してみましょう。"
    },
    "en": {
      "title": "HARIO V60 Switch: recipes for comparing immersion and percolation",
      "description": "Understand the Switch, choose a suitable capacity, compare brewing methods and adjust flavour with controlled experiments.",
      "sections": [
        {
          "title": "What the Switch does",
          "body": "The HARIO V60 Switch combines a conical dripper with a mechanism that controls drainage. With the switch closed, coffee and water can stay in contact; opening the switch releases the beverage into a vessel. It allows you to explore immersion and percolation using one brewer rather than promising a particular flavour. Grind, dose, water, temperature, contact time and pouring remain important. Read the manufacturer's operating instructions and check the mechanism with an empty dripper before placing it on a stable, suitable heat-resistant vessel."
        },
        {
          "title": "Immersion and percolation",
          "body": "Immersion lets coffee grounds and water remain together for a chosen period, reducing the need for continuous pouring. Percolation passes water through the coffee bed, so pouring, particle distribution and drainage influence the process. Even with immersion in the Switch, beverage drains through the bed at the end. Do not assume that immersion must taste sweeter or percolation must taste cleaner. Compare cups made with the same beans and basic recipe to discover how a method influences your preference."
        },
        {
          "title": "Choose a suitable capacity",
          "body": "HARIO lists models with practical capacities of 200 mL and 360 mL. Grounds, foam and liquid all occupy space; never fill a closed dripper to the brim. A smaller model may suit small single servings, whereas the larger model offers room for larger immersion portions. The examples here use 12 g of coffee and 180 g of water, but reduce the amounts if the small brewer lacks adequate headroom. For an immersion recipe using 15 g and 240 g of water, consider the larger model, and always observe the manufacturer's limits. The vessel must also be stable, heat resistant and large enough to hold the beverage."
        },
        {
          "title": "Establish an immersion reference",
          "body": "Prepare the appropriate filter and a safe brewing setup. An illustrative starting recipe is 12 g coffee, 180 g water (1:15), a medium grind and water around 90–92°C. This is not an official or optimal recipe. Using enough headroom, close the switch and add the water according to the operating instructions so the coffee becomes evenly wet. As an experiment, release after about two minutes and record the time until drainage ends. Do not lift or tilt the filled brewer. Record the start, the release and the finish separately as well as the resulting beverage mass."
        },
        {
          "title": "Compare an open-switch pour-over",
          "body": "For the percolation reference, brew with the switch open and keep the beans, dose, water, temperature and grind as consistent as possible. One comparison recipe uses roughly 30 g of the 180 g water to wet the grounds, waits about 30 seconds, and then adds the remaining water in a few controlled pours. Avoid overflowing the brewer or digging an uneven hole in the bed with the water stream. Record total time and beverage mass and compare the cups after they reach similar tasting temperatures. Initially, do not optimise the grind separately for each method, because you are testing the method itself."
        },
        {
          "title": "Combine the two approaches",
          "body": "You can also use the Switch to explore combinations: for example, allowing an initial pour to drain and then setting a later immersion interval, or beginning with immersion before release. Record the water quantities and the timing of each stage. Make sure liquid in the closed brewer remains safely within its usable capacity, and never force the mechanism or move it while filled with hot water. A more complicated process creates additional variables; learn from the simple two-method comparison first, then change just one part of a combined recipe."
        },
        {
          "title": "Adjust flavour rather than chase numbers",
          "body": "If a cup has a sharp sourness you dislike, make sure the baseline is reproducible and try either a slightly finer grind or a longer immersion, not both at once. If it tastes excessively intense or bitter, compare a small diluted portion with an undiluted portion at a similar temperature. Slow drainage, drying sensations or grit may warrant a look at fine particles, the filter and the bed. Not every flavour originates from extraction: roast, coffee and water also contribute. Return to the previous recipe if a change is not helpful and use the Brew Taste Advisor to choose the next experiment."
        },
        {
          "title": "Maintenance and buying considerations",
          "body": "Handle glass and the switch mechanism carefully, following the manufacturer’s cleaning and disassembly instructions. Avoid touching hot components and exposing them to abrupt temperature changes. Consider filter availability, storage space, compatibility with your chosen vessel and the extra mechanism to clean. If you already enjoy ordinary pour-over, you may not need another brewer. The Switch is most useful when you want to compare methods or reduce the number of active pouring steps in some recipes, rather than simply collecting equipment."
        },
        {
          "title": "Who might prefer it?",
          "body": "A percolation dripper such as V60 NEO offers a different way to learn pouring technique. AeroPress combines contact with pressure applied by a plunger, whereas Switch releases beverage under gravity. A brewer using wave-style paper, such as Silk Dripper, offers a different bed and filter geometry. None is proven superior by those design differences alone. Choose according to whether you value flexible contact time, continuous pouring, portability, cleaning or controlled comparisons, and consider improving consistency with the equipment you already have before buying."
        },
        {
          "title": "Record the next experiment",
          "body": "Make one immersion and one percolation cup with the same coffee. Record roast date, dose, water, temperature, grind, release time where relevant, drainage time and beverage mass. Compare aroma, sweetness, acidity, bitterness, texture and finish at comparable temperature. If you have a refractometer, calculate beverage-recovery EY but remember that immersion leaves dissolved material inside liquid retained by the grounds. The recipes here are explanatory comparisons rather than a measured product performance test. Keep a reference cup you enjoy and alter one variable at a time."
        }
      ],
      "exercise": "Compare immersion and percolation with the same coffee; record release time, beverage mass and taste."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      },
      {
        "href": "/bench",
        "ja": "無料の抽出率計算ツール",
        "en": "Free EY Calculator"
      }
    ],
    "sources": [
      {
        "url": "https://shop.hariocorp.co.jp/products/ssd-200-b",
        "ja": "HARIO公式：浸漬式ドリッパー スイッチ、容量と仕様",
        "en": "HARIO: Switch specifications and size guidance"
      }
    ]
  },
  {
    "slug": "v60-neo",
    "ja": {
      "title": "HARIO V60 NEOドリッパーの使い方｜注湯・挽き目・抽出調整",
      "description": "V60 NEOの72本リブの設計、従来の透過式ドリップとの考え方、基準レシピ、流れと味の調整方法を解説します。",
      "sections": [
        {
          "title": "V60 NEOの特徴と器具選びの考え方",
          "body": "V60 NEOはHARIOの円錐形ドリッパーのシリーズの一つです。メーカーは、等間隔に配置した72本の細かなリブによって湯の流れやペーパーとの距離を考慮した設計になっていると説明しています。底部の構造も流れを意識したものです。ただしドリッパーの構造からすべての豆で抽出率が上がる、必ず味が良くなるという結論は出せません。粉の粒径、ペーパー、水、注湯なども流れ方に影響するからです。実際に淹れるときには、速い流れという特徴を単なる性能の優劣ではなく、自分が調整できる範囲がどのように変わるかという視点で捉えます。使い慣れたV60を持っている場合は、まず今の基準レシピを記録して比較できる状態にすると良いでしょう。"
        },
        {
          "title": "透過式抽出とリブの役割",
          "body": "ハンドドリップでは、湯を粉の層に通して液体を集めます。円錐形のドリッパー、ペーパー、粉層が組み合わさることで抽出時の流れが決まります。リブはペーパーが壁面に接する部分や水が流れる経路に関わるものですが、実際の水の分布は注湯の位置や量にも左右されます。メーカーが示す設計意図と、個々の家庭で測定した結果は区別して考えましょう。特に粉層を十分通らずに流れる水は濃度や抽出に関わるため、ペーパーの外側に直接湯を当て続けないなど、粉全体を適切に濡らす操作を意識します。流れが速い場合でも時間だけを伸ばそうとせず、味や液量を併せて見て判断することが大切です。"
        },
        {
          "title": "サイズとフィルターを選ぶ",
          "body": "公式情報ではV60 NEOは01・02のサイズが展開されています。日常的に一人分を淹れるのか、複数杯をまとめて淹れるのかを基準に選びましょう。サイズの違いがあると粉の層の深さや注湯時の余裕に関係するため、別サイズへ変更した際は同じ設定で始め、変化を観察して調整するのがおすすめです。対応するペーパーフィルターと、器具を安定して置けるカップやサーバーを用意し、種類やサイズは公式の案内を確認してください。フィルターを変更すると流れや味が変わる可能性があるので、NEOと従来の器具の違いを比較する場合も一度にフィルターまで変えない方が解釈しやすくなります。湯の量がドリッパーに対して多くなりすぎないよう、余裕を持って使います。"
        },
        {
          "title": "基準のレシピを決める",
          "body": "比較用の出発点として粉15g、湯240g（1:16）、湯温92℃程度、中挽きの条件を選びます。これはすべての豆で最適となる公式レシピではありません。ペーパーを準備し、器具を安定した耐熱容器に置きます。粉を入れ、表面を軽くならしてから、取扱方法に従って注湯を始めます。例えば最初に40g程度を加えて約30秒待ち、残りを複数回に分けて注ぐ方法を一つの基準にできます。各注湯の開始時点、湯の総量と抽出終了時刻を記録し、湯面が高くなりすぎないようにしてください。注湯回数よりも、次回同じ操作を再現できることを優先しましょう。豆によっては湯温、粒径、適切な抽出時間が変わりますので、一つの数値に固執する必要はありません。"
        },
        {
          "title": "注湯速度と回数はどう比較するか",
          "body": "同じ豆と粉量、湯量、温度を固定して、まず基準レシピを一杯作ります。次の杯では、例えば残りの湯を二回に分ける操作を三回に分ける操作に変えます。湯の位置と強さはできるだけ同じに保ち、総量も揃えます。注湯回数を増やした場合、湯面の高さや粉層の状態も変化し得るので、抽出時間だけでなく味も記録してください。別の実験では回数を固定して注湯速度だけを少し変えます。粉を大きく揺らすような操作が増えていないかを観察します。粉層の中をどのように湯が通るかを直接測定できない場合でも、操作、見た目、液量、風味を同時に記録することで問題の候補を絞ることができます。"
        },
        {
          "title": "速く落ちるときは挽き目をどうするか",
          "body": "抽出が早く終わるとき、すぐに細挽きへ大きく変更するのはおすすめしません。まず飲んだときに甘さや風味が十分か、濃度が薄いだけなのか、酸味が尖っているかを観察します。好みの風味が得られているなら、時間を無理に伸ばす必要はありません。改善したい味があり、抽出不足が候補になるなら、次の杯で挽き目を小さな幅で細かくしてみましょう。細かくしすぎると微粉などによって流れが遅くなり、抽出が不均一になる場合もあります。どの機種でも通用するクリック数はないため、グラインダーの機種と設定変更の幅を残します。流下が大きく遅れたり後味が重くなったりした場合は元に戻して別の変更を検討します。"
        },
        {
          "title": "苦味、酸味、渋みへの対応",
          "body": "酸っぱさと苦さだけで抽出の過不足を断定できません。酸味の種類や余韻、甘さとの釣り合いを観察し、苦味については少量の加水比較も試すと濃度の問題を切り分ける助けになります。苦味や渋みが強くなり抽出の流れが極端に遅い場合は、挽き目を少し粗くする試行を検討します。湯を強く当てすぎていると感じる場合は、他の条件を変えず注湯だけを穏やかにする方法もあります。期待した改善が見られなければ一度元の設定に戻してください。豆の焙煎度や水質に由来する風味は注湯だけで変えられる範囲に限界があることにも注意します。Brew Taste Advisorを使えば味の問題から変更する候補を整理できます。"
        },
        {
          "title": "抽出時間・TDS・抽出率を記録する",
          "body": "抽出時間は測りやすい指標ですが、時間が長いほど良いという意味ではありません。計測開始点と終了点を自分で決め、出来上がった液量も秤で測ります。屈折計を持っている場合はメーカーの手順で測ったTDSを使い、抽出率を計算すると濃度との違いを確認できます。例えば粉15gから抽出液210g、TDS 1.35%ならカップへの回収量に基づく抽出率は18.9%です。これは計算例でありNEOでの実測値ではありません。数値が変わっても好みの味と対応しない場合があるので、測定結果と感覚評価を並べて記録します。道具がなくてもスケール、タイマー、簡単な味のメモがあれば比較を続けられます。"
        },
        {
          "title": "SwitchやSilk Dripperとの選び分け",
          "body": "V60 NEOは透過式の注湯を通じて抽出を調整する器具です。Switchは湯を止めて浸漬時間を設定できるため、一つの器具で複数の方法を比較したい場合に候補になります。Silk Dripperはウェーブ形のフィルターを使用できる異なる構造の器具で、粉層や流れ方、使うフィルターが異なります。いずれかが誰にとっても優れているという意味ではありません。普段の粉量、抽出する杯数、フィルターの入手性、注湯の自由度、洗いやすさを比べるのが購入の判断になります。既にV60を所有しているなら、現在の一杯にどんな課題があるのかを明確にしたうえで、器具を変更する必要があるか考えましょう。"
        },
        {
          "title": "次に試すべき比較と購入後の学び方",
          "body": "まず同じNEOで基準レシピを二度作り、時間と味のばらつきを確認します。それから挽き目や注湯回数など一つの変更を行い、結果が普段のばらつきを超えているかを判断します。別のドリッパーと比較するときも、豆、水、粉量、温度などを可能な範囲で揃えます。ただし器具専用のフィルターなど揃えられない条件は、比較の違いとして記録してください。時間の短さやSNSの評判だけではなく、味の好みと自分の再現性が評価の中心です。本稿はメーカーの説明と一般的な抽出の考え方を元にした実践ガイドであり、独立した数値による器具の優劣の実測報告ではありません。購入前に解決したい課題を整理し、買った場合も丁寧に条件を検証して使いこなしていきましょう。"
        }
      ],
      "exercise": "同じレシピを2回再現してから注湯回数、または挽き目だけを小さく変え、味を比較しましょう。"
    },
    "en": {
      "title": "HARIO V60 NEO: pouring technique, grind size and brew adjustment",
      "description": "Explore the 72-rib design, establish a pour-over reference, understand drainage and compare recipe changes by taste.",
      "sections": [
        {
          "title": "Understand the brewer's design",
          "body": "V60 NEO is part of HARIO's conical dripper range. HARIO describes its 72 closely spaced ribs as a structure intended to manage water flow, spacing from the filter and bypass. Its base is also designed with drainage in mind. These are manufacturer design descriptions, not independent evidence that every coffee will extract better or taste better. Grind distribution, paper, water and pouring all influence how a brew drains. If you already own a conical dripper, record your current successful recipes before considering a change."
        },
        {
          "title": "Percolation and the role of ribs",
          "body": "In pour-over brewing, water passes through a coffee bed and the beverage collects below. The filter, dripper and packed grounds together influence the path of the water. Ribs affect contact with the paper and available flow paths, but pouring position and water quantity matter too. Distinguish design intent from results measured in your own setup. Avoid pouring mainly against the bare paper or ignoring dry grounds. A fast drawdown is not necessarily a problem; taste and beverage mass give essential context when deciding whether to adjust."
        },
        {
          "title": "Choose the size and filter",
          "body": "HARIO offers NEO in 01 and 02 sizes. Consider the amount you usually brew, the depth of the coffee bed and the headroom you need during pours. Check the manufacturer's guidance for compatible paper and choose a stable heat-resistant vessel. A different filter can influence flow and taste, making it an additional variable when comparing equipment. Keep filter type consistent when that is possible and explicitly record differences when it is not. Never pour more water into the brewer than it can safely hold while draining."
        },
        {
          "title": "Make a repeatable reference",
          "body": "One illustrative recipe starts with 15 g of coffee, 240 g of brewing water (1:16), about 92°C water and a medium grind. It is neither an official NEO recipe nor a universal optimum. Prepare the paper and place the brewer securely. Level the coffee, then add approximately 40 g of water to wet it and wait around 30 seconds. Add the remainder in a few controlled pours, allowing enough headroom to avoid overflow. Record the timing of pours, total water and when drainage finishes. Aim to repeat the method before adjusting it."
        },
        {
          "title": "Test pouring speed and number of pours",
          "body": "Keep the coffee, dose, water and temperature fixed. Make one reference brew, then change the number of pours for the remaining water, perhaps from two to three. Keep pouring placement and intensity as similar as possible. The water level and bed behaviour can change with the number of pours, so note flavour as well as time. In a separate comparison, keep the number of pours constant while adjusting their speed slightly. Observe unexpected bed movement or stalling. Combining observations with sensory notes is more informative than trying to hit an arbitrary total time."
        },
        {
          "title": "What if the brew drains very quickly?",
          "body": "First ask whether the result lacks sweetness, seems dilute or has a sharp sourness that you dislike. A cup you enjoy does not need a longer brew simply because it drained quickly. If insufficient extraction is a plausible cause, test a slightly finer grind while holding other conditions fixed. Finer coffee may change flow, and extreme settings can contribute to stalling or uneven extraction. Record your grinder and the size of the adjustment, rather than prescribing a universal number of clicks. Return to the reference if the next cup is less pleasant."
        },
        {
          "title": "Troubleshoot sourness, bitterness and a drying finish",
          "body": "Assess acidity and sweetness together rather than interpreting sourness as definitive proof of low extraction. A small dilution experiment can help distinguish excessive strength from unpleasant flavour. If a drying or bitter cup accompanies very slow drainage, a slightly coarser grind may be one useful test. If the water stream is strongly disturbing the bed, try gentler pouring as a separate experiment. Bean characteristics, roasting and water also influence taste. Use the Brew Taste Advisor to choose one change and taste again rather than making several changes at once."
        },
        {
          "title": "Add measurements with context",
          "body": "Define consistent start and finish points and weigh the collected beverage. If you have a coffee refractometer, follow its measurement procedure and calculate EY, keeping it distinct from concentration. A hypothetical 15 g dose, 210 g beverage and 1.35% TDS imply 18.9% recovered yield; this is arithmetic, not measured NEO performance. Numbers cannot determine cup quality by themselves. A scale, timer and tasting notebook are enough to begin a useful comparison even if you do not own a refractometer."
        },
        {
          "title": "Compare alternative brewers by your needs",
          "body": "NEO is primarily a percolation brewer for adjusting the way water is poured. Switch adds the ability to retain water for an immersion interval. Silk Dripper uses wave-style filters and a different geometry, introducing other practical variables. Those differences do not establish a universal ranking. Consider dose size, servings, filter availability, cleaning and whether you want more control over pouring or over immersion time. If you already own a V60, identify a concrete limitation in your present brewing routine before spending money on another brewer."
        },
        {
          "title": "Learn from controlled comparisons",
          "body": "Repeat a NEO reference recipe twice to understand normal variation. Then change one variable and see whether the change exceeds that variation. Comparisons with another brewer should match coffee, water, dose and temperature where practical and note variables that cannot match, such as filter geometry. Evaluate aroma, sweetness, acidity, bitterness, texture and finish. This guide explains manufacturer-described design and general experiments; it is not an independently measured ranking of the brewers. The value of the equipment is the cup you enjoy and can repeat, not its reputation or its fastest possible drawdown."
        }
      ],
      "exercise": "Repeat a reference recipe, then compare one small change to pouring or grind."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      },
      {
        "href": "/bench",
        "ja": "無料の抽出率計算ツール",
        "en": "Free EY Calculator"
      }
    ],
    "sources": [
      {
        "url": "https://shop.hariocorp.co.jp/pages/vdn",
        "ja": "HARIO公式：V60 NEOの設計と特徴",
        "en": "HARIO: V60 NEO design and features"
      },
      {
        "url": "https://shop.hariocorp.co.jp/products/vdn",
        "ja": "HARIO公式：V60 NEO製品仕様・サイズ",
        "en": "HARIO: V60 NEO product specification and sizes"
      }
    ]
  },
  {
    "slug": "aeropress-original",
    "ja": {
      "title": "AeroPress Originalの使い方｜初心者向けレシピと味の調整方法",
      "description": "エアロプレス オリジナルの基本、公式の使い方、安全な浸漬時間の比較、加水とグラインダー調整を解説します。",
      "sections": [
        {
          "title": "AeroPress Originalとは",
          "body": "AeroPress Originalは筒状のチャンバーにコーヒー粉と湯を入れ、フィルターを通してプランジャーで液体を押し出すタイプの抽出器具です。粉と湯を接触させる浸漬の要素があり、押し出す操作によって抽出液を取り出す点が一般的なドリッパーとの違いです。使う器具が少なく、片付けや携帯のしやすさを重視する場合にも候補となります。ただし押す力が加わる器具であり、通常のドリッパー以上に受け容器の安定性や使い方を守ることが重要です。また、濃い飲み物を作れることと、エスプレッソマシンと同じ条件で抽出できることは別の話です。ここではOriginalを想定し、他のモデルや追加アクセサリーの性能は同じものとして扱わず、基本の操作を中心に説明します。"
        },
        {
          "title": "安全な準備と通常の向きで使う理由",
          "body": "メーカーは通常の向きで、丈夫で安定したマグなどの上に置いて使う方法を案内しています。細く不安定な容器や、薄く割れやすいガラス容器は避けてください。チャンバー、フィルターキャップ、プランジャーの部品に損傷や汚れがないことを確認し、取扱説明に従って組み立てます。逆さまにして抽出する方法も見かけますが、メーカーは転倒などで熱い液体に触れるリスクがあるため強く非推奨としています。本稿でも推奨しません。熱湯を入れた状態で持ち上げたり、無理に押さえ込んだりせず、水平で丈夫な台を使用しましょう。押し出しには穏やかな一定の力を使い、強い抵抗がある場合は力で解決せず、安全に扱える状態になってから説明書を確認します。"
        },
        {
          "title": "最初はメーカーの基本手順を基準にする",
          "body": "メーカーのオンラインガイドでは、中挽きのコーヒー16～18g程度と約85℃の湯を使う手順が紹介されています。ペーパーを正しく取り付けたチャンバーを丈夫なマグに置き、粉を入れて表面をならし、メーカー指定の目盛り4まで湯を加えます。その後、約3秒の穏やかな攪拌を行い、説明に従ってプランジャーの先端を差し込み、約60秒待ち、無理のない力で抽出を終えます。実際の目盛りや手順は購入した製品の取扱説明を優先してください。湯量を数値で再現したい場合は、器具の上限を厳守したうえで秤を使って記録します。これを最初の比較用の一杯として、豆、粉量、温度、抽出時間、実際に得られた液量、好みの味をメモします。"
        },
        {
          "title": "浸漬時間と押す時間を別々に記録する",
          "body": "AeroPressを使って味を比較するときは、湯を加えた時刻、浸漬を終えて押し始めた時刻、押し終えた時刻を分けて記録すると分かりやすくなります。例えば基本手順で60秒待つ杯と、同じ豆と粉量、湯量、温度、挽き目で待つ時間を少し長くした杯を比較します。メーカーは長めの浸漬を試す場合にも通常の向きを使い、プランジャーのシールを利用して滴下を抑える方法を案内しています。押す速度を競う必要はありませんし、時間を合わせるために無理な力を加えるべきでもありません。安全な操作の範囲で比較して、同じ温度まで冷めた状態の香り、甘さ、酸味、苦味、後味を評価します。"
        },
        {
          "title": "挽き目の調整は小さな幅で行う",
          "body": "浸漬の時間を固定して、挽き目の違いを比べる方法もあります。より細かい設定では接触する表面積が増える一方、粒径の分布や微粉の量によって液体の通り方や押す際の抵抗が変化する可能性があります。細かいほど高品質になるということではありません。基準の杯で改善したい特徴を一つ決め、次の試行で小さな幅だけ変更してみます。強い押圧が必要な状態になったら押し続けず、次回はより扱いやすい設定を検討します。抽出が速いか遅いかだけで結論を出さず、味の変化が自分の目的に合ったかを確認してください。グラインダーごとに設定の刻みや粒径が異なるので、他人のクリック数より自分の機器上での設定変更を記録することが重要です。"
        },
        {
          "title": "濃いコーヒーと加水のバランス",
          "body": "Originalで抽出した濃いコーヒーを、そのまま飲むか、湯を加えて濃度を調整するかは好み次第です。抽出後の加水は粉に湯を追加して抽出を続ける操作とは異なります。例えば抽出液150gに湯30gを加えたと仮定すると、成分の回収量が変わらない範囲では濃度が下がります。できるだけ同じ条件の二つの小杯を作り、一方に少量の湯を加えて味を比べると、強さだけが苦味の印象に影響しているのかを考えられます。このとき、抽出時に加えた湯量、カップに得られた液量、加水量を別の項目として記録しましょう。濃度を測る場合は加水の前後を混同しないようにし、冷める温度差にも配慮します。"
        },
        {
          "title": "アイスでも同じ考え方を使える",
          "body": "冷たい飲み物にしたい場合は、熱い抽出液を安全な容器に取り出してから氷などで冷やす方法を検討できます。押す容器にぐらつく氷を入れたり、熱衝撃に弱いガラスを使ったりしないでください。溶けた氷は加水に相当するので、冷却前の液量と氷の量を記録しておくと濃度の比較に役立ちます。温度が違うと同じコーヒーでも香りや甘さの感じ方が変わるため、温かい杯と冷たい杯の味をそのまま数値の優劣に結びつけないでください。まずは安全な通常の抽出で好きな基準を作り、冷やす条件だけを変える方法が分かりやすい出発点です。好みの味が薄れたと感じた場合も、湯量や加水を一つずつ調整していきます。"
        },
        {
          "title": "清掃、持ち運びと消耗品",
          "body": "旅行や職場で使う場合は、使用するマグの強度と安定性、熱湯を扱う場所、ペーパーとスケールなどの持ち物を確認します。コンパクトであることは、どこでも安全に抽出できることを意味しません。洗浄やコーヒー粉の取り出しは熱い液体がないことを確認し、メーカーの説明に従って行います。部品の適切な手入れや消耗品の入手性、交換方法は長く使う際の判断材料です。フィルターやキャップを他の素材・形状へ替えると流れや味も変わる可能性があります。追加アクセサリーを購入する前に、標準の部品で普段どのような問題が解決できていないかを明確にしましょう。購入費だけではなく、準備から洗浄、収納まで含めた使いやすさで器具を選びます。"
        },
        {
          "title": "SwitchやV60 NEOとの使い分け",
          "body": "AeroPressは抽出液を押し出す操作があり、Switchはスイッチを開いて重力で液体を落とす点が異なります。V60 NEOは注湯を行いながら湯が粉層を通る一般的な透過式の抽出を調整したい人に向く候補です。一人分の抽出、携帯、手軽な濃度調整を重視する場合にはAeroPressを検討する価値がありますが、複数杯をまとめて淹れる場合や細かな注湯操作自体を楽しみたい場合は別の器具が便利なこともあります。抽出方式の違いは味の優劣そのものではありません。所有している道具で一杯を再現できるなら、新しい製品を買う前にレシピを見直すことも合理的です。本記事はメーカーの手順と比較実験の考え方を紹介するもので、各製品の性能を実測して順位づけしたものではありません。"
        },
        {
          "title": "味を記録して自分のレシピを作る",
          "body": "基準のレシピで一杯作り、温度が少し落ちてから酸味、甘さ、苦味、質感、後味をメモしましょう。次の杯では待つ時間か挽き目、あるいは抽出後の加水量を一つだけ変更します。押し出す際の抵抗と使いやすさも、味とは別の評価項目として残します。屈折計がある場合はTDSと出来上がりの重量からカップ内に回収された成分の割合を計算できますが、粉に保持された液体を含む総抽出量とは異なる場合があります。器具の仕組みを覚えるだけでなく、手順を安全に繰り返し、変えた条件と味をつなげることが大事です。Brew Taste Advisorはどの特徴を改善したいのかを整理する際に利用できます。"
        }
      ],
      "exercise": "通常の向きで安全に抽出し、待つ時間だけを変えた2杯を比較しましょう。"
    },
    "en": {
      "title": "AeroPress Original: beginner brewing recipe and flavour adjustment",
      "description": "Learn the standard procedure, safe immersion comparisons, grind adjustment and how dilution affects the resulting cup.",
      "sections": [
        {
          "title": "What is AeroPress Original?",
          "body": "AeroPress Original holds coffee and water inside a chamber and uses a plunger to push the beverage through a filter. It combines contact between coffee and water with a pressing action that differs from a gravity dripper. It may appeal to someone who values a compact setup or straightforward cleanup. Its operation involves force, however, so the receiving vessel and setup must be suitable and stable. A concentrated AeroPress beverage is not automatically equivalent to machine espresso. This guide addresses the Original model rather than assuming every model and accessory operates identically."
        },
        {
          "title": "Set up safely and brew upright",
          "body": "The manufacturer describes upright use on a sturdy mug. Avoid unstable or thin, delicate glass vessels. Inspect the chamber, cap, filter and plunger, then assemble them according to the product instructions on a level, stable surface. The manufacturer strongly discourages the inverted method because a less stable brewer can tip and expose the user to hot liquid. We do not recommend it here. Never force the plunger, move a filled brewer unnecessarily or use excessive pressure. If there is unexpectedly strong resistance, stop rather than forcing it, and consult the equipment instructions when it is safe to do so."
        },
        {
          "title": "Start from the manufacturer's procedure",
          "body": "The official introductory guide describes about 16–18 g of medium-ground coffee and water around 85°C. Prepare the filter and cap, place the chamber on a sturdy mug, add the coffee and level it, then add water to the marked level 4. Stir gently for around three seconds, position the plunger seal as instructed, wait about 60 seconds and press with gentle, steady pressure. The instructions supplied with your specific model take precedence. If using a scale, stay within the safe fill level and record water mass. Note coffee, temperature, dose, timing and beverage mass as your reference."
        },
        {
          "title": "Compare steeping and pressing times separately",
          "body": "Record the time when water is added, the time when pressing begins and the finish. For example, compare the introductory sixty-second wait with a slightly longer interval, holding coffee, grind, dose, water and temperature constant. The manufacturer recommends the upright approach and positioning the plunger seal to limit drip-through for longer steeps, rather than turning the brewer upside down. Never compensate for a timing difference by pressing harder. Compare aroma, acidity, sweetness, bitterness, texture and finish at similar tasting temperatures."
        },
        {
          "title": "Adjust grind in small steps",
          "body": "Changing grind can influence surface area, drainage and pressing resistance. A finer setting is not inherently better, especially if it creates excessive resistance. Keep the steeping interval fixed and make a small grind change in response to a sensory feature you want to alter. If pressing becomes difficult, stop instead of applying more force. Note the grinder model and the amount of adjustment on your own machine; click counts are not universal. Taste and ease of safe operation are both important results of your comparison."
        },
        {
          "title": "Concentration and dilution",
          "body": "You may enjoy the concentrated beverage directly or dilute it after brewing. Adding water to finished coffee is distinct from adding brewing water to coffee grounds. For a hypothetical 150 g beverage, adding 30 g of water reduces concentration assuming no gain or loss of dissolved material. Try comparing an undiluted sample and one with a small measured addition at a similar temperature. Record brewing water, beverage mass and dilution separately. If measuring TDS and EY, never combine a pre-dilution mass with a post-dilution concentration."
        },
        {
          "title": "Apply the same logic to iced coffee",
          "body": "For a cold drink, collect the hot beverage safely before cooling it with ice in a suitable vessel. Do not press onto an unstable pile of ice or use vulnerable glassware that could experience thermal shock. Melting ice adds water, so note the beverage mass and ice quantity when comparing recipes. Temperature also alters sensory perception; differences between hot and cold cups do not prove a difference in extraction. Establish a reliable upright reference before experimenting with a single cooling or dilution variable."
        },
        {
          "title": "Cleanup, travel and consumables",
          "body": "Before brewing away from home, check availability of a sturdy mug, a suitable workspace for hot water, filters and other accessories. Compactness does not mean that every location is safe for brewing. Follow the manufacturer's cleaning instructions and allow components to cool before handling them. Consider the availability of suitable filters and replacement parts. Alternative accessories can affect flow, cleaning and flavour, so establish what problem you need to solve before buying any. Evaluate the complete routine, from preparation to storage, rather than the purchase price alone."
        },
        {
          "title": "Compare the alternatives",
          "body": "Switch releases the beverage through a valve under gravity, while AeroPress uses a plunger. A brewer like HARIO V60 NEO focuses on percolation and pouring technique. For one-person brewing, portability or flexible post-brew dilution, AeroPress may be worth considering. For several servings at once or for the enjoyment of pouring, another brewer may suit you better. These are functional trade-offs, not a measured product ranking. If you already have a brewer you enjoy, first see whether changing your current recipe achieves the improvement you want."
        },
        {
          "title": "Build your own reference recipe",
          "body": "Brew a reference cup and write down acidity, sweetness, bitterness, texture and finish after it cools slightly. In the next cup, alter only one of steeping time, grind or dilution. Include observations about pressing resistance and usability separately from sensory quality. If using a refractometer, a beverage-recovery EY estimate does not necessarily represent all the material dissolved from grounds, because some liquid is retained. This guide combines manufacturer instructions with exercises rather than independently tested performance data. The goal is safe, repeatable experimentation. The Brew Taste Advisor can help identify the next reasonable change."
        }
      ],
      "exercise": "Brew safely upright and compare two cups with only the steeping time changed."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      },
      {
        "href": "/bench",
        "ja": "無料の抽出率計算ツール",
        "en": "Free EY Calculator"
      }
    ],
    "sources": [
      {
        "url": "https://aeropress.com/pages/how-to-use",
        "ja": "AeroPress公式：基本手順と安全な操作",
        "en": "AeroPress: introductory brewing instructions"
      },
      {
        "url": "https://help.aeropress.com/en-US/i-have-heard-of-people-using-an-%22inverted-method%22-why-do-they-use-it-123217",
        "ja": "AeroPress公式：逆さまの抽出方法に関する安全上の注意",
        "en": "AeroPress: inverted method safety notice"
      },
      {
        "url": "https://help.aeropress.com/en-US/can-i-press-into-a-glass-carafe-273827",
        "ja": "AeroPress公式：適切な受け容器の注意",
        "en": "AeroPress: using a suitable receiving vessel"
      }
    ]
  },
  {
    "slug": "beandy-silk",
    "ja": {
      "title": "BEANDY Silk Dripperの使い方｜ウェーブフィルターと抽出レシピ",
      "description": "ビンディーのシルクドリッパーの材質、フィルター選び、基準レシピ、注湯の比較、購入判断のポイントを解説します。",
      "sections": [
        {
          "title": "Silk Dripperの特徴とこの記事の位置づけ",
          "body": "BEANDY Silk Dripperはウェーブ形のペーパーフィルターを使って抽出するドリッパーです。メーカーは花びら状の構造で液体の流れを管理する設計を紹介しています。飲み口のなめらかさや甘さを意識した製品として説明されていますが、設計の意図と個々の抽出で得られる香味は区別しましょう。フィルターの種類、挽き目、粉層の状態、湯量、温度によって同じ器具の味も変わります。この記事では製品の公式仕様と一般的な抽出の比較方法を紹介しますが、他社器具より抽出が均一になると実測によって証明した記事ではありません。なお筆者にはBEANDYの英国市場開拓に関わった経歴があります。利害関係が評価に影響し得るため、購入を判断する際はこの点も踏まえてください。"
        },
        {
          "title": "材質と重量、使うフィルターの確認",
          "body": "メーカーの公開仕様によると、ドリッパー本体はTritanという飽和ポリエステル樹脂で作られており、重量は約61gで、日本の燕三条で生産されています。対応するペーパーフィルターとしてカリタウェーブ155・185または同等品が案内されています。形状やサイズが同じように見えても、素材や紙の特性によって湯の流れが変わる場合があるため、比較中は同じフィルターを使い続けましょう。メーカーは耐熱温度を100℃と案内し、使用直後は本体が高温になり、高温状態で強い力を加えると変形の恐れがあることも説明しています。樹脂製だから熱いまま触れてよいという意味ではありません。購入時は最新の製品仕様と取扱方法を確認してください。"
        },
        {
          "title": "ウェーブ形フィルターと粉の層",
          "body": "ウェーブ形のフィルターは折り目が連続する形状です。使用時には器具へ無理なくセットし、紙の形状が大きくつぶれていないかを確認します。リンスが必要かどうかを含めて、器具とペーパーの取扱案内を守りましょう。粉の層の形や深さが円錐形フィルターの器具とは異なり得ますが、これだけでどちらの味が優れるかは決まりません。粉量が少なすぎたり湯を一箇所に強く当て続けたりすると、粉層の状態が変化する可能性があります。粉を平らにしてから、湯を適度に分散して注ぐことを一つの基準にします。フィルターの折り目や見え方を整えること自体を目的にせず、味と再現性につながる操作かを比較するのが大切です。"
        },
        {
          "title": "一人分の基準となるレシピを作る",
          "body": "まず粉12gに湯192g（1:16）、湯温92℃程度、中挽きという比較用の条件から試せます。これはBEANDYの公式レシピや特定の豆に最適という主張ではありません。安定した耐熱カップまたはサーバーの上に器具と適合するフィルターをセットし、粉を入れます。比較例として最初の湯を約30gとし、30秒程度待ってから残りを複数回に分けて注ぎます。器具に対して十分な余裕があることを確かめ、湯が多くなりすぎないように調整してください。最初から注湯や湯温を細かく最適化するより、湯量、温度、挽き目、注湯の回数と時間、杯の重量を確実に記録できる手順にする方が、後の比較に役立ちます。"
        },
        {
          "title": "注湯回数・速度の違いを観察する",
          "body": "基準となる杯を作成したら、次の杯では湯量や粉量をそのままに、注湯回数だけを変えてみます。例えば残りの湯を二分割する場合と三分割する場合を比べます。湯を注ぐ位置と強さはできるだけ揃えてください。回数を増やした場合には粉層の状態、湯が落ちる速さ、湯面の高さなどが変わり得ます。次の別の試行で回数を元に戻して注ぐ速度を少し変えると、どの変更が飲みやすさにつながったか検討しやすくなります。器具の構造上の特徴だけで流れが決まるのではなく、粉と湯、紙が組み合わさって実際の結果になります。抽出時間が短い方を自動的に良いと判断せず、実際の味を比較します。"
        },
        {
          "title": "挽き目と味の改善を一つずつ試す",
          "body": "香りと甘さが弱く、酸っぱさが目立つ杯であれば、挽き目を少し細かくして比較するのが候補です。ただし細かい粉が増えると流れが遅くなり、目詰まりなどを起こす可能性があります。極端な渋みや苦味があり、落ち切りまでの時間も長い場合は、挽き目を少し粗くするか、注湯の強さを控えるなどの別々の試行を検討します。濃度が強く感じられる場合は、抽出した一部を少量の湯で薄めた杯との比較も役立ちます。酸味や苦味は焙煎や豆の特性に由来することもあり、抽出操作だけですべて消えるとは限りません。普段の味に対して何を改善したいか言葉にし、変更による結果を確認してから次の試行へ移ります。"
        },
        {
          "title": "使う水と抽出条件を固定する理由",
          "body": "異なる水で同じレシピを淹れると、そのミネラル組成などによって感じられる味が変わる場合があります。豆を比較するなら水を揃え、水を比較するなら豆と器具を固定するというように、どの条件を評価するかを決めます。グラインダー、挽き目、豆の保管状況、焙煎日が違うことも結果の原因候補です。すべてを数値化する必要はありませんが、後から比較できる情報は記録しておきます。例えば朝の一杯を基準にしたい場合、同じ水、同じ秤、同じ注湯の順序を一定期間続けてみると良いでしょう。Silk Dripperの特徴を理解したいのなら、別のドリッパーに変えた日に水やペーパーまで一斉に変えてしまうより、一致させられない条件を明示したうえで比較する方が妥当です。"
        },
        {
          "title": "軽さ、片付けと耐久性の考え方",
          "body": "メーカーが案内する重量の軽さは、収納や持ち運びを考える際に役立つ情報です。ただし耐久性は使い方や状態によって変わるため、素材だけから絶対に破損しないと保証することはできません。熱い器具への力、衝撃、傷などに注意し、手洗いする際は公式の案内に従って柔らかいスポンジを使用します。公式説明では食洗機対応とも案内されていますが、使用する機器の条件を含めて製品の取扱方法を優先します。外出先で抽出する場合、軽量な器具に加え、適切なペーパー、安定した耐熱容器、湯を安全に扱える場所が必要です。自宅では置き場所や乾かし方、日々の洗浄時間も含めて、使い続けられる道具か判断します。"
        },
        {
          "title": "V60 NEO・Switch・AeroPressとどう選び分けるか",
          "body": "Silk Dripperはウェーブ系ペーパーを使った透過式抽出を試したい人に向く候補です。V60 NEOは円錐形の透過式器具なので、すでにその形状で注湯の基準ができている人には比較の対象となります。Switchは湯を止めて浸漬の時間を調整でき、AeroPressは押し出す操作を用いる器具です。これらを比較するときはフィルターの流通性、準備や清掃、普段の杯数と収納、持ち運ぶ必要があるか、どの抽出操作を楽しみたいかという視点を使いましょう。既に手持ちの器具で好みの杯が作れているなら、買い足す必要があるとは限りません。メリットが自分の日常で活かせる場合に検討するという考え方が、器具選びで後悔を減らす助けになります。"
        },
        {
          "title": "比較を記録し、購入判断にも活かす",
          "body": "同じ豆、粉量、湯量、挽き目、湯温で基準の一杯を作り、もう一杯は注湯だけを変えてみましょう。抽出液の重量、かかった時間、冷めてからの香り、酸味、甘さ、苦味、質感、後味を記録します。可能なら同じ条件を繰り返して、偶然の差ではないかを確認します。屈折計があれば濃度やカップに回収された抽出成分の推定値も補助的に利用できます。器具の比較ではメーカー説明を出発点とし、特定の製品の効果を根拠なく断定しないことが大切です。購入候補として検討する際は掲載販売ページで現行仕様と付属品、送料などを自分で確かめてください。Brew Taste Advisorで抽出条件を整理することは、購入の有無に関係なく行えます。"
        }
      ],
      "exercise": "基準レシピを一杯作り、次の杯は注湯回数だけを変えて味や液量を比べましょう。"
    },
    "en": {
      "title": "BEANDY Silk Dripper: wave filters, brewing recipes and practical comparisons",
      "description": "Understand the official specifications, establish a one-cup recipe and decide whether this brewer fits your daily routine.",
      "sections": [
        {
          "title": "What the Silk Dripper is",
          "body": "BEANDY Silk Dripper is a pour-over brewer compatible with wave-style paper filters. The manufacturer describes a petal-shaped design intended to control liquid flow, with an emphasis on sweetness and smooth texture. Design intent is not independent proof of a sensory or extraction advantage over other brewers. Grind, filter, pouring, coffee and water can all influence the result. This is a practical guide based on manufacturer information and controlled brewing exercises, not a measured head-to-head performance review. The author has been involved in BEANDY's UK market development; consider that relationship when making purchasing decisions."
        },
        {
          "title": "Materials, mass and compatible paper",
          "body": "According to BEANDY's official specifications, the body is made of Tritan polyester resin, weighs approximately 61 g and is manufactured in Tsubame-Sanjo, Japan. Compatible filters include Kalita Wave 155/185 or equivalents. Papers that look similar may differ in their flow characteristics, so maintain the same type during comparisons. The manufacturer lists a heat resistance of 100°C and warns that the body becomes hot after use and can deform if strong force is applied while hot. Resin does not mean burn-proof. Check the current product instructions and specifications before use."
        },
        {
          "title": "Understand the paper and bed",
          "body": "Wave-style paper has a series of folds. Fit it without forcing or excessively crushing those folds, and follow the equipment instructions for paper preparation. Bed geometry may differ from a conical system, but that does not demonstrate a superior cup. The distribution and depth of grounds and the way water enters the bed also matter. Level the coffee and use a controlled pour as your reference. Rather than judging the appearance of the spent bed in isolation, compare brewing observations with the flavour and consistency of the drinks you actually enjoy."
        },
        {
          "title": "Establish a single-serving recipe",
          "body": "An illustrative starting recipe uses 12 g of coffee and 192 g of water (1:16), a medium grind and water around 92°C. It is not an official BEANDY recipe or an optimum for every coffee. Secure the brewer above an appropriate stable heat-resistant vessel and fit the specified paper. One comparison procedure adds around 30 g of water, waits approximately 30 seconds, and then adds the remainder in controlled pours. Leave enough room to prevent overflow and record the water, timing, grind and resulting beverage mass before attempting to optimise the recipe."
        },
        {
          "title": "Compare the number and speed of pours",
          "body": "Make a reference cup with the same dose, water and temperature. For the next cup, change only the number of pours for the remaining water, perhaps from two to three. Keep the pouring location and intensity as similar as possible. Observe changes to water level, the bed, drainage time and flavour. In a separate experiment, hold the number of pours fixed and change pouring speed a little. The dripper, paper, coffee and water act together, so do not attribute every change in flow to the brewer itself or treat faster brewing as automatically better."
        },
        {
          "title": "Adjust grind and flavour step by step",
          "body": "If a cup lacks sweetness and has unpleasant sharp sourness, try a modestly finer grind as one possible test. Finer particles may affect drainage and extreme adjustment can contribute to stalling. If an unpleasant drying finish accompanies very slow drainage, compare a slightly coarser setting or gentler pouring in separate experiments. A small dilution comparison may help determine whether a drink is simply more concentrated than you prefer. Some bitterness and acidity arise from coffee and roast characteristics, not just extraction. State the sensory change you want before choosing your next adjustment."
        },
        {
          "title": "Control water and other conditions",
          "body": "Water composition can influence the perception of brewed coffee. To compare brewers, keep the water, coffee, dose, temperature and grinder consistent wherever possible. Record roast date, storage and filter type when they may affect interpretation. You do not need to quantify every variable; start by logging the conditions you can reliably reproduce. Changing water, coffee and brewer at the same time makes it difficult to assign the result to one change. When exact matching is impractical, explicitly note the differences rather than describing a comparison as perfectly controlled."
        },
        {
          "title": "Consider weight, cleanup and durability",
          "body": "The manufacturer-specified low weight is relevant when considering storage and travel. However, material alone cannot guarantee that the brewer will never be damaged. Avoid unnecessary force while hot, impacts and scratching. The manufacturer recommends a soft sponge for hand washing and describes the product as dishwasher compatible; follow the product and appliance instructions. For travel, also consider compatible filters, a sturdy heat-resistant vessel and access to a safe place to handle hot water. At home, evaluate cleaning, drying and storage as part of the daily routine."
        },
        {
          "title": "Compare it with NEO, Switch and AeroPress",
          "body": "Silk Dripper may suit someone interested in percolation with wave-style paper. V60 NEO uses conical geometry, which may already be familiar if you have an established V60 recipe. Switch adds controlled immersion, while AeroPress uses a plunger to separate beverage from grounds. Consider filter availability, serving size, preparation and cleanup, portability and the brewing technique you enjoy. Design differences do not by themselves prove superiority. If your existing brewer makes coffee you like consistently, buying another one is not necessary unless it offers a useful change in your routine."
        },
        {
          "title": "Record results before deciding to buy",
          "body": "Prepare a reference brew and another with one pouring adjustment while keeping coffee, water, temperature, dose and grind stable. Weigh the collected beverage and record time, aroma, acidity, sweetness, bitterness, texture and finish after comparable cooling. Repeat the comparison to see whether a difference is reproducible. With a suitable refractometer, TDS and beverage-recovery EY can be additional observations. Check the seller's current product specifications, included accessories and delivery conditions when considering a purchase. You can use the Brew Taste Advisor to improve your brewing whether or not you decide to buy this device."
        }
      ],
      "exercise": "Compare a reference recipe with one change to the number of pours."
    },
    "tools": [
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      },
      {
        "href": "/bench",
        "ja": "無料の抽出率計算ツール",
        "en": "Free EY Calculator"
      }
    ],
    "sources": [
      {
        "url": "https://beandycoffee.com/products/silk-dripper",
        "ja": "BEANDY公式：Silk Dripperの仕様と対応フィルター",
        "en": "BEANDY: Silk Dripper specifications and compatible filters"
      },
      {
        "url": "https://beandycoffee.com/pages/silk-dripper-1",
        "ja": "BEANDY公式：形状・材質・取扱上の注意",
        "en": "BEANDY: design, material and handling guidance"
      }
    ]
  },
  {
    "slug": "extraction-yield",
    "ja": {
      "title": "コーヒーの抽出率（EY）とTDSの計算方法｜数値を味の改善に活かす",
      "description": "抽出液の重量・粉量・TDSから抽出率を計算する方法。計算例、測定誤差、浸漬式と透過式の違い、味の調整まで解説します。",
      "sections": [
        {
          "title": "TDSとEYは何が違うのか",
          "body": "コーヒーの味を数値で管理する際、まず覚えたいのがTDSと抽出率（Extraction Yield、以下EY）の違いです。TDSは液体の質量に対して溶解した固形分がどの程度あるかを示す濃度の指標です。EYは使った乾燥コーヒー粉に対して、飲み物に回収された固形分がどれだけあるかを推定する指標です。例えば、少量の濃いコーヒーと、大きなカップの比較的薄いコーヒーでは、TDSが前者の方が高くても、後者の方が多くの成分を回収している場合があります。濃い一杯と、よく抽出できた一杯は必ずしも同じ意味ではありません。数字を測る目的は、好きな味を次回も作るために変化を説明しやすくすることです。"
        },
        {
          "title": "抽出率の計算式と単位",
          "body": "抽出率（%）＝抽出液重量（g）× TDS（%）÷ 乾燥粉量（g）。TDSが1.35%という表示なら、式には1.35を入れます。例えば粉15gから抽出液210gが得られ、TDSを1.35%と測定した場合、回収した溶解固形分は210×0.0135＝2.835g、EYは2.835÷15×100＝18.9%です。最初の湯量が240gでも、計算上の液量は210gになります。粉に保持された水や器具内に残る液体、蒸発などがあるため、投入した湯の重量と出来上がりの重量は一致しません。湯量を誤って240gとして計算すると21.6%となり、結果が2.7ポイントずれてしまいます。計算ツールにも実際に秤量した飲み物の重さを入力してください。"
        },
        {
          "title": "同じTDSでも抽出率が違う理由",
          "body": "説明用に二つの架空の抽出結果を比べます。Aは粉15g、抽出液180g、TDS 1.45%でEY 17.4%。Bは粉15g、抽出液220g、TDS 1.30%でEY約19.1%です。Aは濃度が高いにもかかわらず、Bの方が回収した固形分が多いと計算できます。この違いを理解していると、味が薄いから抽出不足、濃いから過抽出という短絡的な診断を避けられます。濃度は飲み心地や味の強さを検討するために使い、抽出率は粉から回収された成分の量を比較するために使います。ただしこのデータだけでAとBのどちらが美味しいとは言えません。豆自体の特性や温度、成分の種類、抽出の偏りを含めて感覚評価を行う必要があります。"
        },
        {
          "title": "測定の準備と屈折計の扱い",
          "body": "TDSの測定にはコーヒー用の屈折計を使う方法があります。屈折計は試料の屈折率から濃度を推定する機器なので、糖度計のBrix表示をそのままコーヒーのTDSとみなさないでください。メーカーが案内する校正方法に従い、測定面をきれいにしてから使います。抽出液を軽く混ぜて均質化し、定められた温度や試料の準備方法を守ります。微粉や気泡、測定面の汚れ、試料温度などによって測定値が安定しないことがあります。エスプレッソとペーパードリップで試料のろ過方法が違う場合もあるため、必要に応じて専用フィルターを使いましょう。機器の説明書にない自己流の前処理を続けるより、同じ条件を守って測定する方が比較には重要です。"
        },
        {
          "title": "誤差をどのくらい意識するべきか",
          "body": "粉15g、抽出液210gという条件で、TDSが1.30%ならEYは18.2%、1.40%なら19.6%になります。TDSの表示の差はわずか0.10ポイントですが、EYでは1.4ポイントの差になります。一方、同じ濃度1.35%で抽出液を210gから205gに見誤ったとすると、EYは18.45%となります。このように、測定精度と重量記録の両方が結果を左右します。小数点以下の値が表示されても、科学的にそこまで正確な測定ができたとは限りません。測定を繰り返してばらつきを確認し、平均値だけでなく範囲も記録します。試行間の差が普段の測定のばらつきより小さいなら、結果を断定せず同じレシピで再試行する判断も大切です。"
        },
        {
          "title": "透過式と浸漬式で同じ数字を比較するとき",
          "body": "ペーパードリップのような透過式抽出では、流れる湯が粉を通り、カップに抽出液が集まります。一方、フレンチプレスや浸漬式ドリッパーでは粉と液がある程度一緒に接触し、取り出した後にも粉の中に液が保持されます。この保持液には溶解固形分が含まれるため、カップに回収した液だけで計算する簡便なEYと、粉から実際に溶出した全量を表す抽出率は同一ではありません。浸漬式に関する平衡モデルの研究も、濃度と抽出量の関係を単純に同一視できないことを示しています。器具間比較では計算方式、測定のタイミング、取り出し方を明記し、同じ方式の中で再現性を見つけることをおすすめします。ツールの値は回収量に基づく推定として扱ってください。"
        },
        {
          "title": "加水とブリューレシオを区別する",
          "body": "ブリューレシオとは粉と投入する湯の比率です。15gの粉に240gの湯なら1:16です。一方で、抽出後に加水して飲みやすい濃度に調整する方法もあります。例えば210g、TDS 1.35%のコーヒーに水30gを加えた場合、溶解固形分の増減がないと仮定すると濃度は2.835g÷240g×100＝約1.18%です。元の抽出で得られた固形分量は同じなので、正しく測定したEYは概ね18.9%のままです。加水前の重量と加水後のTDSを組み合わせると違う結果になります。抽出の改善と濃度の調整を切り分け、抽出時の湯量と抽出後の加水量を別々の項目として記録します。これは、濃度を下げると味が改善するのかを調べるための有用な実験にもなります。"
        },
        {
          "title": "「理想の抽出率」を追いすぎない",
          "body": "従来のブリューイングチャートでよく参照される抽出率18～22%は、あらゆるコーヒーや飲み手に共通の合格範囲ではありません。特定の条件下の研究や設計指標は比較の出発点として便利ですが、焙煎、豆、水、抽出方法、個人の好みによって評価は変わります。また同じ平均抽出率でも、粉層の中で十分に抽出された場所と十分に抽出されなかった場所が混在している可能性があります。抽出の不均一性についての研究では、流れと粒子の分布が抽出の挙動に関わることが示されています。高いEYを狙うことで目詰まりや不快な後味が生じるなら、数値を伸ばすよりも味と再現性を優先します。好みの杯ができたら、それを自分の基準として記録しておきましょう。"
        },
        {
          "title": "ハンドドリップで数値と味を一緒に検証する",
          "body": "実践では同じ豆、同じ水、同じ器具とフィルターを用意し、粉量、湯量、湯温を固定します。最初の杯は普段の挽き目で抽出し、次に少し細かい設定で同じ手順を繰り返します。両方について抽出終了時間、抽出液重量、TDS、EYをメモします。香り、甘さ、酸味、苦味、口当たり、後味は同程度に冷めた状態で評価します。数値が上がったから良いと決めず、実際に甘さや質感が改善したか確認しましょう。細かくした方で流れが止まりかけた場合は、その観察も重要です。次の実験で湯温も同時に変えると、どちらの変更が結果に関係したか判断しにくくなります。比較の単位は一つの変更とし、可能なら順序を変えて再試行します。"
        },
        {
          "title": "記録に残すべき項目と無料計算ツール",
          "body": "長期的に管理するなら、豆の名前、焙煎日、抽出日、水の種類、グラインダーと設定、粉量、湯量、温度、注湯方法、回収重量、TDS、EYを記録します。測定条件や計算方式、加水の有無も残しておくと後日を比べやすくなります。全項目を毎回測れない場合は粉量、湯量、時間、味から始めて構いません。屈折計を買わなくても、好みの一杯を再現する習慣は作れます。STORK COFFEEのEY Calculatorでは、粉量、抽出液重量、TDSを入力して計算を確認できます。数値の意味が不明なまま器具を増やすより、少数の測定項目を継続し、味との関係を蓄積する方が実用的です。味を変えたい場合はBrew Taste Advisorで一つずつ調整の候補を検討しましょう。"
        }
      ],
      "exercise": "同じ豆で挽き目だけを変えた2杯を比較。抽出液重量、TDS、EYと味を記録しましょう。"
    },
    "en": {
      "title": "Coffee extraction yield (EY) and TDS: calculating and interpreting the numbers",
      "description": "Learn the calculation, measurement uncertainty, differences between brewing methods, and how to connect numbers to taste.",
      "sections": [
        {
          "title": "What is the difference between TDS and EY?",
          "body": "Total dissolved solids (TDS) describes the mass fraction of dissolved material in a beverage and provides an estimate of its strength. Extraction yield (EY), as calculated from the beverage you collect, estimates how much dissolved material was recovered relative to the dry coffee dose. A small concentrated drink can have a higher TDS but contain less dissolved coffee than a larger, less concentrated beverage. The distinction matters when you are troubleshooting a cup that seems weak or intense. Measurement is not a substitute for tasting; it is a way to make a desirable outcome easier to describe and repeat."
        },
        {
          "title": "The formula and a worked example",
          "body": "EY (%) = beverage mass (g) × TDS (%) ÷ dry coffee dose (g). Enter 1.35 for a TDS reading of 1.35 percent when using this equation. For 15 g of coffee, 210 g of beverage and 1.35% TDS, 210 × 0.0135 equals 2.835 g of dissolved material. Dividing that mass by the dose and multiplying by 100 gives 18.9% EY. If you started with 240 g of water, do not substitute that amount for the beverage mass. Some water and dissolved material remain in the grounds or equipment, and some water can evaporate. Using 240 g in the example incorrectly gives 21.6%."
        },
        {
          "title": "Higher strength does not necessarily mean higher yield",
          "body": "Consider two hypothetical brews made with 15 g of coffee. Brew A yields 180 g at 1.45% TDS, or 17.4% EY. Brew B yields 220 g at 1.30% TDS, or approximately 19.1% EY. A is stronger, whereas B has recovered more dissolved material relative to the dose. This is why a weak-tasting drink is not automatically under-extracted and a strong drink is not automatically over-extracted. Neither calculation identifies the tastier cup. Coffee origin, roast, water, extraction uniformity and the drinker's preference can affect that judgment."
        },
        {
          "title": "Prepare your measurement carefully",
          "body": "A coffee refractometer estimates concentration from the refractive index of a sample. Do not assume that a generic sugar refractometer's Brix reading is coffee TDS. Follow the coffee instrument's calibration and cleaning instructions and mix the beverage to obtain a representative sample. Temperature, bubbles, particles and a contaminated measuring surface may influence results. Some methods, especially espresso, require a different sample preparation procedure; consult the specific instrument instructions. Consistent preparation is more useful for comparisons than changing the procedure to obtain a preferred reading."
        },
        {
          "title": "Understand measurement uncertainty",
          "body": "With a 15 g dose and 210 g of beverage, TDS values of 1.30% and 1.40% produce EY estimates of 18.2% and 19.6%, respectively. A difference of just 0.10 percentage points in TDS therefore means 1.4 percentage points in the calculated EY. At 1.35% TDS, measuring 205 g rather than 210 g changes the result to 18.45%. Displayed decimal places do not guarantee that level of measurement accuracy. Repeat measurements when possible, note their variation and avoid interpreting a difference smaller than your usual uncertainty as a proven improvement."
        },
        {
          "title": "Percolation versus immersion",
          "body": "In a pour-over, water passes through a bed and beverage collects beneath it. With immersion, the grounds and liquid remain in contact and dissolved material is left in the liquid retained among the grounds when the drink is separated. A beverage-recovery estimate therefore does not necessarily equal the total mass extracted from every particle. Research on equilibrium desorption in full immersion illustrates why concentration and extraction should not be equated. When comparing brewers, record your separation procedure, the timing of measurements and the calculation convention. The calculator here estimates recovered solids rather than every solid that dissolved."
        },
        {
          "title": "Brew ratio and post-brew dilution",
          "body": "A 15 g dose and 240 g brewing water give a 1:16 brew ratio. Adding water after brewing is different from passing extra brewing water through the grounds. Suppose a beverage of 210 g at 1.35% TDS is diluted with 30 g of water. Assuming no gain or loss of dissolved material, the resulting strength is approximately 1.18%; its extraction estimate remains about 18.9% if the matching mass and concentration are used. Do not pair a pre-dilution weight with a post-dilution TDS reading. Record brewing water and added water separately."
        },
        {
          "title": "Avoid turning a brewing chart into a universal target",
          "body": "The traditionally cited 18–22% extraction range is a reference, not a universal pass/fail test. Coffee varieties, roast, water, brew methods and personal preferences can produce enjoyable beverages at different measurements. An average extraction estimate also does not say how evenly coffee was extracted across the bed. Research on extraction uniformity helps explain why controlling the flow and grind distribution matters. If a higher number coincides with clogging or a drying finish that you dislike, choose taste and reproducibility rather than pursuing a number without context."
        },
        {
          "title": "A controlled experiment you can repeat",
          "body": "Use the same coffee, water, brewer, filter, dose, water quantity and temperature. Brew one cup with your usual grind and another with a slightly finer setting, keeping everything else as consistent as you can. Record brew time, beverage mass, TDS and EY. At comparable serving temperatures, assess aroma, acidity, sweetness, bitterness, texture and finish. Did the numerical change accompany the sensory change you wanted? Note any stalling or uneven drainage. Change only one variable for your next comparison and repeat the experiment if the difference is small or inconsistent."
        },
        {
          "title": "What to record and how to use the calculator",
          "body": "A useful log includes coffee identity, roast date, brew date, water, grinder setting, dose, water mass, temperature, pouring procedure, beverage mass, TDS and estimated EY. Add tasting notes and details of dilution and measurement methods. If you do not own a refractometer, consistent weighing, timing and tasting are still valuable habits; you do not need to buy one to begin learning. Use the free EY Calculator when you have the necessary measurements and the Brew Taste Advisor when you want to choose a single sensible adjustment. Build a record of cups you enjoy, rather than collecting measurements without a question."
        }
      ],
      "exercise": "Compare two brews with only grind size changed. Record the beverage mass, TDS, EY and taste."
    },
    "tools": [
      {
        "href": "/bench",
        "ja": "無料の抽出率計算ツール",
        "en": "Free EY Calculator"
      },
      {
        "href": "/brew-advisor",
        "ja": "抽出の味改善ツール",
        "en": "Brew Taste Advisor"
      }
    ],
    "sources": [
      {
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6668809/",
        "ja": "研究論文：抽出の均一性とEYの計算式（2019）",
        "en": "Research paper: extraction uniformity and EY equation (2019)"
      },
      {
        "url": "https://doi.org/10.1038/s41598-021-85787-1",
        "ja": "研究論文：浸漬式抽出の濃度と抽出率の平衡モデル（2021）",
        "en": "Research paper: an equilibrium model for full-immersion coffee (2021)"
      },
      {
        "url": "https://sca.coffee/sca-news/25/issue-13/towards-a-new-brewing-chart-xpj8t",
        "ja": "SCA：ブリューイングチャートの再検討",
        "en": "SCA: towards a new brewing chart"
      }
    ]
  },
  {
    "slug": "roast-development-time-ratio",
    "ja": {
      "title": "コーヒー焙煎のDTRとは？計算方法・目安の考え方と記録のコツ",
      "description": "一次ハゼから煎り止めまでの時間と総焙煎時間からDTRを計算する方法。焙煎度、味、RoRとの違いも実践的に解説します。",
      "sections": [
        {
          "title": "DTRとは何を示す指標なのか",
          "body": "コーヒーの焙煎を学ぶとDevelopment Time Ratio（デベロップメントタイムレシオ、以下DTR）という言葉をよく目にします。これは一次ハゼが始まってから排出するまでのデベロップメントタイムが、投入から排出までの総焙煎時間の何%に当たるかを表す時間の比率です。一次ハゼを基準にした数値であり、豆の中心までの熱の伝わり方や化学反応の進行度を直接測定するものではありません。時間比率が同じ二つの焙煎が、同じ焙煎度になる保証もありません。プロファイルを比較するときの共通言語として役立つ一方、数字だけで焙煎の完成度を評価しないことが重要です。まず自分が記録したい時間の区間と、何のために比較するのかを明確にしましょう。"
        },
        {
          "title": "DTRの計算式と分・秒の扱い",
          "body": "DTR（%）＝（排出時刻 − 一次ハゼ開始時刻）÷ 総焙煎時間 × 100です。例えば投入を0:00、一次ハゼを8:10、排出を9:30とします。総焙煎時間は570秒、一次ハゼ時刻は490秒、デベロップメントタイムは80秒です。したがって80÷570×100＝約14.0%になります。分と秒を小数のように引き算すると誤差が生じるため、まず両方を秒に換算しましょう。9分30秒を9.30分と入力するのは間違いです。なお、この例は計算方法の説明のための仮の数字であり、特定の生豆や焙煎機に適したプロファイルを示したものではありません。一次ハゼの開始時刻が不明なら、正確なDTRを算出できないことも記録に残します。"
        },
        {
          "title": "同じDTRが同じ焙煎にならない理由",
          "body": "例えば総焙煎時間8分、デベロップメント72秒の焙煎と、総焙煎時間12分、デベロップメント108秒の焙煎はいずれもDTR 15%です。ところが絶対時間は36秒違い、一次ハゼ前の時間も異なります。その間に豆が経験する温度、熱の移動、乾燥、化学反応が同じであるとは考えにくいでしょう。逆に、デベロップメントが同じ90秒でも、総時間9分なら約16.7%、12分なら12.5%です。DTRの上昇が本当に一次ハゼ後の時間が延びた結果なのか、一次ハゼ前が短くなった結果なのかを分けて見る必要があります。比較の際は比率と絶対時間を両方記録することで、数字だけでは見えない差が明らかになります。"
        },
        {
          "title": "黄変・メイラード・一次ハゼをどう記録するか",
          "body": "焙煎中には色や香り、音が変わる節目があります。投入後は水分変化が進み、見た目が黄色っぽくなる黄変、褐色化が進む区間、一次ハゼといった変化を観察できます。焙煎現場では黄変をドライングの終点として便宜的に記録することがありますが、その瞬間に水分移動が完全に終わるわけではありません。メイラード反応など化学反応の境界も目視のタイムスタンプと厳密に一致するとは限りません。記録上の区間は観察のために定義した目安として扱います。一次ハゼの始まりが散発的な音なのか連続的な音なのか、判断基準をあらかじめ決め、同じ器具ではなるべく統一しましょう。聞こえづらいバッチは推測と明記し、無理に正確な時刻を作らないようにします。"
        },
        {
          "title": "焙煎度とDTRを分けて考える",
          "body": "焙煎度は豆の色や粉の色、質量減少、味わいなど複数の情報で観察できます。DTRは時間の割合なので、同じ比率でも排出時の温度や温度推移が違えば色や香味が変わる可能性があります。色を測定する道具がある場合は、測定器の指示に従って豆の状態や測定条件を統一し、同一機器の結果を並べます。質量減少率は、生豆重量と焙煎後重量の差を生豆重量で割って100倍します。例えば106gから92gになれば約13.2%ですが、水分や揮発成分などが関係するため、この値も焙煎度そのものと同義ではありません。生豆の保管条件、投入量、計測のタイミングを併記すると、異なるロットや機器での比較に役立ちます。"
        },
        {
          "title": "RoRと温度測定を同じ画面で確認する",
          "body": "Rate of Rise（RoR）は一般に一定時間当たりの温度変化を表します。DTRと違って比率ではなく温度の変化速度です。焙煎機のセンサー位置、測定対象、応答速度、表示の平滑化によって数値の見え方は変わります。例えば一次ハゼ付近の温度表示が似ていても、異なる機種の温度が同じ熱履歴を意味するとは限りません。RoR、節目の時刻、排出温度、バッチ量などを一緒に記録すると、DTRが変わった背景を検討しやすくなります。ただしグラフの形だけがきれいでも品質を保証しません。普段の安全な運転手順を維持し、温度や熱源の設定変更は機械の取扱説明書と職場の手順の範囲内で行ってください。"
        },
        {
          "title": "研究ではデベロップメント時間と香味にどんな関係があるか",
          "body": "Alstrupらの2020年の研究では、一次ハゼ後の時間を変えた焙煎について官能評価と化学分析を行いました。その条件下では、短いデベロップメントが果実味や甘さ、酸味の特徴と、長いデベロップメントが焙煎由来の風味、ナッツ様の特徴、苦味と関連する傾向が報告されました。これは時間管理が品質設計において検討に値することを示していますが、すべての豆や機械で短くすれば甘くなる、あるいは長くすれば必ず苦くなるという意味ではありません。研究で用いた原料、焙煎プロファイル、官能評価条件などに依存します。実務に応用するときは結論を固定的な数値のルールにするのではなく、自分の安全な運転範囲で比較計画を立てるための仮説として使いましょう。"
        },
        {
          "title": "DTR何%が正解かという問いへの答え",
          "body": "浅煎りだから必ず何%、深煎りだから必ず何%という普遍的な正解はありません。豆の品種や精製、密度、水分、焙煎機の熱移動、投入量、狙う味、使用する抽出方法などの違いがあるからです。目標比率を決める場合も、既に美味しくできた自分のプロファイルを基準として考えるのが合理的です。例えば時間だけを延ばした結果、望んでいた果実味が弱くなるのであれば、それを改善とはみなしません。また、DTRに合わせるために明らかに危険な運転状況を無視したり、メーカー指定の限界を超えたりしないでください。適切な焙煎の判断は機器の安全性、状態の観察、焙煎後の品質を併せて行います。"
        },
        {
          "title": "比較実験とカッピングの手順",
          "body": "同じロットの生豆で、機械の取扱説明と既存の安全な手順を守った再現テストを行います。初回のプロファイルを対照とし、次回に検討したい変更点を一つ決めます。実際には焙煎中の条件が相互に影響するため、変えた設定だけでなく結果の色、時間、温度推移を記録します。焙煎後は同様の保管と休ませる時間を設け、同じ抽出条件でカッピングを行います。試料名を隠すことができれば、数字の先入観を抑えた比較ができます。香り、風味、酸味、甘さ、口当たり、後味などを評価し、差が再現するかを確認しましょう。一次ハゼが曖昧だった場合はその不確実性も踏まえ、微小なDTR差から過度な結論を出さないことが大切です。"
        },
        {
          "title": "焙煎タイマーで自分の基準を作る",
          "body": "STORK COFFEEの焙煎タイマーでは、投入から黄変、一次ハゼ、排出という節目を記録し、時間の比較に活用できます。記録上の時刻に加え、生豆名、投入重量、機種、焙煎度の測定方法、排出重量、休ませた期間とカッピング結果を残しておくと次の判断に役立ちます。計測は焙煎作業を安全に行える状態で実施し、機械の監視や適切な操作を優先します。後からCup Journalを使ってカッピングを記録し、タイマーの数字と感覚評価を紐づけましょう。DTRを単なる成績表ではなく、狙った品質を再現するための補助指標として扱うと、機械や豆が変わったときにも知見を移しやすくなります。数字の記録と実際の品質確認は、必ず一組として続けてください。"
        }
      ],
      "exercise": "安全な既存の手順の範囲で節目を記録し、同一条件のカッピングで比較しましょう。"
    },
    "en": {
      "title": "Coffee roasting DTR: calculation, interpretation and practical logging",
      "description": "Calculate development time ratio after first crack and learn how to connect it with roast colour, temperature records and cupping.",
      "sections": [
        {
          "title": "What DTR measures",
          "body": "Development time ratio (DTR) expresses the time between the start of first crack and drop as a percentage of the total roast time from charge to drop. It is a useful shared language for comparing profiles. It does not directly measure the internal temperature of a bean, heat transfer into its centre or the progress of chemical reactions. An identical ratio does not guarantee an identical roast degree. Start with a clear definition of your timing convention and a question about the outcome you want to compare, rather than assuming there is a universal target."
        },
        {
          "title": "Calculate the ratio in seconds",
          "body": "DTR (%) = (drop time − first-crack start time) ÷ total roast time × 100. Suppose the roast starts at 0:00, first crack begins at 8:10 and drop occurs at 9:30. The total duration is 570 seconds, first crack occurs at 490 seconds and development lasts 80 seconds. The ratio is 80 ÷ 570 × 100, or approximately 14.0%. Convert minutes and seconds to seconds before calculating; 9:30 is not 9.30 decimal minutes. These timings are illustrative arithmetic, not a recommendation for a particular coffee or machine."
        },
        {
          "title": "Why identical ratios can hide important differences",
          "body": "An eight-minute roast with 72 seconds of development and a twelve-minute roast with 108 seconds of development both have a DTR of 15%. The absolute development time differs, as does the time before first crack. The beans may experience different temperatures, rates of heat transfer and chemical changes. Conversely, 90 seconds of development represents approximately 16.7% in a nine-minute roast and 12.5% in a twelve-minute roast. Record both durations and the ratio so that you can distinguish a change after first crack from a change in the preceding phase."
        },
        {
          "title": "Define yellowing and first crack consistently",
          "body": "During roasting, beans undergo changes in appearance, aroma and sound. Operators often use a visible yellowing event as an operational marker for the end of drying; moisture migration does not completely stop at that timestamp. The boundaries of browning reactions also do not map precisely onto a visual event. Treat logged phases as practical observation conventions. Decide how you will identify the beginning of first crack, including whether you mark a single isolated sound or an established series of cracks. Apply the convention consistently and annotate uncertainty rather than inventing precision when a batch is difficult to hear."
        },
        {
          "title": "Separate roast degree from the time ratio",
          "body": "Roast colour, ground colour, mass loss and sensory results can provide useful context about roast degree. Identical DTRs can accompany different drop temperatures or temperature histories. If using a colour instrument, follow its sample preparation and measurement instructions and compare results from consistent conditions. Mass loss is the difference between green and roasted mass divided by green mass and multiplied by 100; 106 g reduced to 92 g gives about 13.2%. Water and volatile compounds contribute to that change, so mass loss is not a complete description of roast development. Record the lot and batch size alongside it."
        },
        {
          "title": "Read temperature and rate of rise in context",
          "body": "Rate of rise (RoR) generally expresses temperature change per unit time, unlike DTR, which is a time fraction. Probe placement, response time, machine design and display smoothing affect the recorded curve. A temperature from one machine does not necessarily represent the same bean heat history as the same reading on another. Keep temperature curves, phase markers, batch mass and drop readings alongside the ratio. A visually neat curve alone is not evidence of superior coffee. Follow your equipment's operating instructions and approved safe operating procedure when making any adjustment."
        },
        {
          "title": "What research says about development time and flavour",
          "body": "A 2020 study by Alstrup and colleagues assessed coffees roasted with varying development times using sensory and chemical measurements. Under the studied conditions, shorter development was associated with more fruity, sweet and acidic characteristics, while longer development shifted the sensory balance toward roasted, nutty and bitter characteristics. This supports studying development time as one quality-control variable, not a universal rule that short development always tastes sweet or long development always tastes bitter. Coffee, equipment and the actual profiles all matter. Use research findings to form a question for your own controlled comparison."
        },
        {
          "title": "Is there a correct DTR percentage?",
          "body": "There is no single universal DTR for light, medium or dark roasts. Different raw materials, processes, moisture levels, batch sizes, heating systems and intended flavours can call for different approaches. A previously successful profile is a sensible reference for your own comparisons. If a change diminishes the characteristics you intended to achieve, a more attractive ratio is not necessarily an improvement. Never run equipment outside its safe limits or ignore an unsafe condition to reach a target time. The integrity of the roast and the safety of the operation take priority."
        },
        {
          "title": "Compare roast records with cupping",
          "body": "Use the same green lot where possible and follow established safe roasting procedures. Identify one planned change and log the resulting timings, temperature behaviour and colour. Allow samples to rest for comparable periods under similar storage conditions. Evaluate them with a consistent cupping method; blind labels can reduce expectations based on the numbers. Record aroma, flavour, acidity, sweetness, texture and finish. Repeat comparisons to distinguish a reproducible sensory difference from a one-off outcome. Note uncertainty in the first-crack timestamp and avoid drawing strong conclusions from a very small difference in DTR."
        },
        {
          "title": "Use the roast timer as a quality-control aid",
          "body": "The STORK COFFEE Roast Timer helps log charge, yellowing, first crack and drop. Combine these markers with green coffee identity, batch weight, machine, roast colour measurement, roasted weight, resting time and sensory notes. Prioritize the operation and monitoring of the roasting machine; logging should not distract from safe work. Use the Cup Journal after roasting to record how the cups actually taste. The goal is to develop a repeatable reference profile and a record of why you prefer it. A ratio supports that process but does not replace professional judgment or sensory assessment."
        }
      ],
      "exercise": "Log phase markers within your established safe procedure and compare the coffees with consistent cupping."
    },
    "tools": [
      {
        "href": "/roast-timer",
        "ja": "無料の焙煎タイマー",
        "en": "Free Roast Timer"
      },
      {
        "href": "/cup-journal",
        "ja": "カッピング記録",
        "en": "Cup Journal"
      }
    ],
    "sources": [
      {
        "url": "https://doi.org/10.3390/beverages6040070",
        "ja": "Alstrupら（2020）：デベロップメント時間と官能特性・化学組成の研究",
        "en": "Alstrup et al. (2020): development time, sensory profile and chemical composition"
      },
      {
        "url": "https://www.lecole.jp/topics/blog/detail/3830.php",
        "ja": "レコールバンタン：DTRと焙煎記録",
        "en": "L’École Vantan: DTR and roasting records (Japanese)"
      }
    ]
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
