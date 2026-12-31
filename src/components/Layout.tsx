import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAppSelector } from "../lib/stores/hooks";
import siteStyles from "../styles/Site.module.css";
import adminStyles from "../styles/Admin.module.css";

export function SiteLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const count = useAppSelector((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0),
  );
  const total = useAppSelector((state) =>
    state.cart.reduce((sum, item) => sum + item.priceKobo * item.quantity, 0),
  );
  const user = useAppSelector((state) => state.auth.user);
  const showCartCount = location.pathname !== "/";
  return (
    <>
      <header className={`site-header ${siteStyles.moduleAnchor}`}>
        <Link className="brand" to="/">
          <img src="/images/nal-logo.jpg" alt="NOTAM A LIFESTYLE" />
        </Link>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav ${open ? "open" : ""}`}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/manifesto">The NOTAM Manifesto</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink className="sign-in-link" to={user ? "/account" : "/login"}>
            {user ? "My Account" : "Sign In"}
          </NavLink>
          <NavLink className="cart-link" to="/checkout">
            Cart
            {showCartCount && <span id="cart-count">{count}</span>}
          </NavLink>
        </nav>
      </header>
      <Outlet />
      <Link className="floating-cart" to="/checkout">
        <span className="floating-cart-icon">🛍</span>
        <span className="floating-cart-details">
          <strong>YOUR CART</strong>
          <small>
            {count} items · ₦
            {(total / 100).toLocaleString("en-NG", {
              maximumFractionDigits: 0,
            })}
          </small>
        </span>
        <span className="floating-cart-arrow">→</span>
      </Link>
    </>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <img
          src="/images/nal-logo.jpg"
          alt="NAL logo"
          className="footer-logo"
        />
        {/* <p>A lifestyle brand.</p> */}
      </div>
      <div>
        <p>© 2026 NOTAM A LIFESTYLE</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
}

export function AdminLayout() {
  return (
    <div className={`admin-layout ${adminStyles.moduleAnchor}`}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">N</div>
          <div>
            <h2>NAL</h2>
            <span>NOTAM A LIFESTYLE</span>
          </div>
        </div>
        <p className="nav-label">MAIN MENU</p>
        <nav className="navigation">
          <NavLink className="nav-link" to="/admin">
            ▦ <span>Dashboard</span>
          </NavLink>
          <NavLink className="nav-link" to="/admin/products">
            ◇ <span>Products</span>
          </NavLink>
          <NavLink className="nav-link" to="/admin/customers">
            ♙ <span>Customers</span>
          </NavLink>
          <NavLink className="nav-link" to="/admin/orders">
            ▤ <span>Orders</span>
          </NavLink>
          <NavLink className="nav-link" to="/admin/broadcasts">
            ✉ <span>Broadcasts</span>
          </NavLink>
          <NavLink className="nav-link" to="/admin/analytics">
            ▥ <span>Analytics</span>
          </NavLink>
        </nav>
        <p className="nav-label settings-label">PREFERENCES</p>
        <nav className="navigation">
          <NavLink className="nav-link" to="/admin/settings">
            ⚙ <span>Settings</span>
          </NavLink>
        </nav>
        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="avatar">A</div>
            <div className="profile-info">
              <strong>Admin</strong>
              <span>NAL Management</span>
            </div>
          </div>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="topbar-left">
            <button className="menu-toggle" type="button">
              ☰
            </button>
            <div>
              <h2>NAL Management</h2>
              <p>ADMIN DASHBOARD</p>
            </div>
          </div>
          <div className="topbar-right">
            <div className="topbar-admin">
              <div className="avatar">A</div>
              <div>
                <strong>Administrator</strong>
                <span>Admin account</span>
              </div>
            </div>
          </div>
        </header>
        <section className="dashboard-body">
          <Outlet />
          <footer className="admin-footer">
            <span>© 2026 NOTAM A LIFESTYLE. All rights reserved.</span>
            <span>ADMINISTRATION PANEL</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
