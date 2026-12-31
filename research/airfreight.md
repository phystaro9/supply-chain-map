# 調査メモ：空運（航空貨物）　id案: `airfreight`（領域: logistics）

調査日：2027-01-01（調べる回）。**WebFetch を使えず、WebSearch だけで調べた。結果はタイトルとURLだけで本文の断片が付かず、ページの中身は一度も読んでいない。** 以下は「こういう資料がある」という出典候補の一覧で、業界の事実としては何も確認できていない。

## 判断：止まる（QUEUE.md を「保留」に）
CLAUDE.md「止まるとき」の「出典を確認できる事実が少なすぎて、段の説明が書けない」に当たる。業界の問題ではなく、検索だけという調べ方の限界。ページを読める回で、調べ直せば再開できる。

## 最初に決める点（QUEUEの指示）：旅客と貨物を分けるか
未確認。検索の結果からは判断できない。調べ直す回で、国交省の航空貨物の資料（下記）を読んで決める。

## 出典候補（開いていない。タイトル・URLのみ）
- 国交省 航空貨物のページ：https://www.mlit.go.jp/koku/koku_cargo_000010.html
- 国交省の資料PDF（内容未読）：https://www.mlit.go.jp/common/000011222.pdf ／ https://www.mlit.go.jp/common/000112312.pdf ／ https://www.mlit.go.jp/common/000026658.pdf ／ https://www.mlit.go.jp/common/000018979.pdf ／ https://www.mlit.go.jp/seisakutokatsu/freight/content/001902928.pdf
- DHLの航空貨物の流れの解説（タイトルから、航空貨物の出荷の工程を説明するページと思われる。未読）：https://www.dhl.com/jp-ja/home/global-forwarding/freight-forwarding-education-center/air-cargo-shipping-process.html
- 東京税関 成田空港・羽田空港貨物取扱量 2025年分（数字は未読）：https://www.customs.go.jp/tokyo/narita_haneda-cargo/narita_haneda-cargo2025.html
- 物流業界ニュース（フォワーダーに関する記事と思われる。未読）：https://www.logi-today.com/903666 ／ https://www.logi-today.com/815367
- 日本の貨物航空会社の解説記事（タイトルのみ：「日本の『貨物エアライン』実は結構あった?」）：https://trafficnews.jp/post/116150/2

## 会社（確認できたのは、検索語に入れた名前だけ。役割・上場状況・公式サイトはすべて未確認）
- 既存ID：`kwe`（近鉄エクスプレス）、`nx`（NIPPON EXPRESSホールディングス）。ほかに日本航空、ANAホールディングス、日本貨物航空、郵船ロジスティクスなどを検索語にしたが、本文を読んでいないため、段・役割は書かない。

## 段の案・既存業界とのつながり・領域
- 段の案：書けない（未確認）。流れの叩き台として、航空会社→フォワーダー→荷主、が考えられるが出典なし。
- つながり候補：海運・物流（フォワーダー）との関係。既存の `shipping` の logistics 段には `kwe`・`nx` が出ているため、会社の重なりで自動リンクされる可能性があるが、流れの出典は未確認。
- 領域：`logistics`（運輸・物流）。`planned` に「空運」がある。

## WebSearchだけでは確認できなかった点
- 航空貨物の流れ（貨物専用機／旅客機の腹、フォワーダー、上屋・ハンドリング、通関）と各段の説明
- 日本の航空貨物会社・フォワーダー・空港会社の顔ぶれ、役割、上場状況
- 旅客と貨物を分けるかの判断材料
- 成田・羽田の貨物量の数字（東京税関の資料は開いていない）
- 各社の公式サイトのURL（開いて確認できていないので書かない）
