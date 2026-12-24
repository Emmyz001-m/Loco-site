import { Link } from 'react-router-dom'
import { useProductsQuery } from '../lib/api/server-api'
import { ProductCard } from '../components/ProductCard'

const categories = [
  ['01', 'THE STATEMENTS', 'Bold apparel, outerwear, and distinct wearable pieces crafted for presence.', 'statements', 'Shop Statements →'],
  ['02', 'ACTIVE WEARS', 'Mindful sets and flexible essentials engineered for yoga, recovery, and daily flow.', 'active', 'Shop Active →'],
  ['03', 'SPORT WEARS', 'Technical performance gear and bold training silhouettes built for power and speed.', 'sport', 'Shop Sport →'],
  ['04', 'CASUAL WEAR', 'Premium round-neck tees and elevated everyday essentials designed for effortless comfort.', 'casual', 'Shop Essentials →'],
]

export function Home() {
  const { data, isLoading, isError } = useProductsQuery({ take: 4 }); const products = data?.items || []
  return <><main><section className="hero"><div className="hero-overlay" /><div className="hero-content"><p className="eyebrow">NOTAM A LIFESTYLE</p><h1>WELCOME<br />TO THE CLUB</h1><p>Bridging the gap between corporate and casual dressing.</p><div className="hero-actions"><Link to="/shop" className="btn btn-dark">Explore the Drops</Link><Link to="/manifesto" className="btn btn-light">About the Club</Link></div></div></section><section className="section categories"><div className="section-heading"><p className="eyebrow">THE COLLECTION</p><h2>Dress the life you already live.</h2></div><div className="category-grid">{categories.map(([number, title, description, slug, action]) => <Link className="category-card" to={`/shop?category=${slug}`} key={slug}><div className={`category-image image-${slug}`} /><div className="category-copy"><span>{number}</span><h3>{title}</h3><p>{description}</p><strong>{action}</strong></div></Link>)}</div></section><section className="section featured"><div className="section-heading split"><div><p className="eyebrow">FEATURED DROPS</p><h2>Pieces worth making yours.</h2></div><Link to="/shop" className="text-link">View all pieces →</Link></div>{isLoading && <p className="state-message">Loading the latest drops…</p>}{isError && <p className="form-error">The catalog is temporarily unavailable.</p>}<div className="product-grid">{products.map((product, index) => <ProductCard key={product.id} product={product} fallbackIndex={index + 1} />)}</div></section><section className="bespoke-section"><div className="bespoke-carousel"><img src="/images/bespoke1.jpeg" alt="NAL bespoke" /></div><div className="bespoke-content"><p className="eyebrow">THE NAL ATELIER · CUSTOM CREATIONS</p><h2>BESPOKE<br />BY NAL.</h2><h3>Made for you. Defined by you.</h3><p className="bespoke-description">Not every piece has to come off a rack. Some are created around you, your taste and your vision.</p><Link to="/contact" className="bespoke-btn">REQUEST A CUSTOM PIECE →</Link></div></section></main></>
}
