// --------------------
// state
// --------------------
const state = {
    page: "cover",
    menuOpen: false,
    input: {
        who: "",
        when: "",
        where: "",
        what: "",
        particle: "で",
        level: 1
    },
    diary: JSON.parse(localStorage.getItem("diary") || "[]"),
    favorites: JSON.parse(localStorage.getItem("favorites") || "[]"),
    batch: []
};

// --------------------
// vocabulary (The Infinite Shift Edition)
// --------------------
const WHEN_LIST = {
    // 【L3選択時に使用：極めてシンプル・事実強調】
    // 行動（WHAT）が強烈なので、導入は短く「気づいたらこうなっていた」感を出す
    level1: [
        "案の定", "よく見ると", "ふと気がつくと", "というか、むしろ", "あろうことか",
        "あきらめた瞬間に", "案外すんなりと", "今さらながら", "念のため確認すると", "何を思ったか",
        "どういうわけか", "なぜか知らないけれど", "自分でも驚くことに", "もはや説明不要なレベルで", "一分一秒を惜しんで",
        "そういえば", "一か八か", "どさくさに紛れて", "コンビニの袋をガサつかせながら", "スマホを置いた瞬間に"
    ],

    // 【L2選択時に使用：中庸・状況補足】
    // 日常の延長線上にありつつ、少しだけ物語性を添える
    level2: [
        "運命のいたずらか", "あいにくのタイミングで", "まるで映画のように", "ここだけの話", "まさかの展開で",
        "お昼休みのチャイムと共に", "帰り道の夕暮れの中で", "コーヒーを淹れた瞬間", "靴紐を結び直した時に", "あくびが止まらない時に",
        "誰かの視線を感じた瞬間に", "不思議なことに", "まるで他人事のように", "無重力になったような気分で", "地球の裏側を思い浮かべながら",
        "窓を全開にした時に", "お湯が沸騰した瞬間に", "カレンダーをめくった瞬間に", "パンが焼けた良い匂いの中で", "深夜の静まり返った部屋で",
        "深い溜息をついたあとに", "背伸びをして空を見た時に", "鍵を閉めて歩き出した時に", "ページをめくる指が止まった時に", "夕刊がポストに落ちた音で"
    ],

    // 【L1選択時に使用：癖強・過剰演出】
    // 行動（WHAT）が地味なため、導入を大げさにして「そんな大事（おおごと）か？」というギャップを作る
    level3: [
        "全米が泣いたその瞬間に", "神様がくしゃみをした拍子に", "一世一代の覚悟で", "ひっそりと、かつ大胆に", "歴史が動く予感がして",
        "何をトチ狂ったか", "満を持して", "テストの静寂を切り裂いて", "シャワーの湯気の中で", "掃除機をかけている最中に",
        "信号が赤に変わった瞬間に", "世界が止まったような気がして", "あわよくばの精神で", "懐かしい曲が流れてきた時に", "前ぶれもなく唐突に",
        "テレビを消した静寂の中で", "雨がポツポツ降り出した頃", "目覚ましが鳴る1分前に", "爪を切った直後に", "お辞儀をした拍子に",
        "ポケットの小銭を数えた時に", "階段を一段飛ばした時に", "鏡の自分と目が合った時に", "あたたかいココアを飲んだあとに", "誰かの話し声が遠くで聞こえる中",
        "ふと名前を忘れかけた瞬間に", "水滴がコップを伝う間に", "くしゃみを我慢した瞬間に", "時計の針が重なった時に", "新しい靴を下ろした朝に"
    ]
};

