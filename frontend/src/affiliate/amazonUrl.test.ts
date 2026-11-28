import { describe, expect, it } from 'vitest'
import { AMAZON_ASSOCIATE_TAG, AMAZON_PRODUCT_BASE, amazonProducts } from '../data/amazonProducts'
import { amazonProductUrl } from './amazonUrl'

describe('amazonProductUrl', () => {
  it('writing の note と同じ /dp/<番号>?tag=<印> の形になる', () => {
    expect(amazonProductUrl('https://www.amazon.co.jp/dp/', 'B0B5ZZPSDL', 'kichiden-22')).toBe(
      'https://www.amazon.co.jp/dp/B0B5ZZPSDL?tag=kichiden-22',
    )
  })

  it('番号の形が違えば止める', () => {
    expect(() => amazonProductUrl(AMAZON_PRODUCT_BASE, 'b0b5zz', AMAZON_ASSOCIATE_TAG)).toThrow(
      /商品の番号/,
    )
  })

  it('印が空なら止める', () => {
    expect(() => amazonProductUrl(AMAZON_PRODUCT_BASE, 'B0B5ZZPSDL', ' ')).toThrow(/紹介の印/)
  })

  it('マスタデータの 3 件はどれも住所を作れ、番号が重ならない', () => {
    const urls = amazonProducts.map((p) =>
      amazonProductUrl(AMAZON_PRODUCT_BASE, p.asin, AMAZON_ASSOCIATE_TAG),
    )
    expect(urls).toHaveLength(3)
    expect(new Set(urls).size).toBe(3)
  })
})
