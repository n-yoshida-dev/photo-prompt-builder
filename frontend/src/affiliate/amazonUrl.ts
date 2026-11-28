// Amazon の商品ページの住所を組み立てる純粋関数。React・DOM に依存しない

const ASIN_PATTERN = /^[A-Z0-9]{10}$/

// 商品の番号と紹介の印から、紹介の印つきの商品ページの住所を作る。番号や印の形が違えば止める（マスタデータの誤り）
export function amazonProductUrl(base: string, asin: string, tag: string): string {
  if (!ASIN_PATTERN.test(asin)) {
    throw new Error(
      `Amazon の商品の番号の形が違います：${asin}（src/data/amazonProducts.ts を確認してください）`,
    )
  }
  if (tag.trim() === '') {
    throw new Error('Amazon の紹介の印が空です（src/data/amazonProducts.ts を確認してください）')
  }
  const url = new URL(asin, base)
  url.searchParams.set('tag', tag)
  return url.toString()
}