const WHO_LIST = {
    level1: [
        "柴犬", "工事のおじさん", "店員さん", "小学生", "運転手さん", "お母さん", "お兄さん", "本を読む人", "野良猫", "郵便屋さん",
        "高校生", "おばさん", "配達員", "ジョギングの人", "おじいさん", "先生", "ハト", "赤ちゃん", "サラリーマン", "お姉さん",
        "カラス", "警備員さん", "スズメ", "看板娘", "掃除のおばさん", "散歩中の人", "大学生", "八百屋さん", "警察官", "コックさん",
        "お医者さん", "看護師さん", "美容師さん", "カメラマン", "釣り人", "農家の人", "駅員さん", "車掌さん", "チアリーダー", "力士",
        "飼い猫", "カメ", "金魚", "ハムスター", "カルガモ", "散歩中の犬", "道を聞く人", "買い物中の人", "ランナー", "ガードマン",
        "ペンキ屋さん", "花屋さん", "魚屋さん", "クリーニング屋さん", "図書館員", "飼育員さん", "ギタリスト", "ピアニスト", "ダンサー", "マジシャン",
        "住職さん", "巫女さん", "大工さん", "ボクサー", "水泳選手", "サッカー選手", "野球選手", "テニスプレイヤー", "バレリーナ", "サーファー",
        "観光客", "ガイドさん", "通訳さん", "記者さん", "アナウンサー", "気象予報士", "消防士", "救急隊員", "漫画家", "指揮者",
        "犬を連れた人", "スマホを見る人", "お弁当を食べる人", "バスを待つ人", "笑っている子供", "眠そうな会社員", "早歩きの人", "仲良しの親子", "作業服の人", "スーツの女性",
        "自転車の学生", "三輪車の子供", "ベビーカーを押す人", "買い物袋を持つ人", "傘をさした人", "帽子をかぶった人", "眼鏡をかけた人", "リュックの若者", "エプロンの主婦", "ベンチの老人"
    ],
    level2: [
        "オーケストラの指揮者", "プロレスラー", "宇宙飛行士", "パティシエ", "考古学者", "探偵", "フラメンコダンサー", "歌舞伎役者", "砂漠のラクダ", "アフリカの象",
        "南極のペンギン", "オーストラリアのカンガルー", "百獣の王ライオン", "竹藪のパンダ", "森のフクロウ", "池のカメ", "水族館のイルカ", "牧場の羊", "北極のシロクマ", "密林 of トラ",
        "ピエロ", "騎士（ナイト）", "海賊", "カウボーイ", "忍者", "侍", "貴族", "王様", "お姫様", "探検家",
        "潜水士", "スタントマン", "レーサー", "ボディビルダー", "彫刻家", "オペラ歌手", "落語家", "歌姫", "モデル", "マジシャン",
        "闘牛士", "フラダンス講師", "サンバダンサー", "ヨガの先生", "空手の達人", "柔道家", "フェンシング選手", "体操選手", "スケート選手", "スノーボーダー",
        "キリン", "シマウマ", "カバ", "サイ", "チーター", "ゴリラ", "チンパンジー", "フラミンゴ", "クジャク", "ワシ",
        "ワニ", "ヘビ", "イグアナ", "カンガルー", "コアラ", "ウォンバット", "アルパカ", "ラッコ", "アザラシ", "セイウチ",
        "トナカイ", "リス", "キツネ", "タヌキ", "イノシシ", "シカ", "クマ", "サル", "ツル", "白鳥",
        "バイオリニスト", "サックス奏者", "ドラマー", "DJ", "映画監督", "ミステリー作家", "プロ棋士", "囲碁の先生", "書道家", "茶道の家元",
        "SP", "特殊部隊", "パイロット", "CA", "航海士", "潜水艦の船長", "外交官", "占い師", "冒険家", "大富豪"
    ],
    level3: [
        // 重複を除去し、誰もが知る「二度見するキャラ」を補充
        "お殿様", "サンタクロース", "唐草模様の袋をもつ泥棒", "原始人", "魔法使い", 
        "ミイラ男", "宇宙人", "忍者の親分", "執事", "メイドさん", 
        "ボディーガード", "スパイ", "サーカスの団長", "ピカピカのロボット", "全身タイツの人", 
        "透明人間", "お面をつけた謎の人", "アフロヘアーの人", "殿様カツラの人", "鼻メガネの人", 
        "サンバの踊り子", "応援団長", "審判（レフェリー）", "ハシビロコウ", "カピバラ", 
        "レッサーパンダ", "ウーパールーパー", "タツノオトシゴ", "アリクイ", "ナマケモノ", 
        "スカンク", "ハリネズミ", "モモンガ", "巨大なクジラ", "巨大なタコ", 
        "巨大なイカ", "恐竜", "マンモス", "首長竜", "二足歩行のサメ",
        "歩く食パン", "しゃべる自販機", "笑う電話機", "踊るほうき", "騒ぐ目覚まし時計", 
        "泣く蛇口", "でか消しゴム", "四足歩行テレビ", "意思を持った電柱", "空飛ぶお布団", 
        "三味線を弾く猫", "一輪車のイノシシ", "お盆を持ちのペンギン", "忍者リスペクトの猿", "二足歩行の魚", 
        "歌う信号機", "空飛ぶランドセル", "光る大根", "巨大寿司", "自走するスケボー",
        // さらに追加（知名度重視）
        "泥だらけの博士", "包帯男", "動く石像", "タキシードの犬", "サングラスの鳩",
        "着ぐるみのクマ", "火を吹く人", "一輪車の人", "空飛ぶじゅうたん", "馬に乗った武士",
        "巨大な招き猫", "光るクラゲ", "カメレオン", "エリマキトカゲ", "潜水服の人",
        "金ピカのダンサー", "頭に矢が刺さった人", "バナナを置くサル", "タップダンスのカニ", "空飛ぶパンケーキ",
        "二足歩行のワニ", "しゃべるゴミ箱", "跳ねるフライパン", "光るキノコ", "笑うカボチャ",
        "ドラキュラ", "ガイコツ", "アヒル隊長", "ラッパ吹きの天使", "ドリラーモグラ",
        "自撮りするマネキン", "マラカスのサボテン", "ろくろ首", "一寸法師", "桃から出た人",
        "光るタケノコ", "巨大カブトムシ", "お辞儀するポスト", "指揮するカマキリ", "笛吹きコブラ"
    ]
};

const WHERE_LIST = {
    // 【レベル1：日常・あるある】現実味があり、情景が浮かびやすい場所
    level1: [
        "砂場で", "レジ前で", "道端で", "階段で", "空き地で",
        "屋上で", "改札に", "路地裏で", "芝生で", "玄関で",
        "廊下で", "窓際で", "布団で", "ベンチに", "車内で",
        "店先で", "物陰で", "坂道で", "角っこに", "バス停で",
        "駐輪場で", "掲示板前で", "踏切前で", "歩道橋で", "ポスト前に",
        "靴箱の前で", "ソファーの隅に", "門の前で", "人混みで", "鏡の前で",
        "隅っこに", "真ん中で", "目の前に", "足元に", "隙間で"
    ],
    // 【レベル2：ドラマチック・特殊】少し特別な状況や、動きのある場所
    level2: [
        "お子様ランチを前に", "試食コーナー付近で", "ガチャガチャの前で", "ソフトクリーム横に", "パン屋の隣で",
        "100円ショップに", "コインランドリーで", "クレーンゲーム前で", "着ぐるみ隣に", "回転寿司で",
        "土俵の真ん中で", "表彰台に", "マウンドで", "舞台袖で", "朝礼台で",
        "保健室で", "給食中に", "跳び箱の上に", "非常階段で", "ホワイトボード前で",
        "真っ暗な中で", "行列の中で", "霧の中で", "夕焼けの下で", "ひまわり畑で",
        "水たまりで", "映画館で", "サウナの中で", "焚き火の前で", "宝石店で",
        "工事現場で", "電話ボックスに", "鳥居の下で", "最前列で", "境界線上に"
    ],
    // 【レベル3：シュール・極限】ありえない場所や、次元が歪んでいる場所
    level3: [
        "お風呂で", "ヘリポートに", "密室で", "洗濯物横に", "押入れで",
        "隠れ家に", "玉座に", "スポットライト下に", "秘密基地で", "露天風呂で",
        "滝の下で", "絶叫マシンで", "花火の下で", "頭上に", "裏側で",
        "ど真ん中で", "どん詰まりに", "すぐそこに", "あっち側で", "テッペンで",
        "一番後ろで", "箱の中に", "ポッケの中に", "ページの間で", "フチの上に",
        "真っ白な部屋に", "無重力空間に", "夢の中で", "異次元の入り口で", "巨大な掌の上に"
    ]
};

