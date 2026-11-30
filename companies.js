/*
  会社の共通情報（全業界で1社1件）
  ------------------------------------------------------------
  ・name / short（帯の列見出し用の短い名前） / url（公式サイト）
  ・listed: false は未上場（書かなければ上場扱い）
  ・cap = 時価総額（億円）、capDate = 月末の値が取れず別の日の値を使ったときの日付、rev = 売上高（億円、未上場向け）
    ※数値は、業界ファイルで showNumbers: true の業界でだけ表示されます
  ・note = どの業界でも表示する補足
  ・page: true = 企業ページあり（pages/<id>.js が必要）
  ・otherSectors = まだページのない他業種（「準備中」として表示）。
    ページのある業界どうしのリンクは、各業界ファイルに同じ会社がいれば自動で付きます
*/
window.SCM_COMPANIES = {
  "inpex": {
    "name": "INPEX",
    "short": "INPEX",
    "url": "https://www.inpex.com/",
    "cap": 51183,
    "otherSectors": [
      {
        "name": "鉱業（石油・ガス開発）",
        "href": null
      }
    ]
  },
  "hitachi": {
    "name": "日立製作所",
    "short": "日立",
    "url": "https://www.hitachi.co.jp/",
    "cap": 235496,
    "otherSectors": [
      {
        "name": "IT・デジタル",
        "href": null
      },
      {
        "name": "鉄道",
        "href": null
      }
    ]
  },
  "mhi": {
    "name": "三菱重工業",
    "short": "三菱重工",
    "url": "https://www.mhi.com/jp/",
    "cap": 115143,
    "otherSectors": [
      {
        "name": "防衛・宇宙",
        "href": null
      },
      {
        "name": "航空機",
        "href": null
      }
    ]
  },
  "melco": {
    "name": "三菱電機",
    "short": "三菱電機",
    "url": "https://www.mitsubishielectric.co.jp/",
    "cap": 98053,
    "otherSectors": [
      {
        "name": "FA・産業機器",
        "href": null
      },
      {
        "name": "家電・空調",
        "href": null
      }
    ]
  },
  "toshiba": {
    "page": true,
    "name": "東芝",
    "short": "東芝",
    "listed": false,
    "url": "https://www.global.toshiba/jp/",
    "rev": 37091,
    "note": "2023年に上場廃止。",
    "otherSectors": [
      {
        "name": "HDD・電子デバイス",
        "href": null
      }
    ]
  },
  "jera": {
    "name": "JERA",
    "short": "JERA",
    "listed": false,
    "url": "https://www.jera.co.jp/",
    "rev": 30500,
    "note": "東京電力と中部電力が50%ずつ出資。家庭向け小売と送配電網は持たない。",
    "page": true,
    "otherSectors": [
      {
        "name": "海外発電・再エネ投資",
        "href": null
      }
    ]
  },
  "kepco": {
    "name": "関西電力",
    "short": "関西電",
    "url": "https://www.kepco.co.jp/",
    "cap": 29150,
    "otherSectors": [
      {
        "name": "不動産",
        "href": null
      },
      {
        "name": "通信",
        "href": null
      }
    ]
  },
  "chuden": {
    "name": "中部電力",
    "short": "中部電",
    "url": "https://www.chuden.co.jp/",
    "cap": 18965
  },
  "kyuden": {
    "name": "キューデンHD",
    "short": "九電HD",
    "url": "https://www.kyuden.co.jp/",
    "cap": 9347,
    "note": "10月末の値は月次データの終値。"
  },
  "tepco": {
    "name": "東京電力HD",
    "short": "東電HD",
    "url": "https://www.tepco.co.jp/",
    "cap": 7402
  },
  "jpower": {
    "name": "Jパワー（電源開発）",
    "short": "Jパワー",
    "url": "https://www.jpower.co.jp/",
    "cap": 7186
  },
  "tohoku": {
    "name": "東北電力",
    "short": "東北電",
    "url": "https://www.tohoku-epco.co.jp/",
    "cap": 6480
  },
  "yonden": {
    "name": "四国電力",
    "short": "四国電",
    "url": "https://www.yonden.co.jp/",
    "cap": 4481,
    "capDate": "10/9"
  },
  "energia": {
    "name": "中国電力",
    "short": "中国電",
    "url": "https://www.energia.co.jp/",
    "cap": 3849
  },
  "hepco": {
    "name": "北海道電力",
    "short": "北海電",
    "url": "https://www.hepco.co.jp/",
    "cap": 2323
  },
  "rikuden": {
    "name": "北陸電力",
    "short": "北陸電",
    "url": "https://www.rikuden.co.jp/",
    "cap": 2270
  },
  "renova": {
    "name": "レノバ",
    "short": "レノバ",
    "url": "https://www.renovainc.com/",
    "cap": 658
  },
  "tepco-ep": {
    "page": true,
    "name": "東京電力エナジーパートナー",
    "short": "東電EP",
    "listed": false,
    "url": "https://www.tepco.co.jp/ep/",
    "note": "東京電力HDの100%子会社（小売）。"
  },
  "chuden-miraiz": {
    "page": true,
    "name": "中部電力ミライズ",
    "short": "中電ミライズ",
    "listed": false,
    "url": "https://miraiz.chuden.co.jp/",
    "note": "中部電力の100%子会社（小売）。2020年4月発足。"
  },
  "tepcopg": {
    "page": true,
    "name": "東京電力パワーグリッド",
    "short": "東電PG",
    "listed": false,
    "url": "https://www.tepco.co.jp/pg/",
    "rev": 22944,
    "note": "東京電力HDの100%子会社。"
  },
  "fujikura": {
    "name": "フジクラ",
    "short": "フジクラ",
    "url": "https://www.fujikura.co.jp/",
    "cap": 69552,
    "otherSectors": [
      {
        "name": "電子部品",
        "href": null
      }
    ]
  },
  "sei": {
    "name": "住友電気工業",
    "short": "住友電工",
    "url": "https://sei.co.jp/",
    "cap": 56211,
    "otherSectors": [
      {
        "name": "自動車部品（ワイヤーハーネス）",
        "href": null
      }
    ]
  },
  "furukawa": {
    "name": "古河電気工業",
    "short": "古河電工",
    "url": "https://www.furukawa.co.jp/",
    "cap": 15147,
    "capDate": "11/5",
    "otherSectors": [
      {
        "name": "自動車部品",
        "href": null
      }
    ]
  },
  "kinden": {
    "name": "きんでん",
    "short": "きんでん",
    "url": "https://www.kinden.co.jp/",
    "cap": 9811
  },
  "kandenko": {
    "name": "関電工",
    "short": "関電工",
    "url": "https://www.kandenko.co.jp/",
    "cap": 9439
  },
  "imabari": {
    "name": "今治造船",
    "short": "今治造船",
    "listed": false,
    "url": "https://www.imazo.co.jp/",
    "note": "創業家の檜垣家が経営する非上場企業。2026年1月にJMUを子会社化。",
    "page": true
  },
  "jmu": {
    "name": "ジャパンマリンユナイテッド（JMU）",
    "short": "JMU",
    "listed": false,
    "url": "https://www.jmuc.co.jp/",
    "note": "今治造船60%、JFEホールディングスとIHIが20%ずつ出資。",
    "page": true,
    "otherSectors": [
      {
        "name": "防衛（艦艇）",
        "href": null
      }
    ]
  },
  "tsuneishi": {
    "page": true,
    "name": "常石造船",
    "short": "常石造船",
    "listed": false,
    "url": "https://www.tsuneishi.co.jp/"
  },
  "khi": {
    "name": "川崎重工業",
    "short": "川崎重工",
    "url": "https://www.khi.co.jp/",
    "otherSectors": [
      {
        "name": "航空機・鉄道車両",
        "href": null
      },
      {
        "name": "二輪車",
        "href": null
      }
    ]
  },
  "namura": {
    "name": "名村造船所",
    "short": "名村造船",
    "url": "https://www.namura.co.jp/"
  },
  "mes": {
    "name": "三井E&S",
    "short": "三井E&S",
    "url": "https://www.mes.co.jp/"
  },
  "imabari-owners": {
    "name": "今治の船主（オーナー）群",
    "short": "今治船主",
    "listed": false
  },
  "meikai": {
    "name": "明海グループ（旧明治海運）",
    "short": "明海G",
    "note": "2023年に社名を変更。",
    "otherSectors": [
      {
        "name": "ホテル",
        "href": null
      },
      {
        "name": "不動産",
        "href": null
      }
    ]
  },
  "nyk": {
    "name": "日本郵船",
    "short": "郵船",
    "url": "https://www.nyk.com/"
  },
  "mol": {
    "name": "商船三井",
    "short": "商船三井",
    "url": "https://www.mol.co.jp/",
    "otherSectors": [
      {
        "name": "不動産",
        "href": null
      },
      {
        "name": "フェリー",
        "href": null
      }
    ]
  },
  "kline": {
    "name": "川崎汽船",
    "short": "川崎汽船",
    "url": "https://www.kline.co.jp/"
  },
  "one": {
    "name": "ONE（Ocean Network Express）",
    "short": "ONE",
    "listed": false,
    "url": "https://www.one-line.com/",
    "note": "日本郵船38%、商船三井と川崎汽船が31%ずつ出資。",
    "page": true
  },
  "nsu": {
    "name": "NSユナイテッド海運",
    "short": "NSU",
    "url": "https://www.nsuship.co.jp/",
    "note": "日本郵船がTOBで83%を取得する計画（2026年7月発表、TOBは11〜12月に開始予定）。成立すれば上場廃止。"
  },
  "iino": {
    "name": "飯野海運",
    "short": "飯野海運",
    "url": "https://www.iino.co.jp/",
    "otherSectors": [
      {
        "name": "不動産（飯野ビル）",
        "href": null
      }
    ]
  },
  "kamigumi": {
    "name": "上組",
    "short": "上組",
    "url": "https://www.kamigumi.co.jp/"
  },
  "sumisou": {
    "name": "住友倉庫",
    "short": "住友倉庫",
    "url": "https://www.sumitomo-soko.co.jp/",
    "otherSectors": [
      {
        "name": "不動産",
        "href": null
      }
    ]
  },
  "mitsuisoko": {
    "name": "三井倉庫ホールディングス",
    "short": "三井倉庫",
    "url": "https://www.mitsui-soko.com/"
  },
  "nx": {
    "name": "NIPPON EXPRESSホールディングス",
    "short": "NXHD",
    "url": "https://www.nipponexpress-holdings.com/"
  },
  "kwe": {
    "page": true,
    "name": "近鉄エクスプレス",
    "short": "近鉄エクス",
    "listed": false,
    "url": "https://www.kwe.co.jp/",
    "note": "2022年に近鉄グループホールディングスの完全子会社となり上場廃止。"
  },
  "nttdata": {
    "page": true,
    "name": "NTTデータグループ",
    "short": "NTTデータ",
    "listed": false,
    "url": "https://www.nttdata.com/",
    "note": "2025年9月30日にNTTの完全子会社となり、同年9月26日に上場廃止。データセンター事業は子会社のNTT GDCが担う。",
    "otherSectors": [
      { "name": "通信・IT", "href": null }
    ]
  },
  "kddi": {
    "name": "KDDI",
    "short": "KDDI",
    "url": "https://www.kddi.com/",
    "otherSectors": [
      { "name": "通信キャリア", "href": null }
    ]
  },
  "softbank": {
    "name": "ソフトバンク",
    "short": "ソフトバンク",
    "url": "https://www.softbank.jp/corp/",
    "otherSectors": [
      { "name": "通信キャリア", "href": null }
    ]
  },
  "sakura": {
    "name": "さくらインターネット",
    "short": "さくら",
    "url": "https://www.sakura.ad.jp/"
  },
  "equinix": {
    "name": "エクイニクス・ジャパン",
    "short": "エクイニクス",
    "url": "https://www.equinix.co.jp/",
    "note": "米エクイニクスの日本法人。親会社は米国で上場。"
  },
  "mcdr": {
    "page": true,
    "name": "MCデジタル・リアルティ",
    "short": "MC DR",
    "listed": false,
    "url": "https://www.mc-digitalrealty.com/",
    "note": "米デジタル・リアルティと三菱商事の合弁会社。"
  },
  "rhaelm": {
    "name": "RHAELM",
    "short": "RHAELM",
    "listed": false,
    "note": "英ロンドンのRHAELM Holdings Ltd.（未上場）。2026年10月、JERA・デルとのAI向けデータセンター計画の覚書に参加。日本法人の有無は調査中。公式サイトは未確認。"
  },
  "dell": {
    "name": "デル・テクノロジーズ",
    "short": "デル",
    "url": "https://www.dell.com/ja-jp",
    "note": "米デル・テクノロジーズの日本法人。親会社は米国で上場。"
  },
  "aws": {
    "name": "アマゾン ウェブ サービス（AWS）",
    "short": "AWS",
    "url": "https://aws.amazon.com/jp/",
    "note": "米アマゾンのクラウド事業。親会社は米国で上場。"
  },
  "microsoft": {
    "name": "マイクロソフト",
    "short": "MS",
    "url": "https://www.microsoft.com/ja-jp",
    "note": "日本法人は日本マイクロソフト。親会社は米国で上場。"
  },
  "google": {
    "name": "グーグル（Google Cloud）",
    "short": "Google",
    "url": "https://cloud.google.com/",
    "note": "親会社は米国で上場。"
  },
  "oracle": {
    "name": "オラクル",
    "short": "オラクル",
    "url": "https://www.oracle.com/jp/",
    "note": "日本法人は日本オラクル。親会社は米国で上場。"
  },
  "fujitsu": {
    "name": "富士通",
    "short": "富士通",
    "url": "https://global.fujitsu/ja-jp"
  },
  "nec": {
    "name": "NEC",
    "short": "NEC",
    "url": "https://jpn.nec.com/"
  },
  "fujielectric": {
    "name": "富士電機",
    "short": "富士電機",
    "url": "https://www.fujielectric.co.jp/"
  },
  "daikin": {
    "name": "ダイキン工業",
    "short": "ダイキン",
    "url": "https://www.daikin.co.jp/"
  },
  "takasago": {
    "name": "高砂熱学工業",
    "short": "高砂熱学",
    "url": "https://www.tte-net.com/"
  },
  "daiwahouse": {
    "name": "大和ハウス工業",
    "short": "大和ハウス",
    "url": "https://www.daiwahouse.co.jp/",
    "otherSectors": [
      { "name": "住宅・不動産", "href": null }
    ]
  },
  "taisei": {
    "name": "大成建設",
    "short": "大成",
    "url": "https://www.taisei.co.jp/",
    "otherSectors": [
      { "name": "建設（ゼネコン）", "href": null }
    ]
  },
  "kajima": {
    "name": "鹿島建設",
    "short": "鹿島",
    "url": "https://www.kajima.co.jp/",
    "otherSectors": [
      { "name": "建設（ゼネコン）", "href": null }
    ]
  },
  "obayashi": {
    "name": "大林組",
    "short": "大林",
    "url": "https://www.obayashi.co.jp/",
    "otherSectors": [
      { "name": "建設（ゼネコン）", "href": null }
    ]
  },
  "shimizu": {
    "name": "清水建設",
    "short": "清水",
    "url": "https://www.shimz.co.jp/",
    "otherSectors": [
      { "name": "建設（ゼネコン）", "href": null }
    ]
  },
  "jogmec": {
    "name": "エネルギー・金属鉱物資源機構（JOGMEC）",
    "short": "JOGMEC",
    "listed": false,
    "url": "https://www.jogmec.go.jp/",
    "note": "政府系の法人（上場なし）。"
  },
  "eneos": {
    "name": "ENEOSホールディングス",
    "short": "ENEOS",
    "url": "https://www.hd.eneos.co.jp/",
    "note": "東証プライム・名証プレミア上場（2010年4月上場）。元売りの事業は100%子会社のENEOS株式会社（未上場）が担う。"
  },
  "idemitsu": {
    "name": "出光興産",
    "short": "出光",
    "url": "https://www.idemitsu.com/jp/",
    "note": "2025年にTOBで富士石油を取得（富士石油は2026年1月20日に上場廃止。出光の持株比率は未確認）。"
  },
  "cosmo": {
    "name": "コスモエネルギーホールディングス",
    "short": "コスモ",
    "url": "https://www.cosmo-energy.co.jp/",
    "note": "持株会社。グループにコスモ石油（精製）・コスモ石油マーケティング（販売）・コスモエネルギー開発。各社への出資比率は未確認。"
  },
  "cosmo-marketing": {
    "name": "コスモ石油マーケティング",
    "short": "コスモ石油MKT",
    "listed": false,
    "note": "コスモエネルギーホールディングスのグループ会社（出資比率は未確認）。公式サイトは未確認。"
  },
  "taiyo-oil": {
    "name": "太陽石油",
    "short": "太陽石油",
    "listed": false,
    "note": "未上場（株主は未確認）。2014年に太陽石油化学を吸収合併。公式サイトは開けなかった（公式のPDF資料で確認）。"
  },
  "fuji-oil": {
    "name": "富士石油",
    "short": "富士石油",
    "listed": false,
    "url": "https://www.foc.co.jp/",
    "note": "2026年1月20日に上場廃止。出光興産のTOB（2025年9〜10月、1株480円、成立）と、2025年12月の株主総会で承認された株式併合による。"
  },
  "toa-oil": {
    "name": "東亜石油",
    "short": "東亜石油",
    "listed": false,
    "url": "https://www.toaoil.co.jp/",
    "note": "2020年12月、出光興産が上場廃止を前提にしたTOBを発表し、東証が監理銘柄に指定した。その後の上場廃止日と出光の持株比率は未確認。公式サイトに出光興産グループに属するとの記載がある。"
  },
  "kashima-oil": {
    "name": "鹿島石油",
    "short": "鹿島石油",
    "listed": false,
    "url": "https://www.kashima-oil.co.jp/",
    "note": "石油連盟の会員。公式サイトに親会社はENEOSとの記載がある（出資比率は未確認）。"
  },
  "showa-yokkaichi": {
    "name": "昭和四日市石油",
    "short": "昭和四日市",
    "listed": false,
    "note": "出光興産の製油所一覧に掲載。資本関係は未確認。公式サイトは未確認。"
  },
  "seibu-oil": {
    "name": "西部石油",
    "short": "西部石油",
    "listed": false,
    "note": "出光興産の製油所一覧に掲載。資本関係は未確認。公式サイトは未確認。"
  },
  "kygnus": {
    "name": "キグナス石油",
    "short": "キグナス",
    "listed": false,
    "note": "石油連盟の会員。資本関係は未確認。公式サイトは未確認。"
  },
  "mitsui-chem": {
    "name": "三井化学",
    "short": "三井化学",
    "url": "https://jp.mitsuichemicals.com/"
  },
  "maruzen-pc": {
    "name": "丸善石油化学",
    "short": "丸善石化",
    "listed": false,
    "url": "https://www.chemiway.co.jp/",
    "note": "京葉エチレンに55%出資（住友化学が45%）。2025年4月1日の発表で、コスモエネルギーホールディングスのグループ会社とされている（出資比率は未確認）。"
  },
  "keiyo-ethylene": {
    "name": "京葉エチレン",
    "short": "京葉エチレン",
    "listed": false,
    "note": "丸善石油化学55%・住友化学45%の合弁。公式サイトは未確認。"
  },
  "amec": {
    "name": "AMEC（旭化成・三菱ケミカルの合弁）",
    "short": "AMEC",
    "listed": false,
    "note": "旭化成50%・三菱ケミカル50%。正式な社名と公式サイトは未確認。旭化成・三菱ケミカル・三井化学は2025年8月に西日本の設備統合のための有限責任事業組合（LLP）を設立したと報じられた。"
  },
  "vale": {
    "name": "ヴァーレ（Vale）",
    "short": "Vale",
    "listed": false,
    "note": "ブラジルの資源会社。日本では未上場（海外での上場状況は未確認）。三井物産が2003年に出資。公式サイトは未確認。"
  },
  "mitsui-bussan": {
    "name": "三井物産",
    "short": "三井物産",
    "url": "https://www.mitsui.com/jp/ja/",
    "note": "2022年9月時点で日鉄物産の第2位株主（19.93%）。その後の比率は未確認。"
  },
  "itochu": {
    "name": "伊藤忠商事",
    "short": "伊藤忠",
    "url": "https://www.itochu.co.jp/",
    "note": "伊藤忠丸紅鉄鋼に50%出資（丸紅と折半）。"
  },
  "envipro": {
    "name": "エンビプロ・ホールディングス",
    "short": "エンビプロ",
    "url": "https://www.envipro.jp/",
    "note": "上場市場は未確認。"
  },
  "rever": {
    "name": "リバー",
    "short": "リバー",
    "listed": false,
    "url": "https://www.re-ver.co.jp/",
    "note": "TREホールディングスのグループ会社（2021年10月にリバーホールディングスとタケエイが経営統合し、持株会社TREホールディングスを設立）。TREホールディングスの上場市場・持株比率は未確認。"
  },
  "nippon-steel": {
    "name": "日本製鉄",
    "short": "日本製鉄",
    "url": "https://www.nipponsteel.com/",
    "note": "東京・名古屋・福岡・札幌の証券取引所に上場。"
  },
  "jfe-steel": {
    "name": "JFEスチール",
    "short": "JFEスチール",
    "listed": false,
    "url": "https://www.jfe-steel.co.jp/",
    "note": "非上場。持株会社のJFEホールディングス（東証、5411）のグループ会社。JFEホールディングスの出資比率は未確認。"
  },
  "kobelco": {
    "name": "神戸製鋼所",
    "short": "神戸製鋼",
    "url": "https://www.kobelco.co.jp/",
    "note": "神戸発電所・真岡発電所を持ち、電力も事業の柱。上場市場は未確認。"
  },
  "tokyo-steel": {
    "name": "東京製鐵",
    "short": "東京製鐵",
    "note": "東証プライム上場。公式サイトは未確認。"
  },
  "kyoei-steel": {
    "name": "共英製鋼",
    "short": "共英製鋼",
    "url": "https://www.kyoeisteel.co.jp/",
    "note": "東証プライム上場。1982年に旧住友金属工業と資本提携（日本製鉄の現在の出資比率は未確認）。"
  },
  "godo-steel": {
    "name": "合同製鐵",
    "short": "合同製鐵",
    "url": "https://www.godo-steel.co.jp/",
    "note": "上場市場・株主は未確認。"
  },
  "osaka-steel": {
    "name": "大阪製鐵",
    "short": "大阪製鐵",
    "url": "https://www.osaka-seitetu.co.jp/",
    "note": "東証スタンダード・福証上場。親会社は日本製鉄（2026年3月31日の大株主表で55.58%、自己株式を除く比率）。"
  },
  "daido": {
    "name": "大同特殊鋼",
    "short": "大同特殊鋼",
    "url": "https://www.daido.co.jp/",
    "note": "2026年5月、東北特殊鋼のTOBを発表（買付期間5月18日〜6月29日の予定。結果は未確認）。上場市場は未確認。"
  },
  "aichi-steel": {
    "name": "愛知製鋼",
    "short": "愛知製鋼",
    "url": "https://www.aichi-steel.co.jp/",
    "note": "上場市場・株主は未確認。"
  },
  "sanyo-special": {
    "name": "山陽特殊製鋼",
    "short": "山陽特殊鋼",
    "listed": false,
    "note": "日本製鉄のTOBのあと、2025年4月23日に東証プライムを上場廃止し、日本製鉄の完全子会社に。2027年4月1日に日本製鉄が吸収合併する予定（2026年5月13日発表）。公式サイトは未確認。"
  },
  "maruichi": {
    "name": "丸一鋼管",
    "short": "丸一鋼管",
    "url": "https://www.maruichikokan.co.jp/",
    "note": "上場市場・国内工場・仕入先は未確認。"
  },
  "nippon-steel-trading": {
    "name": "日鉄物産",
    "short": "日鉄物産",
    "listed": false,
    "url": "https://www.nst.nipponsteel.com/",
    "note": "2023年4月に日本製鉄が子会社化し、非公開化（上場廃止）。日本製鉄の出資比率は80%（統合報告書2025）。残りの株主の現在の比率は未確認（2022年9月時点では三井物産が19.93%）。"
  },
  "jfe-shoji": {
    "name": "JFE商事",
    "short": "JFE商事",
    "listed": false,
    "url": "https://www.jfe-shoji.co.jp/",
    "note": "JFEホールディングスの100%子会社（同社の体制図の読み取り）。非上場化の経緯は未確認。"
  },
  "shinsho": {
    "name": "神鋼商事",
    "short": "神鋼商事",
    "url": "https://www.shinsho.co.jp/",
    "note": "東証プライム上場。神戸製鋼グループ。神戸製鋼所の出資比率は未確認。"
  },
  "misi": {
    "name": "伊藤忠丸紅鉄鋼",
    "short": "伊藤忠丸紅鉄鋼",
    "listed": false,
    "url": "https://www.benichu.com/en/corporate_en/organization_en/",
    "note": "丸紅50%・伊藤忠商事50%の合弁（英文の会社ページ、2023年4月時点）。"
  },
  "metal-one": {
    "name": "メタルワン",
    "short": "メタルワン",
    "listed": false,
    "url": "https://www.mtlo.co.jp/",
    "note": "三菱商事と双日の出資で2003年に発足（出資比率は未確認）。2026年4月に子会社2社が合併し、Metal One Nexusが発足。"
  },
  "hanwa": {
    "name": "阪和興業",
    "short": "阪和興業",
    "url": "https://www.hanwa.co.jp/",
    "note": "東証プライム上場。"
  }
};
