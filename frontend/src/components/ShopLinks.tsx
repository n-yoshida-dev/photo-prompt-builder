import { amazonProductUrl } from '../affiliate/amazonUrl'
import {
  AMAZON_ASSOCIATE_TAG,
  AMAZON_DISCLAIMER,
  AMAZON_PRODUCT_BASE,
  type AmazonProduct,
} from '../data/amazonProducts'

type Props = {
  products: AmazonProduct[]
}

// 画面のいちばん下の「印刷して残すなら」。Amazon の商品へ文字のリンクだけを置く。
// Amazon の画像・スクリプトは読み込まない（開いただけで訪問が Amazon に伝わらないように。KNOWLEDGE.md 2026-10-29）
export function ShopLinks({ products }: Props) {
  return (
    <section className="shop" aria-labelledby="shop-heading">
      <h2 id="shop-heading" className="shop-heading">
        印刷して残すなら
      </h2>
      <ul className="shop-list">
        {products.map((product) => (
          <li key={product.asin}>
            <a
              className="shop-link"
              href={amazonProductUrl(AMAZON_PRODUCT_BASE, product.asin, AMAZON_ASSOCIATE_TAG)}
              target="_blank"
              rel="sponsored noopener noreferrer"
            >
              {product.name}
            </a>
            <span className="shop-note">{product.note}</span>
          </li>
        ))}
      </ul>
      <p className="shop-disclaimer">{AMAZON_DISCLAIMER}</p>
    </section>
  )
}