const WHAT_LIST = {
    level1: [
    "お釣りを忘れた", "足音にビクッとした", "タグが出たままだった", "電池を逆に入れた", "自分の傘がない",
    "ボタンを押し間違えた", "お菓子をぶちまけた", "キャップを閉め忘れた", "名前に「さん」をつけた", "「あ、どすも」と言った",
    "醤油とソースを間違えた", "お辞儀が深すぎた", "着地に失敗した", "通知が空耳だった", "カバンの中で鍵が迷子",
    "「おやすみ」と言い間違えた", "カップ麺を10分待った", "テープの端が見つからない", "ボケをスルーされた", "影に飛び上がった",
    "ボタンを一つ飛ばした", "スリッパを逆に履いた", "急に姿勢を正した", "鳥のフンが隣に落ちた", "顎がカクッと鳴った",
    "目的の階を押し忘れた", "お箸の割り方に失敗した", "蓋の裏を丁寧に舐めた", "靴ひもが左右で結ばさった", "画面にまつ毛が乗った",
    "鏡に向かってニコッとした", "突然の鼻血が出た", "空のお皿にソースをかけた", "笑い声でむせた", "椅子が思ったより低かった",
    "スマホを持ったまま探した", "返事をしてすぐ忘れた", "帽子を二枚重ねていた", "洗顔料で歯を磨きかけた", "靴の中に10円玉",
    "犬に「すみません」と謝った", "誰もいないのに会釈した", "寝言で目が覚めた", "クリーニングのタグ付き", "手と足が一緒に出た",
    "鏡の自分と目が合った", "充電器が刺さってなかった", "一歩目でつまずいた", "独り言に自分で答えた", "値札がついたままだった",
    "ストローが鼻に刺さった", "名前を漢字で忘れた", "全力で空振りした", "熱いものを食べて踊った", "眼鏡のまま顔を洗った",
    "お辞儀でカツラがズレた", "くしゃみで腰を打った", "リモコンをマイクにした", "ゴミ箱を通り過ぎた", "裾を靴下に入れた",
    "シャッターチャンスを逃した", "赤の他人と服が被った", "看板に「お疲れ様」と言った", "ライトをつけたまま歩いた", "自分の足に躓いた",
    "逆さまに地図を見ていた", "「あ」と言ったきり忘れた", "飛ぼうとして少し跳ねた", "腹筋を信じて負けた", "おならをして周りを見た",
    "ない階段を踏み外した", "こぼしてドヤ顔をした", "ポッケの穴に指が入った", "ガムを飲み込んだ", "全力で二度寝した",
    "自分を抱きしめてみた", "シャワーが熱くて裏返った声", "紙を巻きすぎた", "知らない子に「パパ」と呼ばれた", "急に真顔になった",
    "二の腕を揉んでみた", "画面を拭き続けた", "睡魔に負けた", "蚊を逃して拍手した", "鏡の前でキメ顔をした",
    "指を数え間違えた", "炭酸で鼻がツーンとした", "左右を履き替えてみた", "忘れ物を思い出し叫んだ", "一粒の納豆と格闘した",
    "自分の体温に驚いた", "ハンコを逆さまに押した", "パンを焦がして眺めた", "靴下がすぐ脱げた", "鼓動でリズムを取った",
    "エスカレーターに置いていかれた", "看板を二度見して転んだ", "自分の匂いを嗅いだ", "全力で空気椅子をした", "意味もなく拳を握った"
    ],

    level2: [
    "盛大にずっこけた", "突然ドヤ顔を決めた", "垂直に跳び上がった", "空振りで三回転した", "ズッコケて前転した",
    "猛烈に照れ始めた", "千鳥足で激走した", "膝から崩れ落ちた", "地団駄を踏みまくった","裏返った声で叫んだ", 
    "変なポーズで固まった", "一回転半ひねりで転んだ", "謎のステップを踏んだ", "クシャミで後ろに飛んだ",
    "地響きを立てて転んだ", "変顔で顎が外れた", "腰を抜かして座り込んだ", "着地で股割りになった", "ガッツポーズで首を痛めた",
    "豪快にむせ返った", "サンバを踊り狂った", "足がもつれて回転した", "驚いて荷物を投げた", "ひっくり返ってジタバタした",
    "驚きすぎて硬直した", "転んで「想定内」と呟いた", "笑いすぎて椅子から落ちた", "四股（しこ）を力強く踏んだ", "変なダンスで力尽きた",
    "ペンギン歩きになった", "猛烈に拍手し始めた", "目を見開いて震えた", "急に逆立ちを始めた", "全力で頬を膨らませた",
    "スキップが止まらない", "鳩の動きで歩いた", "猛スピードで後ずさりした", "お腹を抱えて笑い転げた", "必死に指折り数えた",
    "キメ顔で静止した", "生まれたての小鹿になった", "急に高音で歌い出した", "謎の動きで迫り寄った", "空中で足をバタつかせた",
    "宇宙の真理を見た顔をした", "猛烈な勢いで謝った", "喜びを爆発させて転んだ", "一歩ごとにポーズを決めた", "透明な壁にぶつかったフリ",
    "その場で高速スピンした", "ガッツポーズが止まらない", "全力でぶりっ子をした", "急に悟りを開いて浮かれた", "意味不明なジェスチャーをした",
    "盛大に拍手喝采した", "一瞬で寝たふりをした", "急に丁寧な敬語になった", "派手にずっこけて泳いだ", "急に太陽を拝み始めた",
    "全力で自分を応援した", "急に指揮者の真似をした", "リズムに乗って刻み始めた", "全力で目を泳がせた", "一瞬で無表情に戻った",
    "変な呼吸法を始めた", "急に土下座した", "全力で空気を食べた", "急に野生を思い出した", "自信満々に間違えた",
    "指をパチンと鳴らした", "急に機械的な動きになった", "膝を激しく叩いた", "何かに取り憑かれた動き", "全力で空気椅子をした",
    "モデル歩きを披露した", "額に手を当ててよろけた", "その場で足踏みし続けた", "急に走り出して戻ってきた", "肩を抱いて震えた",
    "「はっ！」と閃いた顔をした", "全力で虚空を見つめた", "小刻みに震え出した", "勝利を確信して踊った", "急に内緒話をしてきた",
    "全力で変な顔をした", "一点を見つめて固まった", "スキップでどこかへ行った", "急に優雅な会釈をした", "無駄にキレのある動きをした",
    "両手を広げて風を感じた", "一点倒立を試みた", "全力の猫だましをした", "急に反省し始めた", "鳩を真似て首を振った",
    "忍び足で近づいてきた", "全身全霊で「無」になった", "派手にコケて寝たふりをした", "意味もなく拳を突き上げた", "幸せを噛み締めて目を閉じた"
    ],

    level3: [
    "1ミリだけ浮いた", "虹色に発光した", "語尾がすべて「ピヨ」になった", "3人に分裂した", "内ポケからハトを出した",
    "100羽の鳩に囲まれた", "一歩ごとにバラが咲いた", "喋るたびにシャボン玉が出た", "全身金ピカになった", "小さな羽が生えた",
    "10センチだけ巨大化した", "スローモーションになった", "鼻提灯を膨らませた", "うなずくたびにポヨポヨ鳴った", "涙で虹を架けた",
    "常に雨雲を連れ歩いた", "全身マシュマロになった", "足元をレッドカーペットにした", "ゴムのように伸びた", "王冠を授かった",
    "カチコチの石になった", "足跡から草が生えた", "天使を舞い降ろした", "スズランの音を響かせた", "ひとりだけスポットライトを浴びた",
    "自分の影に座り込まれた", "頭をお花畑にした", "触れたものをすべて浮かせた", "ポップコーンを噴き出した", "額に「合格」と出た",
    "瞬きするたびにキラキラした", "ヒヨコに埋もれた", "全身ツヤツヤになった", "笑うたびにベルが鳴った", "頭をシャンデリアにした",
    "急にセピア色になった", "周囲に音符を飛ばした", "靴の裏から虹を伸ばした", "空からスポンジが落ちてきた", "パンの焼ける匂いを放った",
    "歩くたびにコインの音がした", "頭に花が咲いた", "白い羽を撒き散らした", "拍手喝采を浴びた", "耳がウサギになった",
    "叫ぶたびに花火の音がした", "頭上に虹をかけた", "自分の影に追い越された", "黄色い風船に包まれた", "眉毛を光らせた",
    "足元からお菓子が湧いた", "喋るたびに笛を鳴らした", "頭にソフトクリームを乗せた", "シャボン玉を溢れさせた", "床を水たまりにした",
    "急に背がグンと伸びた", "頭に小鳥を乗せた", "鈴の音を鳴らし続けた", "風船で浮き上がった", "頭に大きなリボンをつけた",
    "甘い香りを漂わせた", "どこからか星を降らせた", "全身透明になった", "周囲を芝生に変えた", "頭をひまわりにした",
    "神々しい後光を放った", "瞬時に「ピンポン」と鳴った", "頭にリンゴを乗せた", "強制帰宅させられた", "紙吹雪を舞わせた",
    "赤ちゃんに戻った", "うっすらピンクになった", "床から噴水を上げた", "一言ごとに驚かれた", "頭をミラーボールにした",
    "自分の影に手を振られた", "金色の蝶を呼び寄せた", "喋るたびに小鳥をさえずらせた", "テカテカの銅像になった", "頭にパトランプを乗せた",
    "空中から「天才」と表示された", "マイナスイオンを放出した", "太鼓の音を鳴り響かせた", "自分の影と喧嘩した", "ハートを飛び交わせた",
    "巨大なテディベアになった", "地面から花火を打ち上げた", "頭にひよこを乗せた", "石鹸の泡に包まれた", "「ジャジャーン」と鳴り響いた",
    "自分の影に会釈された", "子犬に懐かれまくった", "全身銀色になった", "無重力でダンスした", "自分を書き足した",
    "急に二次元になった", "体からアロマが香った", "急に歴史上の人物になった", "ハープの音を奏でた", "一瞬で大仏になった"
    ]
};

