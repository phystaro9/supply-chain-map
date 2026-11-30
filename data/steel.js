/*
  鉄鋼の業界データ
  ------------------------------------------------------------
  ・stages = 段（上流から下流の順）
  ・companies = この業界に出てくる会社。会社名や公式サイトは companies.js に書く
      id    = companies.js の会社ID
      type  = "u"（この業界の中核企業）か "s"（関連企業）
      home  = 全体図でカードを置く段
      stages = { 段のID: "その段で何をしているか" }。2つ以上あると帯に出る
  ・showNumbers = 時価総額・売上高を表示するか
  ・高炉と電炉は並行する2つの作り方なので、段は分けず「製鉄・製鋼」の1段にしている
  ・調査メモ：research/steel.md（2026-12-01）
*/
(window.SCM_IND = window.SCM_IND || []).push({
  "id": "steel",
  "name": "鉄鋼",
  "title": "鉄鋼サプライチェーン",
  "lede": "鉄鉱石・石炭・鉄スクラップから鉄をつくり、鋼板や鋼管に加工して、商社や問屋を通じて建設・自動車・造船などに届けるまで。鉄鉱石と原料炭はほぼ全量を輸入しています。",
  "labels": {
    "u": "鉄鋼メーカー",
    "s": "原料・加工・流通など"
  },
  "endpoint": {
    "name": "需要家",
    "sub": "建設・自動車・造船・機械など"
  },
  "meta": {
    "note": "数値は載せていません。業界構造の理解用です。2021年ごろの資料の数字は時点を書いています。高炉の基数・製鉄所の数の最新値は未確認です。2026年の出来事は「発表」「予定」と書いています。",
    "updated": "2026-12-01"
  },
  "showNumbers": false,
  "stages": [
    {
      "id": "material",
      "name": "原料",
      "sub": "鉄鉱石・石炭・鉄スクラップ",
      "role": "鉄の原料を集めて運ぶ段。高炉は鉄鉱石と石炭（原料炭）、電炉は鉄スクラップを使います。鉄鉱石と原料炭はほぼ全量が輸入で、ばら積み船で製鉄所へ運ばれます。鉄スクラップは国内でも発生し、2017年度は約4000万tのうち約700万tが輸出されました（経済産業省資料が引く日本鉄鋼連盟の数字）。"
    },
    {
      "id": "steelmaking",
      "name": "製鉄・製鋼",
      "sub": "高炉・電炉",
      "role": "鉄をつくる段。高炉メーカーは鉄鉱石から一貫して鋼をつくり、電炉メーカーは鉄スクラップを電気で溶かします。2020年度の国内の粗鋼は、転炉鋼（高炉の流れ）が約74%、電炉鋼が約26%でした（経済産業省資料）。高炉メーカーは日本製鉄・JFEスチール・神戸製鋼所の3社。電炉には、建築用の鉄筋・形鋼が中心の普通鋼と、自動車向けが最大の特殊鋼があります。"
    },
    {
      "id": "processing",
      "name": "圧延・二次加工",
      "sub": "鋼管・めっき鋼板など",
      "role": "鋼材を板・管・線などの製品にする段。圧延や加工は製鉄所の中でも行い、ほかに、鋼材を仕入れて鋼管やめっき鋼板などをつくる加工メーカーがあります。加工は地域の中小企業が多く、大手のグループ企業もあります（リスクモンスター業界レポート）。"
    },
    {
      "id": "distribution",
      "name": "流通",
      "sub": "商社・問屋・コイルセンター",
      "role": "鋼材を需要家に届ける段。メーカーの直販は約5%で、残りは商社系・メーカー系・独立系の一次問屋や、二次問屋（特約店）などを経由します。最終購入者が決まった「ひも付き」が約7割、在庫から売る「店売り」が約3割です（リスクモンスター業界レポート。数字の年次は未確認）。コイルセンターは鋼板のコイルを切断して需要家に渡す流通加工業者です。"
    }
  ],
  "support": [
    {
      "name": "日本鉄鋼連盟",
      "role": "鉄鋼メーカーの業界団体。粗鋼生産やスクラップの統計を出しており、経済産業省の資料にも引かれている（公式サイトは未確認）"
    }
  ],
  "companies": [
    {
      "id": "vale",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "ブラジルの資源会社。鉄鉱石の海上貿易で約2割のシェア（2023年時点、三井物産のページ）。2026年10月に商船三井グループと鉱石船2隻の25年契約を結んだと報じられた（主な揚げ地は中国の想定）"
      }
    },
    {
      "id": "mitsui-bussan",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "2003年にValeへ出資し、経営に参画（同社ページ、2024年3月更新）"
      }
    },
    {
      "id": "itochu",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "鉄鉱石・原料炭の事業。2023年度にブラジルCSN Mineraçãoからの鉄鉱石の調達、米国の原料炭の商業生産開始を報告（統合報告書2024）"
      }
    },
    {
      "id": "envipro",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "鉄スクラップなどを回収・加工・輸出。国内の集荷ヤード13拠点、鉄スクラップ輸出442千t（2023年6月期）"
      }
    },
    {
      "id": "rever",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "金属スクラップを仕入れ・加工して販売。主な納入先に日本製鉄・JFEスチール・東京製鐵など（2024年4月現在）"
      }
    },
    {
      "id": "nyk",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "ばら積み船で鉄鋼原料を運ぶ。2021年7月、JFEスチールと鉄鋼原料船の長期輸送契約（LNG燃料船）を結んだと発表された"
      }
    },
    {
      "id": "mol",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "ばら積み船で鉄鋼原料を運ぶ。2021年7月、JFEスチールと鉄鋼原料船の長期輸送契約（LNG燃料船）を結んだと発表された"
      }
    },
    {
      "id": "kline",
      "type": "s",
      "home": "material",
      "stages": {
        "material": "ばら積み船で鉄鋼原料を運ぶ。2021年7月、JFEスチールと鉄鋼原料船の長期輸送契約（LNG燃料船）を結んだと発表された"
      }
    },
    {
      "id": "nippon-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "material": "海外の原料に出資。カナダの原料炭EVRに20%、豪州Blackwaterに20%、カナダのKami鉄鉱石に30%（統合報告書2025）",
        "steelmaking": "高炉の最大手。君津製鉄所などで鉄鉱石から一貫して鋼をつくる。電炉の大阪製鐵、特殊鋼の山陽特殊製鋼を子会社に持つ",
        "processing": "製鉄所の中で圧延まで行う。君津の厚板工場は船舶用などの厚板をつくる",
        "distribution": "グループの中核商社、日鉄物産に80%出資（統合報告書2025）"
      }
    },
    {
      "id": "jfe-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "高炉メーカー。西日本製鉄所（倉敷・福山）と東日本製鉄所（京浜・千葉）が中心。仙台製造所は電気炉で棒鋼・線材をつくる",
        "processing": "知多製造所で鋼管をつくる"
      }
    },
    {
      "id": "kobelco",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "高炉3社の一つ。加古川製鉄所と神戸線条工場。神戸製鉄所の高炉は2017年10月に休止。素材・機械・電力が事業の3本柱"
      }
    },
    {
      "id": "tokyo-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "電炉。H形鋼やホットコイルなどをつくる。工場は田原・岡山・九州・宇都宮。「わが国最大の電炉メーカー」と自社で記述（有価証券報告書、2025年3月期）"
      }
    },
    {
      "id": "kyoei-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "電炉。建築用の鉄筋が中心で、「鉄筋の国内シェアNo.1」と自社資料で記述。国内4事業所（枚方・名古屋・関東・山口）とベトナム・北米の拠点"
      }
    },
    {
      "id": "godo-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "電炉。鉄スクラップを電気炉で溶かし、線材・形鋼・棒鋼をつくる。製造所は大阪・姫路・船橋"
      }
    },
    {
      "id": "osaka-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "日本製鉄グループの電炉の中核。工場は堺・西日本熊本・岸和田"
      }
    },
    {
      "id": "daido",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "特殊鋼の鋼材、機能材料、自動車・産業機械の部品など。2026年5月に東北特殊鋼へのTOBを発表（結果は未確認）"
      }
    },
    {
      "id": "aichi-steel",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "特殊鋼。電気炉で鋼をつくり、鋼材と鍛造品を製造。知多工場など"
      }
    },
    {
      "id": "sanyo-special",
      "type": "u",
      "home": "steelmaking",
      "stages": {
        "steelmaking": "特殊鋼（軸受鋼が主力）。日本製鉄の完全子会社で、2027年4月1日に日本製鉄が吸収合併する予定（2026年5月発表）"
      }
    },
    {
      "id": "maruichi",
      "type": "s",
      "home": "processing",
      "stages": {
        "processing": "鋼帯から溶接鋼管をつくる。ステンレス鋼管、めっき鋼板も。海外に関連会社"
      }
    },
    {
      "id": "nippon-steel-trading",
      "type": "s",
      "home": "distribution",
      "stages": {
        "distribution": "日本製鉄グループの中核商社。2023年4月に日本製鉄の子会社となり非公開化"
      }
    },
    {
      "id": "jfe-shoji",
      "type": "s",
      "home": "distribution",
      "stages": {
        "distribution": "JFEグループの商社。鉄鋼製品と原材料を扱う。鉄鋼建材・鋼管管材の子会社2社を2027年4月1日に統合する予定（2026年11月発表）"
      }
    },
    {
      "id": "shinsho",
      "type": "s",
      "home": "distribution",
      "stages": {
        "distribution": "神戸製鋼グループの商社。鉄鋼や鉄鋼原料などを扱う"
      }
    },
    {
      "id": "misi",
      "type": "s",
      "home": "distribution",
      "stages": {
        "distribution": "鉄鋼の専門商社。丸紅と伊藤忠商事が50%ずつ出資"
      }
    },
    {
      "id": "metal-one",
      "type": "s",
      "home": "distribution",
      "stages": {
        "material": "鉄スクラップも扱う",
        "distribution": "鉄鋼の商社で、コイルセンター事業も持つ。三菱商事と双日の出資で2003年に発足"
      }
    },
    {
      "id": "hanwa",
      "type": "s",
      "home": "distribution",
      "stages": {
        "distribution": "独立系の商社。鉄鋼と鉄鋼原料などを扱い、鉄鋼流通では「独立系」の一次問屋の例に挙がる"
      }
    }
  ]
});
