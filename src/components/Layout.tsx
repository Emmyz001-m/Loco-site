import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { BarChart3, LayoutDashboard, Mail, Menu, Package, Settings, ShoppingBag, Users, X } from "lucide-react";
import { useState } from "react";
import { useAppSelector } from "../lib/stores/hooks";
import siteStyles from "../styles/Site.module.css";
import "../styles/Admin.css";

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const count = useAppSelector((state) => state.cart.reduce((sum, item) => sum + item.quantity, 0));
  const total = useAppSelector((state) => state.cart.reduce((sum, item) => sum + item.priceKobo * item.quantity, 0));
  const user = useAppSelector((state) => state.auth.user);
  const showCartCount = location.pathname !== "/";
  return (
    <>
      <header className={`site-header ${siteStyles.moduleAnchor}`}>
        <Link className="brand" to="/"><img src="/images/nal-logo.jpg" alt="NOTAM A LIFESTYLE" /></Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        <nav className={`nav ${open ? "open" : ""}`}>
          <NavLink to="/">Home</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/manifesto">The NOTAM Manifesto</NavLink><NavLink to="/contact">Contact</NavLink>
          <NavLink className="sign-in-link" to={user ? "/account" : "/login"}>{user ? "My Account" : "Sign In"}</NavLink>
          <NavLink className="cart-link" to="/checkout">Cart{showCartCount && <span id="cart-count">{count}</span>}</NavLink>
        </nav>
      </header>
      <Outlet />
      <Link className="floating-cart" to="/checkout"><span className="floating-cart-icon">🛍</span><span className="floating-cart-details"><strong>YOUR CART</strong><small>{count} items · ₦{(total / 100).toLocaleString("en-NG", { maximumFractionDigits: 0 })}</small></span><span className="floating-cart-arrow">→</span></Link>
    </>
  );
}

export function Footer() {
  return <footer className="footer"><div><img src="/images/nal-logo.jpg" alt="NAL logo" className="footer-logo" /></div><div><p>© 2026 NOTAM A LIFESTYLE</p><p>All rights reserved.</p></div></footer>;
}

export function AdminLayout() {
  const user = useAppSelector((state) => state.auth.user);
  const displayName = user?.name || "Administrator";
  const roleLabel = user?.roles?.includes("ADMIN") || user?.role === "ADMIN" ? "Administrator" : user?.role || "Admin";
  const initials = displayName.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
  const navClass = "sidebar-link";
  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <Link className="sidebar-brand" to="/"><img src="/images/nal-logo.jpg" alt="NOTAM A LIFESTYLE" /></Link>
        <div className="sidebar-divider" />
        <p className="sidebar-label">MAIN MENU</p>
        <nav className="sidebar-nav">
          <NavLink className={navClass} to="/admin" end><LayoutDashboard size={18} aria-hidden="true" /><span>Dashboard</span></NavLink>
          <NavLink className={navClass} to="/admin/products"><Package size={18} aria-hidden="true" /><span>Products</span></NavLink>
          <NavLink className={navClass} to="/admin/customers"><Users size={18} aria-hidden="true" /><span>Customers</span></NavLink>
          <NavLink className={navClass} to="/admin/orders"><ShoppingBag size={18} aria-hidden="true" /><span>Orders</span></NavLink>
          <NavLink className={navClass} to="/admin/broadcasts"><Mail size={18} aria-hidden="true" /><span>Broadcasts</span></NavLink>
          <NavLink className={navClass} to="/admin/analytics"><BarChart3 size={18} aria-hidden="true" /><span>Analytics</span></NavLink>
        </nav>
        <p className="sidebar-label sidebar-label-spaced">PREFERENCES</p>
        <nav className="sidebar-nav"><NavLink className={navClass} to="/admin/settings"><Settings size={18} aria-hidden="true" /><span>Settings</span></NavLink></nav>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left"><button className="admin-menu-toggle" type="button" aria-label="Open menu"><Menu size={20} aria-hidden="true" /></button><div><h2>NAL Management</h2><p>ADMIN DASHBOARD</p></div></div>
          <div className="topbar-right"><div className="admin-user"><div className="admin-user-avatar">{initials || "A"}</div><div><strong>{displayName}</strong><small>{roleLabel}</small></div></div></div>
        </header>
        <section className="dashboard-body"><Outlet /><footer className="admin-footer"><span>© 2026 NOTAM A LIFESTYLE. All rights reserved.</span><span>ADMINISTRATION PANEL</span></footer></section>
      </main>
    </div>
  );
}