const ENDINGS = [
    "少し軽くなったなら、それで十分。","言葉にした時点で、もう半分外に出てる。","今日はここまででいいよ。","また溜まったら、置きに来て。",
    "今日は、空気がちょっとだけ濁ってただけだよ。","たぶん世界が少し寝ぼけてただけだから、あなたのせいじゃないよ。","今日の運勢、三年前に使った消しゴムが決めたらしいから気にしなくてOK。",
    "道があなたに優しくない日って、たまにあるよね。","小さなズレは、明日のおもしろポイントらしいよ。","今日のあなた、ちょっと風に振り回されてただけだと思う。",
    "無理に元気出さなくて大丈夫。靴だって迷う日があるしね。","気配がざわつく日は、早く帰ってお茶して正解だよ。","今日すれ違った人たち、みんなボタンを掛け違えてたらしいよ。",
    "世界がほんの少し揺れてただけ。あなたはいつもどおり。","ドリンクのフタすらうまくいかない日は、何しても可愛いよ。","今日はページのめくり方があなたに厳しかっただけ。",
    "思ったより大変だったね。イスもたぶん応援してたよ。","風の機嫌が悪くて、あなたの髪だけ狙われてたらしい。","今日の疲れは、明日のあなたに返してあげるって世界が言ってた。",
    "あなたの今日の不調、たぶん天気が勝手に決めたんだと思う。","うまくいかない日は、ドアもだいたい固いんだよね。","少しズレてたのは世界のほう。あなたはよくやったよ。",
    "今日のあなた、静かにがんばってて好きだよ。","ちょっとだけ、気持ちが追いつかない時間だったね。","無理しないでいいよ。ペンですら休みたがってた日だし。",
    "今日のモヤは、世界があなたに“ゆっくりしていいよ”って言ってる合図。","あれこれ考えなくても大丈夫。歩幅が戻れば全部うまくいくよ。",
    "大丈夫、今日のあなた柔らかくてすごく良かったよ。","今日は、空がちょっとだけあなたを見守り損ねてただけ。","変な日だったね。でもそれ、あなたのせいじゃないよ。",
    "疲れたら、景色に頼っていいんだよ。たぶん助けてくれるから。","今日のモヤ、明日の光に変換される予定だよ。","お疲れさま。まあそんな日もあるよね。",
    "それ、たぶん昨日すれ違った黒猫が運気を吸い取ったせいだわ。","今のあなたの不機嫌、たぶん誰かのラッキーと交換されたんだよ。ドンマイ。",
    "あー、それは世界がちょっとアプデ中だったからだよ。","今日のモヤモヤ、昨日の夜に誰かが置いていった忘れ物だよ。","星の並びが少しだけ意地悪だっただけ。次はいい位置にくるよ。",
    "今日の不運は、来週のあなたが笑うための前振りらしいよ。","大丈夫。そのうち風がどっかに運んでくれるから、忘れていいよ。","今日のあなた、十分すぎるくらい頑張った。あとは寝るだけ。",
    "世界があなたに甘えたがってる日なんだよ。","たぶん今のモヤモヤ、昨日座っていた椅子のせいだよ。知らんけど。","あなたのせいじゃない。太陽がちょっと乱れてただけ。",
    "今日は重力の調子が悪かったね。明日は軽くなるよ。","そんな日もある。明日のあなたは今のあなたを笑い飛ばしてるよ。","大丈夫、世界はあなたの味方をするのを一瞬忘れただけ。",
    "よし。今日はもう、自分を甘やかして終わろうね。"

];

