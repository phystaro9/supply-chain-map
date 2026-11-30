# 調査メモ：鉄鋼　id: `steel`

調査日：2026-12-01（調べる回。データ・コードは未作成）。
読んだページの記載だけを書く。「未確認」は、読んだページで確認できなかったもの。古い資料は時点を明記した。
ページは取得用の補助エージェントが読み、その報告をもとにまとめた（長い資料の一部は要約経由。該当は「要約」と注記）。検索結果の見出しだけのものは根拠にしていない。

## (a) 段の案（4段）

業界の流れ：原料 → 鉄をつくる → 加工する → 流通して需要家（建設・自動車・造船など）へ届ける。

| 段ID案 | 段の名前 | 説明（案） |
|---|---|---|
| material | 原料 | 高炉は鉄鉱石と石炭（原料炭）、電炉は鉄スクラップを使う（[経産省資料 2021年12月](https://www.meti.go.jp/shingikai/sankoshin/seizo_sangyo/pdf/010_03_00.pdf)）。鉄鉱石・原料炭はほぼ全量が輸入（[リスクモンスター業界レポート 2026年8月版](https://www.riskmonster.co.jp/study/report/pdf/industryreport202608.pdf)）。鉄スクラップは国内でも発生し、一部は輸出（2017年度：発生約4000万t、国内利用約3300万t、輸出約700万t。同経産省資料が引く日本鉄鋼連盟の数字）。 |
| steelmaking | 製鉄・製鋼 | 高炉メーカー（鉄鉱石から一貫生産）と、電炉メーカー（鉄スクラップを電気で溶かす）。2020年度の国内粗鋼は転炉鋼 約74%・電炉鋼 約26%（経産省資料）。高炉メーカーは2025年現在3社（リスクモンスター）。電炉には普通鋼（建築用の条鋼が中心）と特殊鋼（自動車が最大の需要先）がある（経産省資料）。 |
| processing | 圧延・二次加工 | 鋼材を仕入れて圧延以降を担う単圧メーカーや加工メーカー。加工は地域の中小が多く、大手グループ企業もある（リスクモンスター）。※圧延・加工は製鉄所の中でも行う（[技術評論社の書籍抜粋](https://gihyo.jp/assets/files/book/2026/978-4-297-15519-3/9784297155193-01.pdf)。刊行年・データ年次は抜粋に記載なし）。 |
| distribution | 流通・加工（商社・コイルセンター） | メーカーの直販は約5%、残りは一次問屋（商社系・メーカー系・独立系）、二次問屋（特約店）、加工メーカーなどを経由。「ひも付き」（最終購入者が決まった取引）約70%、「店売り」約30%（リスクモンスター。数字の年次は未確認）。コイルセンターは鋼板コイルを切断などして需要家に渡す流通加工業者で、受託加工が約60%、自社販売が約40%（[三井住友銀行 2021年3月](https://www.smbc.co.jp/hojin/report/investigationlecture/resources/pdf/3_00_CRSDReport111.pdf)）。 |

- endpoint 案：需要家（建設・自動車・造船・機械など）。普通鋼の用途別受注割合は建設39.0%・自動車32.4%・船舶12.6%（リスクモンスターが引く日本鉄鋼連盟の数字。**年次の記載なし**）。
- 高炉と電炉は並行する2つの作り方なので、段は分けず1段にする案。
- processing の段は、会社ごとの確認が薄い（下の表では2社）。書く回で薄いと判断したら、steelmaking に吸収して3段にはせず（決まりは4〜6段）、4段のまま説明中心にする。

## (b) 会社の一覧

「公式」欄：○＝会社自身のサイトのページ・資料を開けて確認／×＝開こうとして開けなかった／－＝開いていない。
**×・－の会社は `companies.js` で `url` を省き「公式サイトは未確認」と書く。**
「上場」欄の「未確認」は、読んだページに記載がなかったもの。

| # | 会社（ID案） | 段 | 役割 | 上場の状況 | 公式 | 出典URL | 確認できたこと | 未確認 |
|---|---|---|---|---|---|---|---|---|
| 1 | Vale（`vale`） | material | ブラジルの資源会社。鉄鉱石 | 未確認 | － | https://www.mitsui.com/jp/ja/innovation/business/vale/index.html ／ https://www.lnews.jp/2026/10/s1002605.html | 鉄鉱石の海上貿易でシェア約2割（2023年時点、三井物産のページ）。2026年10月、商船三井グループと鉱石船2隻の25年契約（主な揚げ地は中国の想定） | 日本の製鉄会社への供給量・契約 |
| 2 | 三井物産（`mitsui-bussan`） | material | Valeに出資する商社 | 未確認 | ○ | https://www.mitsui.com/jp/ja/innovation/business/vale/index.html | 2003年にValeへ出資し経営に参画（ページは2024年3月更新） | 現在の出資比率、日本向けの原料取引 |
| 3 | 伊藤忠商事（`itochu`） | material | 鉄鉱石・原料炭の事業 | 未確認 | ○ | https://www.itochu.co.jp/ja/files/ar2024J_23.pdf | 2023年度：ブラジルCSN Mineraçãoから還元鉄向け鉄鉱石の調達を実現、米Allegheny原料炭の商業生産開始。伊藤忠丸紅鉄鋼は鉄鋼流通の専門商社と紹介 | 現状（2024年版の資料） |
| 4 | エンビプロ・ホールディングス（`envipro`） | material | 鉄スクラップなどの回収・加工・輸出 | 未確認 | ○ | https://www.envipro.jp/service/global-distribution/ | 国内の集荷ヤード13拠点、鉄スクラップ輸出442千t（2023年6月期） | 上場市場、国内電炉への販売 |
| 5 | リバー（`rever`） | material | 金属スクラップの仕入・加工・販売 | 未確認（TREホールディングスのグループ） | ○ | https://www.re-ver.co.jp/company/overview/ ／ https://tre-hd.co.jp/business/recycle.html ／ https://www.meti.go.jp/shingikai/mono_info_service/green_steel/follow_up/pdf/002_05_00.pdf | 主な納入先に日本製鉄・JFEスチール・東京製鐵など（2024年4月現在）。2021年10月にリバーHDとタケエイが経営統合し持株会社TRE HD | TRE HDの上場市場・持株比率 |
| 6 | 日本郵船（`nyk` 既存） | material | 鉄鋼原料の海上輸送 | 既存データ参照 | － | https://www.logi-today.com/445288 | 2021年7月、JFEスチールが鉄鋼原料船の長期輸送契約を3社と締結したと発表 | 現在の運航状況、船の完成 |
| 7 | 商船三井（`mol` 既存） | material | 同上 | 既存データ参照 | － | 同上 | 同上 | 同上 |
| 8 | 川崎汽船（`kline` 既存） | material | 同上 | 既存データ参照 | － | 同上 | 同上 | 同上 |
| 9 | 日本製鉄（`nippon-steel`） | steelmaking（material、processing にも関与） | 高炉大手 | 東京・名古屋・福岡・札幌に上場 | ○ | https://www.nipponsteel.com/company/about/ ／ https://www.nipponsteel.com/company/pdf/vision03.pdf ／ https://www.nipponsteel.com/works/east_nippon/kimitsu/product/index.html | 製鉄など4事業。君津は銑鋼一貫、君津厚板工場は船舶用などを製造。原料権益：カナダの原料炭EVR 20%、豪Blackwater 20%、加Kami鉄鉱石 30%（統合報告書2025。完了・開発段階の別は書く回で資料の書き方に注意し、「出資」以上は書かない） | 現在の製鉄所の一覧と高炉の基数 |
| 10 | JFEスチール（`jfe-steel`） | steelmaking | 高炉大手 | **非上場**（ハンドブックに明記）。持株会社JFEホールディングスは東証上場（5411） | ○ | https://www.jfe-steel.co.jp/company/about.html ／ https://www.jfe-steel.co.jp/company/pdf/handbook2025/01.pdf ／ https://www.jfe-holdings.co.jp/common/pdf/investor/library/group-report/2024/7.pdf | 高炉メーカーと明記。西日本製鉄所（倉敷・福山）、東日本製鉄所（京浜・千葉・西宮）、知多（鋼管）、仙台（電気炉、棒鋼・線材） | JFEHDの出資比率（資料に明記なし） |
| 11 | 神戸製鋼所（`kobelco`） | steelmaking | 高炉3社の一つ。素材・機械・電力が3本柱 | 未確認 | ○ | https://www.kobelco.co.jp/about-kobelco/domestic-location.html ／ 経産省資料 ／ 三井住友銀行資料 | 加古川製鉄所、神戸線条工場、神戸発電所・真岡発電所。神戸製鉄所の高炉は2017年10月に休止 | 上場市場、加古川の高炉の現状 |
| 12 | 東京製鐵（`tokyo-steel`） | steelmaking | 電炉。H形鋼、ホットコイルなど | 東証プライム | ×（会社概要はrobots.txtが読めず未取得） | https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100W38V.pdf | 工場：田原・岡山・九州・宇都宮。有報（2025年3月期）に「わが国最大の電炉メーカー」との自社記述（要約部分を含む資料） | 2026年3月期の状況 |
| 13 | 共英製鋼（`kyoei-steel`） | steelmaking | 電炉。鉄筋が中心 | 東証プライム | ○ | https://www.kyoeisteel.co.jp/ja/ir/library/individual_ir/main/01/teaserItems1/01/linkList/00/link/20260216.pdf | 国内4事業所（枚方・名古屋・関東・山口）、ベトナム・北米にも拠点。「鉄筋の国内シェアNo.1」は同社資料の記述 | 日本製鉄の出資比率（1982年の旧住友金属との資本提携の記載のみ） |
| 14 | 合同製鐵（`godo-steel`） | steelmaking | 電炉。線材・形鋼・棒鋼 | 未確認 | ○ | https://www.godo-steel.co.jp/ | 電気炉で鉄スクラップを再生。製造所は大阪・姫路・船橋 | 上場市場、株主 |
| 15 | 大阪製鐵（`osaka-steel`） | steelmaking | 日本製鉄の電炉中核子会社 | 東証スタンダード・福証 | ○ | https://www.osaka-seitetu.co.jp/company/outline/ ／ https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHWP.pdf | 工場：堺・西日本熊本・岸和田。親会社は日本製鉄。2026年3月31日の大株主表で日本製鉄55.58%（自己株式を除く比率。関係会社表の被所有割合は56.1%） | - |
| 16 | 大和工業（`yamato-kogyo`） | steelmaking | 電炉（個人運営サイトの分類のみ） | 未確認 | ×（robots.txtが読めず未取得） | https://the-shashi.com/companies/steel/ （個人運営。弱い出典） | 社名と電炉への分類だけ | **ほぼ全部未確認。**書く回で外してもよい |
| 17 | 中山製鋼所（`nakayama-steel`） | steelmaking | 同上 | 未確認 | ×（robots.txtが読めず未取得） | 同上 | 同上 | **ほぼ全部未確認。**書く回で外してもよい |
| 18 | 大同特殊鋼（`daido`） | steelmaking | 特殊鋼 | 未確認 | ○ | https://www.daido.co.jp/about/profile/index.html ／ https://www.logi-today.com/951640 | 特殊鋼鋼材、機能材料、自動車・産業機械部品など。2026年5月、東北特殊鋼のTOBを発表（買付期間5/18〜6/29の予定） | TOBの結果、上場市場、工場、製鋼方式 |
| 19 | 愛知製鋼（`aichi-steel`） | steelmaking | 特殊鋼・鍛造品 | 未確認 | ○ | https://www.aichi-steel.co.jp/about/company_profile/ ／ https://www.aichi-steel.co.jp/_assets/pdf/products/hagane_company/specialsteel_catalog.pdf | 鋼材・鍛造品などを製造。知多工場など。電気炉で製鋼（カタログは2012年発行と古い） | 上場市場、株主と比率 |
| 20 | 山陽特殊製鋼（`sanyo-special`） | steelmaking | 特殊鋼（軸受鋼が主力） | 2025年4月23日に東証プライム上場廃止（日本製鉄のTOB後）。M&A仲介会社のページが出典 | － | https://www.nihon-ma.co.jp/sector/jump.php?sct=g0220 ／ https://www.nihon-ma.co.jp/news/20260513_5401-65/ ／ https://www.logi-today.com/950298 | 日本製鉄の完全子会社。**2027年4月1日に日本製鉄が吸収合併する予定**（2026年5月13日発表） | 公式サイト |
| 21 | 三菱製鋼（`mitsubishi-steel`） | steelmaking | 特殊鋼 | 証券コード5632（上場市場は未確認） | － | https://jcr.co.jp/download/45572b3f3fc3770eb367d7bbb535233573735735ae3ada67fd/2505_KR_%E7%89%B9%E6%AE%8A%E9%8B%BC_jp.pdf | 格付会社の特殊鋼3社レポート（2025年5月）の対象 | 製品・工場。書く回で外してもよい |
| 22 | 丸一鋼管（`maruichi`） | processing | 鋼帯から溶接鋼管をつくる。表面処理鋼板も | 未確認 | ○ | https://www.maruichikokan.co.jp/company/trait/ | 普通鋼溶接鋼管、ステンレス鋼管、めっき鋼板。海外に関連会社 | 上場市場、国内工場、仕入先 |
| 23 | ヨドコウ（淀川製鋼所）（`yodoko`） | processing | 二次加工（個人運営サイトの「鋼管・線材・二次加工」分類のみ） | 証券コード5451（上場市場は未確認） | － | https://the-shashi.com/companies/steel/ ／ https://www.nihon-ma.co.jp/news/20261106_1-3953/ | 津熊鋼建の株式15%を取得する旨の記載 | **製品・工場は未確認。**書く回で外してもよい |
| 24 | 日鉄物産（`nippon-steel-trading`） | distribution | 日本製鉄グループの中核商社 | 非公開化。2023年4月に日本製鉄が子会社化・非公開化 | ○ | https://www.nst.nipponsteel.com/corporate/profile.html ／ https://www.nipponsteel.com/company/pdf/vision04.pdf | 日本製鉄の出資比率80%（統合報告書2025） | 残りの株主の現在の比率（2022年9月時点では三井物産が19.93%の第2位株主で、TOBに応募しない合意：https://www.nst.nipponsteel.com/news/assets/pdf/88aafc974291044157f2b3d646718a3b0c6d7baa.pdf） |
| 25 | JFE商事（`jfe-shoji`） | distribution | JFEグループの商社。鉄鋼製品・原材料の取引 | 上場の記載なし。体制図でJFEHDの下に100%（図の読み取り） | ○ | https://www.jfe-shoji.co.jp/corporate/profile/ ／ https://www.logi-today.com/1019202 | 子会社2社（鉄鋼建材・鋼管管材）を2027年4月1日に統合する予定（2026年11月6日発表） | 非上場化の経緯 |
| 26 | 神鋼商事（`shinsho`） | distribution | 鉄鋼・鉄鋼原料などの商社 | 東証プライム | ○ | https://www.shinsho.co.jp/info/about.html | ロゴに「KOBELCO 神戸製鋼グループ」 | 神戸製鋼所の出資比率 |
| 27 | 伊藤忠丸紅鉄鋼（`misi`） | distribution | 鉄鋼の専門商社 | 上場の記載なし | ○（英文ページ。基準日は2023年4月と古い） | https://www.benichu.com/en/corporate_en/organization_en/ | 株主は丸紅50%・伊藤忠商事50% | 日本語の会社概要ページ（`url` は開けたこの英文ページを使う） |
| 28 | メタルワン（`metal-one`） | distribution（material にも関与） | 鉄鋼の商社。コイルセンター事業、鉄スクラップも | 上場の記載なし | ○ | https://www.mtlo.co.jp/assets/document/summary_j.pdf ／ https://www.mtlo.co.jp/company/history/ | 株主は三菱商事と双日（比率の記載なし）。2003年発足。2026年4月に子会社2社が合併しMetal One Nexus発足 | 出資比率 |
| 29 | 阪和興業（`hanwa`） | distribution | 独立系の商社。鉄鋼・鉄鋼原料など | 東証プライム | ○ | https://www.hanwa.co.jp/company/outline.html ／ リスクモンスター | 鉄鋼流通では「独立系」の例に挙がる | - |

- 会社数：29社（既存ID再利用は nyk・mol・kline の3社）。情報が薄い16・17・21・23を外すと25社。
- 三菱商事・丸紅・双日は株主として note に書けば足り、会社としては足さない案。
- 名前だけ出た会社（一覧に入れない）：岡谷鋼機（独立系の例）、中部鋼鈑、東京鐵鋼、朝日工業。大阪製鐵のグループ会社「東京鋼鐵」と上場会社「東京鐵鋼（5445）」は字が違う。同じ会社かは照合していないので混同しない。
- Rio Tinto は2026年4月にNSユナイテッド海運と船2隻の輸送契約（https://www.logi-today.com/942118）があるが、積荷が鉄鉱石との明記がないので入れていない。
- コイルセンター専業の会社は、三井住友銀行資料に社名があるものの、系列との対応が読み取れず、個別には入れていない。
- support の候補：日本鉄鋼連盟（公式サイトは今回開いていないので `url` なし）。

## (c) 既存の業界とのつながり（deps.js 候補）

推奨は次の2本。

1. **`shipping`／`operator` → `steel`／`material`**
   - what 案：ばら積み船が、鉄鉱石や石炭を海外から製鉄所へ運ぶ。JFEスチールは日本郵船・川崎汽船・商船三井と鉄鋼原料船の長期輸送契約を結んだと発表した（2021年7月。LNG燃料船3隻を2024年初めから順次完成させる計画）。
   - 根拠：https://www.logi-today.com/445288 。補助：https://www.nipponsteel.com/company/publications/quarterly-nssmc/pdf/2013_5_002_10_15.pdf （旧新日鉄住金の大型鉱石専用船と商船三井・日本郵船の併記。2012年ごろの数字）。
   - 船の完成・就航は未確認。
2. **`steel`／`steelmaking` → `shipping`／`shipbuilding`**
   - what 案：製鉄会社が、船体に使う厚板などの鋼材を造船会社に供給する。JFEの国内出荷先のうち造船は14%（グループ報告書2024。グラフの年度は未確認）。
   - 根拠：https://www.jfe-holdings.co.jp/common/pdf/investor/library/group-report/2024/7.pdf ／ https://www.nipponsteel.com/product/plate/list/ships/ （造船用厚鋼板）。
   - 流通経路（直接か商社経由か）や、特定の造船会社との取引は未確認なので書かない。

線にしない候補：
- 鉄鋼 → 電力：神戸製鋼所の神戸発電所は関西電力への卸供給（社史。2002・2004年運転開始、15年間の全量卸供給という当初の枠組み https://www.kobelco.co.jp/120th/history/assets/pdf/progress/progress_3_3-2.pdf ）。日本製鉄の卸供給は2021年版ファクトブック（https://www.nipponsteel.com/factbook/12-01.html ）。鉄の流れではなく別事業で、現在の契約も未確認。書くなら会社の役割欄に時点つきで。
- 電力 → 鉄鋼：電炉は電気を使うが、特定の供給の流れを示す出典はない。
- 石油・データセンターとの線：出典なし。

## (d) 領域

`materials`（素材・化学）。`SCM_AREAS` の materials の `planned` にある「鉄鋼」は書く回で消す。

## (e) 止まるべき事情

なし。段は4、会社は25〜29社で、上限（段7以上・40社超）に当たらない。

## 書く回への注意・主な未確認点

- **時価総額（2026年10月30日終値）は今回調べていない。** `CLAUDE.md` 手順4は数値を載せる決まりだが、今の `data/oil.js`・`shipping.js`・`datacenter.js` は `showNumbers: false`。書く回は新しい検索を原則しないので、確認できない数値は載せず（`showNumbers: false`）、その旨をPR本文に書くのが安全。
- 古い資料：経産省（2021年12月、数字は2016〜2020年度）、三井住友銀行（2021年3月）。高炉の基数などは現状として書かない（2021年資料の「21基・12製鉄所」はその後の休止があり得る）。
- リスクモンスターの流通・用途の割合は年次の記載がない。使うなら出典名を添える。
- 日本の粗鋼生産は2014年111百万t→2024年84百万t（リスクモンスターが引く世界鉄鋼協会の数字）。
- 「発表・予定」のまま完了を確認していないもの：山陽特殊製鋼の吸収合併（2027年4月）、JFE商事子会社の統合（2027年4月）、大同特殊鋼の東北特殊鋼TOBの結果、JFE商事鉄鋼建材の津熊鋼建グループ化（2026年12月1日予定）。
- 公式サイトを開けなかったURL：東京製鐵の会社概要（ftp2.tokyosteel.co.jp）、大和工業、中山製鋼所（いずれもrobots.txtが読めず）。阪和興業の別のPDFと伊藤忠丸紅鉄鋼のニュースPDFも未取得。
