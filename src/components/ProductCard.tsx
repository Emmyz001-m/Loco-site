import { Link } from 'react-router-dom'
import type { Product } from '../lib/api/types'

export const formatMoney = (kobo: number) => `₦${(kobo / 100).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`

export function ProductCard({ product, fallbackIndex = 1 }: { product: Product; fallbackIndex?: number }) {
  const image = product.images?.[0]?.url || `/images/pic${Math.min(fallbackIndex, 6)}.jpeg`
  return <article className="product-card"><Link to={`/product/${product.slug}`}><div className="product-image" role="img" aria-label={product.name} style={{ backgroundImage: `url("${image}")` }} /><div className="product-info"><h3>{product.name}</h3><div className="product-meta"><span>{product.category?.name || 'NAL collection'}</span><span>{formatMoney(product.variants?.[0]?.priceKobo || 0)}</span></div></div></Link></article>
}