const WORD_MASTER = {
    who: WHO_LIST,
    where: WHERE_LIST,
    what: WHAT_LIST
};

// --------------------
// helpers
// --------------------
const rand = arr => arr[Math.floor(Math.random() * arr.length)];

function getRandElement(array) {
    if (!array || array.length === 0) return "";
    return array[Math.floor(Math.random() * array.length)];
}
function generateSentence() {
    const input = state.input;
    const level = parseInt(input.level) || 1;

    let filledKeys = [];
    if (input.who) filledKeys.push('who');
    if (input.where) filledKeys.push('where');
    if (input.what) filledKeys.push('what');

    const inputCount = filledKeys.length;

    let replaceCount = 0;
    if (inputCount === 2) {
        replaceCount = (level === 1) ? 0 : 1;
    } else if (inputCount === 3) {
        if (level === 1) replaceCount = 1;
        else if (level === 2) replaceCount = 2;
        else if (level === 3) replaceCount = 2; 
    }

    const priorityOrder = ['what', 'who', 'where'];
    const targetsToReplace = priorityOrder
        .filter(key => filledKeys.includes(key))
        .slice(0, replaceCount);

    const whenLevel = 4 - level; 
    const finalWhen = getRandElement(WHEN_LIST[`level${whenLevel}`]);

    const parts = {
        who: { val: input.who, isReplaced: false },
        where: { val: input.where, isReplaced: false, particle: input.particle || "で" },
        what: { val: input.what, isReplaced: false }
    };

    ['who', 'where', 'what'].forEach(key => {
        const isInput = filledKeys.includes(key);
        const isTarget = targetsToReplace.includes(key);

        if (isTarget || !isInput) {
            const word = getLevelAppropriateWord(key, level);
            if (key === 'where') {
                parts[key].val = word.slice(0, -1);
                parts[key].particle = word.slice(-1);
            } else {
                parts[key].val = word;
            }
            if (isTarget) parts[key].isReplaced = true;
        }
    });

    const fusenData = {
        1: { color: "#FFF9C4", class: "lv1" },
        2: { color: "#E1F5FE", class: "lv2" },
        3: { color: "#FCE4EC", class: "lv3" }
    };
    const currentFusen = fusenData[level];

    const marker = (p) => p.isReplaced ? `<span class="marker">${p.val}</span>` : p.val;
    const whereFinal = `${marker({val: parts.where.val, isReplaced: parts.where.isReplaced})}${parts.where.particle}`;
    const finalSentence = `${finalWhen}、${marker(parts.who)}が${whereFinal}${marker(parts.what)}。`;

    return {
        text: finalSentence,
        color: currentFusen.color,
        levelClass: currentFusen.class
    };
}

