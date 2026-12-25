import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { catalogApi } from "../lib/api/catalog";
import type { Product, Variant } from "../lib/api/types";
import { formatMoney } from "../components/ProductCard";
import { useAppDispatch } from "../lib/stores/hooks";
import { add } from "../lib/stores/cart";

export function ProductPage() {
  const { slug = "" } = useParams(); const [product, setProduct] = useState<Product | null>(null); const [variant, setVariant] = useState<Variant | null>(null); const dispatch = useAppDispatch();
  useEffect(() => { catalogApi.product(slug).then((item) => { setProduct(item); setVariant(item.variants?.[0] || null); }).catch(() => setProduct(null)); }, [slug]);
  if (!product) return <main className="state-message">Product not found.</main>;
  const image = product.images?.[0]?.url || "/images/pic1.jpeg";
  return <main><section className="product-detail section"><div className="product-detail-image" style={{ backgroundImage: `url("${image}")` }} /><div className="product-detail-info"><p className="eyebrow">{product.category?.name || "NAL COLLECTION"}</p><h1>{product.name}</h1><p className="product-price">{formatMoney(variant?.priceKobo || 0)}</p><p>{product.description}</p><p className="eyebrow" style={{ marginTop: 30 }}>SELECT SIZE</p><div className="size-selector">{product.variants.map((item) => <button key={item.id} type="button" className={`size-button ${variant?.id === item.id ? "selected" : ""}`} onClick={() => setVariant(item)} disabled={!item.inStock}>{item.size || item.color || item.sku}</button>)}</div><button className="btn btn-dark" disabled={!variant?.inStock} onClick={() => variant && dispatch(add({ variantId: variant.id, productSlug: product.slug, name: product.name, size: variant.size, color: variant.color, priceKobo: variant.priceKobo, image, quantity: 1 }))}>{variant?.inStock ? "Add to Cart" : "Out of stock"}</button></div></section></main>;
}
