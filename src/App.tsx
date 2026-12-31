import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useAppDispatch } from "./lib/stores/hooks";
import { setUser } from "./lib/stores/auth";
import { authApi } from "./lib/api/auth";
import { SiteLayout, AdminLayout, Footer } from "./components/Layout";
import { RequireAuth } from "./components/RequireAuth";
import { Home } from "./pages/Home";
import { Shop } from "./pages/Shop";
import { ProductPage } from "./pages/Product";
import { AdminLogin, Login, Register, VerifyEmail } from "./pages/Auth";
import { Account } from "./pages/Account";
import { Checkout } from "./pages/Checkout";
import { Manifesto, Contact } from "./pages/Manifesto";
import {
  AdminDashboard,
  AdminProducts,
  AdminCustomers,
  AdminOrders,
  AdminBroadcasts,
  AdminAnalytics,
  AdminSettings,
} from "./pages/Admin";
function SessionLoader() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    authApi
      .me()
      .then((user) => dispatch(setUser(user)))
      .catch(() => dispatch(setUser(null)));
  }, [dispatch]);
  return null;
}
export default function App() {
  return (
    <BrowserRouter>
      <SessionLoader />
      <Routes>
        <Route
          element={
            <>
              <SiteLayout />
              <Footer />
            </>
          }
        >
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/manifesto" element={<Manifesto />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route element={<RequireAuth />}>
            <Route path="/account" element={<Account />} />
            <Route path="/checkout" element={<Checkout />} />
          </Route>
        </Route>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route element={<RequireAuth role="ADMIN" loginPath="/admin/login" />}>
          <Route element={<AdminLayout />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/products" element={<AdminProducts />} />
            <Route path="/admin/customers" element={<AdminCustomers />} />
            <Route path="/admin/orders" element={<AdminOrders />} />
            <Route path="/admin/broadcasts" element={<AdminBroadcasts />} />
            <Route path="/admin/analytics" element={<AdminAnalytics />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