function getLevelAppropriateWord(type, level) {
    const list = WORD_MASTER[type];
    let pool = [];
    if (level >= 1) pool = [...list.level1];
    if (level >= 2) pool = [...pool, ...list.level2, ...list.level2];
    if (level >= 3) pool = [...pool, ...list.level3, ...list.level3, ...list.level3];
    return getRandElement(pool);
}

function saveDiary(text, levelClass) {
    if (!state.diary) state.diary = [];
    
    let parts = [];
    // trim()で空白を除去し、文字数が1文字以上ある時だけ助詞を足す
    if (state.input.who && state.input.who.trim().length > 0) {
        parts.push(state.input.who.trim() + "が");
    }
    if (state.input.where && state.input.where.trim().length > 0) {
        parts.push(state.input.where.trim() + (state.input.particle || "で"));
    }
    if (state.input.what && state.input.what.trim().length > 0) {
        parts.push(state.input.what.trim());
    }
    
    if (parts.length === 0) return;
    const originalFull = parts.join("");

    state.diary.unshift({ 
        text: text, 
        original: originalFull,
        levelClass: levelClass,
        time: new Date().toLocaleDateString() 
    });
    localStorage.setItem("diary", JSON.stringify(state.diary));
}

// --------------------
// Core Logic: The Matrix Switcher (修正版)
// --------------------

function generateSentence() {
    const input = state.input;
    const level = parseInt(input.level) || 1;

    let filledKeys = [];
    if (input.who) filledKeys.push('who');
    if (input.where) filledKeys.push('where');
    if (input.what) filledKeys.push('what');

    const inputCount = filledKeys.length;

    let replaceCount = 0;
    if (inputCount === 2) {
        replaceCount = (level === 1) ? 0 : 1;
    } else if (inputCount === 3) {
        if (level === 1) replaceCount = 1;
        else if (level === 2) replaceCount = 2;
        else if (level === 3) replaceCount = 2; 
    }

    const priorityOrder = ['what', 'who', 'where'];
    const targetsToReplace = priorityOrder
        .filter(key => filledKeys.includes(key))
        .slice(0, replaceCount);

    const whenLevel = 4 - level; 
    const finalWhen = getRandElement(WHEN_LIST[`level${whenLevel}`]);

    const parts = {
        who: { val: input.who, isReplaced: false },
        where: { val: input.where, isReplaced: false, particle: input.particle || "で" },
        what: { val: input.what, isReplaced: false }
    };

    ['who', 'where', 'what'].forEach(key => {
        const isInput = filledKeys.includes(key);
        const isTarget = targetsToReplace.includes(key);

        if (isTarget || !isInput) {
            const word = getLevelAppropriateWord(key, level);
            if (key === 'where') {
                parts[key].val = word.slice(0, -1);
                parts[key].particle = word.slice(-1);
            } else {
                parts[key].val = word;
            }
            if (isTarget) parts[key].isReplaced = true;
        }
    });

    const fusenData = {
        1: { color: "#FFF9C4", class: "lv1" },
        2: { color: "#E1F5FE", class: "lv2" },
        3: { color: "#FCE4EC", class: "lv3" }
    };
    const currentFusen = fusenData[level];

    const marker = (p) => p.isReplaced ? `<span class="marker">${p.val}</span>` : p.val;
    const whereFinal = `${marker({val: parts.where.val, isReplaced: parts.where.isReplaced})}${parts.where.particle}`;
    const finalSentence = `${finalWhen}、${marker(parts.who)}が${whereFinal}${marker(parts.what)}。`;

    return {
        text: finalSentence,
        color: currentFusen.color,
        levelClass: currentFusen.class
    };
}

