import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAppSelector } from '../lib/stores/hooks'

export function SiteLayout() {
  const [open, setOpen] = useState(false); const location = useLocation(); const count = useAppSelector((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0)); const user = useAppSelector((state) => state.auth.user); const showCartCount = location.pathname !== '/'
  return <><header className="site-header"><Link className="brand" to="/"><img src="/images/nal-logo.jpg" alt="NOTAM A LIFESTYLE" /></Link><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button><nav className={`nav ${open ? 'open' : ''}`}><NavLink to="/">Home</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/manifesto">The NOTAM Manifesto</NavLink><NavLink to="/contact">Contact</NavLink><NavLink className="sign-in-link" to={user ? '/account' : '/login'}>{user ? 'My Account' : 'Sign In'}</NavLink><NavLink className="cart-link" to="/checkout"><ShoppingBag size={16} /><span>Cart</span>{showCartCount && <span id="cart-count">{count}</span>}</NavLink></nav></header><Outlet /></>
}

export function Footer() { return <footer className="footer"><p>© 2026 NOTAM A LIFESTYLE</p><p>A lifestyle brand.</p></footer> }

export function AdminLayout() { return <><header className="site-header admin-header"><Link className="brand" to="/admin"><img src="/images/nal-logo.jpg" alt="NAL Admin" /></Link><nav className="nav"><NavLink to="/admin">Dashboard</NavLink><NavLink to="/admin/products">Products</NavLink><NavLink to="/admin/customers">Customers</NavLink><NavLink to="/admin/orders">Orders</NavLink><NavLink to="/admin/broadcasts">Broadcasts</NavLink><NavLink to="/admin/settings">Settings</NavLink></nav></header><main className="admin-page"><Outlet /></main></> }
