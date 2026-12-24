import { Link } from 'react-router-dom'
import type { Product } from '../lib/api/types'
export const formatMoney = (kobo: number) => `₦${(kobo / 100).toLocaleString('en-NG', { maximumFractionDigits: 0 })}`
export function ProductCard({ product, fallbackIndex = 1 }: { product: Product; fallbackIndex?: number }) { const image = product.images?.[0]?.url || `/images/pic${Math.min(fallbackIndex, 6)}.jpeg`; return <article className="product-card"><Link to={`/product/${product.slug}`}><img src={image} alt={product.name} /><div className="product-card-copy"><h3>{product.name}</h3><p>{formatMoney(product.variants?.[0]?.priceKobo || 0)}</p></div></Link></article> }