// --------------------
// render (アニメーションとラインを復元)
// --------------------
function render() {
    const app = document.getElementById("app");

    // カバーページ（変更なし）
    if (state.page === "cover") {
        app.innerHTML = `
        <div class="cover">
            <img src="assets/logo.png" alt="モヤほどきロゴ" class="cover-logo">
            <button id="startBtn">start</button>
            <div class="char-container-bottom">
                <div id="coverSpeech" class="speech-bubble-ref"></div>
                <div class="char-visual-large"><img src="assets/moyataro3.svg" class="floating"></div>
            </div>
        </div>
        `;
        document.getElementById("startBtn").addEventListener("click", () => go("input"));
        setTimeout(() => {
            const cs = document.getElementById("coverSpeech");
            if(cs) { cs.textContent = "モヤモヤしたこと、ここでばからしくしてこ"; cs.classList.add("show"); }
        }, 500);
        return; 
    }

    // 共通ヘッダー
    app.innerHTML = `
    <header class="folder-header">
        <img src="assets/logo.png" class="mini-logo-top">
        <nav class="notebook-nav">
            <div class="stamp-btn ${state.page === 'input' ? 'active' : ''}" onclick="go('input')">
                <span class="stamp-emoji">🖋️</span><span class="stamp-label">ほどく</span>
            </div>
            <div class="stamp-btn ${state.page === 'diary' ? 'active' : ''}" onclick="go('diary')">
                <span class="stamp-emoji">📖</span><span class="stamp-label">日記</span>
            </div>
            <div class="stamp-btn ${state.page === 'about' ? 'active' : ''}" onclick="go('about')">
                <span class="stamp-emoji">💡</span><span class="stamp-label">紹介</span>
            </div>
        </nav>
    </header>
    <div id="page-container" class="notebook-content"></div>
    `;

    const container = document.getElementById("page-container");

    // Input Page (スライダーのアニメーションラインを復元)
    if (state.page === "input") {
        container.innerHTML = `
        <div class="char-container">
            <div id="speech" class="speech-bubble"></div>
            <div class="char-visual"><img src="assets/moyataro.svg" class="floating"></div>
        </div>
        <div class="thought-bubble-wrapper">
            <img src="assets/fuki_back.svg" class="bubble-bg">
            <div class="form-content">
                <div class="input-row inline-row">
                    <img src="assets/who_icon.svg" class="input-icon-img">
                    <input placeholder="なに？" value="${state.input.who}" oninput="state.input.who=this.value">
                    <span class="moya-particle">が</span>
                </div>
                <div class="input-row inline-row">
                    <img src="assets/where_icon.svg" class="input-icon-img">
                    <input placeholder="どこ" value="${state.input.where}" oninput="state.input.where=this.value">
                    <select class="particle-select" onchange="state.input.particle=this.value">
                        <option value="で" ${state.input.particle === 'で' ? 'selected' : ''}>で</option>
                        <option value="に" ${state.input.particle === 'に' ? 'selected' : ''}>に</option>
                    </select>
                </div>
                <div class="input-row">
                    <img src="assets/what_icon.svg" class="input-icon-img">
                    <input placeholder="どうした" value="${state.input.what}" oninput="state.input.what=this.value">
                </div>
                <div class="moya-suffix">からモヤっとした！</div>
            </div>
        </div>
        <div class="controls-area">
            <div class="small-note">ほどきレベル</div>
            <div class="range-wrapper">
                <output id="level-bubble" class="range-bubble">ちょっと</output> 
                <input type="range" min="1" max="3" step="1" value="${state.input.level}" oninput="updateSlider(this)">
            </div>
            <div class="level-labels"><span>ちょっと</span><span>なかなか</span><span>めっちゃ</span></div>
            <button onclick="transform()">ほどく</button>
        </div>
        `;
        
        // スライダーのラインとバブルの動的更新を復元
        window.updateSlider = function(el) {
            state.input.level = el.value;
            const bubble = document.getElementById('level-bubble');
            const labels = ["", "ちょっと", "なかなか", "めっちゃ"];
            const percent = ((el.value - 1) / 2) * 100;
            
            // 背景のライン（プログレス）を更新
            el.style.backgroundSize = percent + '% 100%';
            
            if (bubble) {
                bubble.innerHTML = labels[el.value];
                bubble.style.left = `calc(${percent}% + (${10 - percent * 0.2}px))`;
            }
        };
        updateSlider(container.querySelector('input[type="range"]'));
        initSpeech();

    } 
    // Result Page
    else if (state.page === "result") {
        // state.batch[0] オブジェクトからテキストとクラスを取得
        const resultData = state.batch[0];
        const plainText = resultData.text.replace(/<[^>]*>/g, '');
        const isFav = state.favorites.includes(plainText);

        // 結果画面のHTML構築
        container.innerHTML = `
            <div id="loading" class="loading-area">
                <div class="small-note">モヤをほどいています…</div>
            </div>
            
            <div id="resultContent" class="result-container" style="display:none;">
                <div class="char-container result-char">
                    <div id="resultSpeech" class="speech-bubble"></div>
                    <div class="char-visual">
                        <img src="assets/moyataro2.svg" alt="character" class="floating">
                    </div>
                </div>

                <div class="thought-bubble-result ${resultData.levelClass} show-trigger" style="position: relative;">
                    <div class="bubble-content-center">${resultData.text}</div>
                    
                    <button class="fav-btn-stamp" onclick='toggleFav("${plainText}")'>
                        ${isFav ? "★" : "☆"}
                    </button>
                </div>

                <div class="result-actions">
                    <div class="button-group">
                        <button class="secondary-btn" onclick="go('input')">まだほどけない</button>
                        <button class="primary-btn" onclick="go('letter')">ほどけた</button>
                    </div>
                </div>
            </div>
        `;

        // 演出の実行
        setTimeout(() => {
            const loadingElement = document.getElementById("loading");
            const resultContent = document.getElementById("resultContent");
            
            if (loadingElement) loadingElement.style.display = "none";
            if (resultContent) {
                resultContent.style.display = "block";
                
                // キャラクターのセリフを表示
                const rs = document.getElementById("resultSpeech");
                if(rs) {
                    rs.textContent = "モヤモヤをほどいて編み直してみたよ！どう？";
                    setTimeout(() => rs.classList.add("show"), 100);
                }

                // 付箋をふわっと表示（.show クラスを付与）
                const bubble = document.querySelector(".show-trigger");
                if (bubble) {
                    setTimeout(() => {
                        bubble.classList.add("show");
                        bubble.classList.remove("show-trigger");
                    }, 300);
                }
            }
        }, 1200);

    } else if (state.page === "diary") {
    if (state.showOnlyFav === undefined) state.showOnlyFav = false;

    const displayList = state.showOnlyFav 
        ? state.diary.filter(d => state.favorites.includes(d.text.replace(/<[^>]*>/g, '')))
        : state.diary;

    container.className = "notebook-content diary-page";

    // 日付(time)と原文(original)が全く同じものを一つのグループにまとめます
    const groups = [];
    displayList.forEach(item => {
        const lastGroup = groups[groups.length - 1];
        if (lastGroup && lastGroup.time === item.time && lastGroup.original === item.original) {
            lastGroup.items.push(item);
        } else {
            groups.push({
                time: item.time,
                original: item.original,
                items: [item]
            });
        }
    });

    container.innerHTML = `
        <div class="diary-header">
            <h2 class="diary-title-text">ほどきログ</h2>
            <button class="filter-toggle ${state.showOnlyFav ? 'active' : ''}" id="favFilterBtn">
                ★のみ
            </button>
        </div>

        <div class="diary-list">
            ${groups.length === 0 ? '<div class="empty-msg">まだログがありません</div>' : ''}
            ${groups.map(group => `
                <div class="diary-entry-group">
                    <div class="diary-date-label">${group.time}</div>
                    <div class="original-text-strike">${group.original || ""}</div>
                    
                    <div class="diary-cards-container">
                        ${group.items.map(d => {
                            const plainText = d.text.replace(/<[^>]*>/g, '');
                            const isFav = state.favorites.includes(plainText);
                            return `
                            <div class="diary-item-wrapper">
                                <div class="thought-bubble-result ${d.levelClass || 'lv1'} diary-card no-tape">
                                    <div class="bubble-content-center">${d.text}</div>
                                    <button class="fav-btn-side-small" onclick='toggleFavInDiary("${plainText}")'>
                                        ${isFav ? "★" : "☆"}
                                    </button>
                                </div>
                            </div>
                            `;
                        }).join("")}
                    </div>
                </div>
            `).join("")}
        </div>
        <button class="back-home-btn" onclick="go('input')">戻る</button>
    `;

    document.getElementById("favFilterBtn").onclick = () => {
        state.showOnlyFav = !state.showOnlyFav;
        render();
    };

    } else if (state.page === "about") {
        container.innerHTML = `
            <h1>モヤほどきについて</h1>
            <div class="info-box">ここはあなたのモヤモヤを世界のどこかに混ぜてしまう場所です。</div>
            <button onclick="go('input')">戻る</button>
        `;
    } else if (state.page === "letter") {
        container.innerHTML = `
            <h1>ほどけた</h1>
            <div class="info-box">${getRandElement(ENDINGS)}</div>
            <button onclick="go('input')">ホーム</button>
        `;
    }
}

