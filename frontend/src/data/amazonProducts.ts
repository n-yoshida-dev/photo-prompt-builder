// 画面のいちばん下に置く Amazon の商品のマスタデータ（logs/decisions.md 2026-11-29「Amazon の商品 3 つと置き場所」）
// 商品の番号（ASIN）と在庫は 2026-11-29 に Amazon の商品ページで確かめた（KNOWLEDGE.md 2026-11-29）。
// 値段は変わるので画面に出さない。品切れ・終売になったら、ここの 1 件を差し替える

// 出典：Amazon アソシエイト・プログラム運営規約 5 節（https://affiliate.amazon.co.jp/help/operating/agreement 、2026-10-29 に確認）
// 「当サイト」は仮置きの名前（KNOWLEDGE.md 2026-11-29）
export const AMAZON_DISCLAIMER =
  'Amazonのアソシエイトとして、当サイトは適格販売により収入を得ています。'

// 紹介の印（アソシエイトのトラッキング ID）。writing の note と同じ印を使う（KNOWLEDGE.md 2026-11-29）
export const AMAZON_ASSOCIATE_TAG = 'kichiden-22'

// 商品ページの住所の元。/dp/<ASIN> の形だけを使う
export const AMAZON_PRODUCT_BASE = 'https://www.amazon.co.jp/dp/'

export type AmazonProduct = {
  asin: string // Amazon の商品の番号（10 字）
  name: string // リンクの文字に出す商品名
  note: string // 名前の下に出す、何に使う物かの一文
}

export const amazonProducts: AmazonProduct[] = [
  {
    asin: 'B0B5ZZPSDL',
    name: 'キヤノン SELPHY CP1500',
    note: '家で L 判に印刷できる写真プリンター',
  },
  {
    asin: 'B0DDPPW5VS',
    name: '富士フイルム instax mini Link3',
    note: 'スマホからチェキの大きさで印刷',
  },
  {
    asin: 'B075SSKJ76',
    name: 'ナカバヤシ フエルアルバム L サイズ 黒台紙',
    note: '印刷した写真を貼って残すアルバム',
  },
]
