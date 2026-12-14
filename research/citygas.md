# 調査メモ：都市ガス　id: `citygas`

調査日：2026-12-15（調べる回。データ・コードは未作成）。**状態：保留（出典を確認できた事実が少なすぎる）。このメモからは書かないこと。**

## なぜ保留か

この回は WebFetch を使わず WebSearch だけで調べる条件だった。今回の WebSearch は、ページの**見出しとURLしか返さず、本文の断片が出なかった**（約12回の検索すべて）。
そのため確認できたと言えるのは見出しに書いてあることだけで、段の説明も会社の役割も書けない。業界そのものの事情ではない。

再開するには、ページを開ける条件で調べ直す（下の出典候補URLを読む）。そのうえで `QUEUE.md` を「調査済み」にする。

## (a) 段の案（5段。**説明はどれも未確認の下書きで、出典なし**）

モノは「天然ガス（LNG・国産ガス）→ 都市ガス → 需要家」の1本の流れ。

| 段ID案 | 段の名前 | 説明（下書き・未確認） |
|---|---|---|
| supply | 原料の調達 | LNGの輸入と国産天然ガスの生産 |
| transport | LNG輸送 | LNG船で日本へ運ぶ |
| production | 受入・製造 | LNG基地で受け入れ、気化・熱量調整して都市ガスにする |
| pipeline | 導管 | ガス導管で需要地へ送る。大手は導管会社を分けている（社名の確認も未確認） |
| retail | 小売 | 家庭・業務・工場へ販売する |

## (b) 会社の候補（役割・段は案。**「確認できたこと」が「なし」の行は、社名も含めて出典で裏取りしていない**）

上場の状況と公式サイトを開けての確認は、**全社「未確認」**。「ID」は `companies.js` にある場合の既存ID。

| # | 会社 | ID | 段（案） | 検索結果で見えた公式URL | 出典URL | 確認できたこと（見出しの範囲） |
|---|---|---|---|---|---|---|
| 1 | 東京ガス | 新規 | supply・production・retail | https://www.tokyo-gas.co.jp/about/profile/index.html | https://www.lnews.jp/2024/03/q0305502.html | 商船三井と新造LNG船の長期定期用船契約を締結（見出し。掲載は2024年3月） |
| 2 | 大阪ガス | 新規 | supply・production・retail | 未確認 | https://www.nikkan.co.jp/articles/view/00762803 | LNG調達を扱う記事がある（内容は未確認） |
| 3 | 東邦ガス | 新規 | production・retail | https://www.tohogas.co.jp/corporate/company/overview/ | https://the-shashi.com/tse/9533/decisions/lng-conversion-1977/ | 知多LNG共同基地によるLNG導入（見出し。1977年の出来事） |
| 4 | 西部ガス | 新規 | production・retail | 未確認 | https://toshigas.tokyo/corporation/saibugas/ | 都市ガス会社である（民間の紹介サイトの見出し） |
| 5 | 北海道ガス | 新規 | retail | 未確認 | 未確認 | なし |
| 6 | 広島ガス | 新規 | retail | 未確認 | 未確認 | なし |
| 7 | 静岡ガス | 新規 | retail | 未確認 | 未確認 | なし |
| 8 | 京葉瓦斯 | 新規 | retail | 未確認 | 未確認 | なし |
| 9 | 北陸ガス | 新規 | retail | 未確認 | 未確認 | なし |
| 10 | 日本ガス（鹿児島などの同名会社に注意） | 新規 | retail | 未確認 | 未確認 | なし |
| 11 | 東京ガスネットワーク | 新規 | pipeline | 未確認 | 未確認 | なし |
| 12 | 大阪ガスネットワーク | 新規 | pipeline | 未確認 | 未確認 | なし |
| 13 | 東邦ガスネットワーク | 新規 | pipeline | 未確認 | 未確認 | なし |
| 14 | INPEX | `inpex` | supply・pipeline | https://www.inpex.com/assets/documents/business/project/naoetsu/naoetsu_LNG.pdf（直江津LNGの資料） | https://newswitch.jp/p/3438 ／ https://dempa-digital.com/?p=140064 | 天然ガス供給拡大で導管を延伸、北関東でパイプラインを増強（見出し。2020年前後以前の情報） |
| 15 | 石油資源開発 | 新規 | supply・pipeline | 未確認 | 未確認 | なし |
| 16 | JERA | `jera` | supply | 未確認 | https://www.nikkei.com/article/DGKKZO92331310R01C25A1EA5000/ | 長期でLNGを確保し、30年度までに契約を2割増やすと報じられた（見出し）。都市ガス会社との関係は未確認 |
| 17 | 三菱商事 | 新規 | supply | 未確認 | 未確認 | なし |
| 18 | 三井物産 | 新規 | supply | 未確認 | 未確認 | なし |
| 19 | 商船三井 | `mol` | transport | 未確認（今回は調べていない） | https://www.lnews.jp/2024/03/q0305502.html | 東京ガス向け新造LNG船の長期定期用船契約（見出し） |
| 20 | 日本郵船 | `nyk` | transport | 未確認 | 未確認 | なし |
| 21 | 川崎汽船 | `kline` | transport | 未確認 | 未確認 | なし |
| 22 | 愛知時計電機 | 新規 | 関連（ガスメーター） | 未確認 | https://www.meti.go.jp/policy/economy/hyojun/techno_infra/12_3-keiryouki/19_GasMeter1.htm | なし（ガスメーターに関する経産省ページ。社名の記載は未確認） |