// 日記内でのファボ切り替え（再描画を含む）
function toggleFavInDiary(text) {
    toggleFav(text); // 既存のロジック
    render();        // 日記画面を更新
}
// --------------------
// UI Logic (復元・修正版)
// --------------------
function transform() {
    // セッション内での重複回避用リセット（もし使っていれば）
    if (typeof usedInSession !== 'undefined') {
        usedInSession = { when: [], where: [], who: [], what: [] };
    }
    
    // 生成して保存
    const resultObj = generateSentence(); 
    state.batch = [resultObj]; 
    saveDiary(resultObj.text, resultObj.levelClass);
    go("result");
}

// --------------------
// speech
// --------------------
function initSpeech() {
  const speech = document.getElementById("speech");
  if (!speech) return;

  const guideMessages = [
    "あ、いらっしゃい",
    "何にモヤモヤしたか書いていってよ",
    "👤なに 📍どこ 💥なにあったか、って感じでね",
    "全部埋めなくても大丈夫。適当でいいよ",
    "原型を忘れたいなら、ほどきレベルを最大にするのがおすすめ",
    "準備ができたら、そこの「変換」を押してみて",
    "適当に混ぜておくから、あとは忘れていいよ",
  ];

  function getContextualMessages() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) {
      return [
        "まだ頭が起きてないから、適当に聞いておくね",
        "朝の空気、まだちょっと冷たいね",
        "コーヒーでも飲みながら、ゆっくり書いて",
        "朝からモヤモヤするの、損な感じするよね"
      ];
    } else if (hour >= 23 || hour < 5) {
      return [
        "……まだ起きてるの。お疲れさま",
        "こんな時間まで、大変だったね",
        "深夜のモヤモヤは、毒になりやすいからね",
        "ここに置いていけば、少しは軽くなるかもよ",
        "もう寝なよ、と言いたいけど。書くなら付き合うよ"
      ];
    } else {
      return [
        "正論とか今はいらないでしょ",
        "それ、意外と溜まるやつだよね",
        "モヤモヤ、こっちで預からせてね",
        "役に立つことは言わないよ。期待しないでね",
        "今の、ちょっと文学的だったかも。気のせい？"
      ];
    }
  }

  let guideIndex = 0;
  let contextIndex = 0;
  let isGuideFinished = false;

  function showMessage() {
    let currentMessage = "";

    if (!isGuideFinished) {
      currentMessage = guideMessages[guideIndex];
      guideIndex++;
      if (guideIndex >= guideMessages.length) {
        isGuideFinished = true;
      }
    } else {
      const contextMessages = getContextualMessages();
      currentMessage = contextMessages[contextIndex];
      contextIndex = (contextIndex + 1) % contextMessages.length;
    }

    speech.textContent = currentMessage;
    speech.classList.add("show");

    // セリフを表示している時間
    const displayTime = 4500;
    // 消えてから次が出るまでの「余白」の時間
    const waitTime = isGuideFinished ? 4000 : 2000; // ガイド後はゆったり、ガイド中は少しテンポよく

    setTimeout(() => {
      speech.classList.remove("show");

      // セリフが完全に消えた後、一定時間待ってから次のセリフを予約する
      setTimeout(() => {
        // ガイド中、または80%の確率で次を喋る
        if (!isGuideFinished || Math.random() < 0.8) {
          showMessage();
        } else {
          // 20%の確率で喋らない場合でも、また数秒後に「喋るかどうかの判定」に戻す
          setTimeout(showMessage, 3000);
        }
      }, waitTime);

    }, displayTime);
  }

  // 初回表示（800ms後）
  setTimeout(showMessage, 800);
}

function toggleFav(text) {
    if (state.favorites.includes(text)) {
        state.favorites = state.favorites.filter(f => f !== text);
    } else {
        state.favorites.push(text);
    }
    localStorage.setItem("favorites", JSON.stringify(state.favorites));
    render();
}

function go(page) {
    state.page = page;
    render();
}

render();