## (c) `deps.js` の候補

| 線 | 根拠 | 状態 |
|---|---|---|
| shipping(operator) → citygas(transport)：LNG船がLNGを日本へ運ぶ | https://www.lnews.jp/2024/03/q0305502.html（商船三井と東京ガスの用船契約。見出し） | 候補として使える見込み。本文は未読 |
| citygas ↔ power：LNG基地・調達の共同利用、燃料の融通 | https://www.nikkei.com/article/DGXZQOUC246IJ0U6A320C2000000/（東京ガスがLNG余剰分を国内他社に融通も、という見出し） | 相手が電力会社かは未確認。今は書けない |

## (d) 領域

`energy`（エネルギー）。`SCM_AREAS` の energy の `planned` に「都市ガス」がある。

## (e) 止まるべき事情

- **出典が少なすぎる**（上記のとおり、検索が本文を返さなかったため）。
- 領域・規模の問題はなし（段は5、候補は22社）。

## 読むと裏取りできそうなページ（すべて本文は未読）

- 業界の構造：https://www.gas.or.jp/about/ ／ https://www.meti.go.jp/shingikai/enecho/denryoku_gas/jisedai_kiban/gas_business_wg/pdf/001_05_00.pdf ／ https://www.meti.go.jp/shingikai/enecho/denryoku_gas/jisedai_kiban/gas_business_wg/pdf/003_03_00.pdf
- 小売自由化：https://www.gas.or.jp/seido/jiyuka/ ／ https://www.jftc.go.jp/houdou/pressrelease/2019/jun/190628_gas/190628houkokusyo.pdf
- 事業者の一覧：https://www.gas.or.jp/jigyosya/ichiran/ ／ https://www.enecho.meti.go.jp/category/electricity_and_gas/gas/pdf/list_ichido.pdf（一般ガス導管） ／ https://www.enecho.meti.go.jp/category/electricity_and_gas/gas/pdf/list_seizo.pdf（ガス製造）

## WebSearchだけでは確認できなかった点

- 段の説明すべて（LNGの輸入比率、製造の工程、導管の分離、小売自由化の現状）
- 事業者数、都市ガスとLPガス・簡易ガスの違い
- 各社の役割、上場の状況、公式サイトを開けての確認
- 導管会社3社の社名と親会社との関係
- LNG基地の所在と運営会社
- 電力・海運とのつながりの中身
- 時価総額（2026年10月30日終値）
