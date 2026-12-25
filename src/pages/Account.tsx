import { FormEvent, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authApi } from "../lib/api/auth";
import { ordersApi } from "../lib/api/orders";
import type { Address, Order } from "../lib/api/types";
import { formatMoney } from "../components/ProductCard";
import { useAppDispatch, useAppSelector } from "../lib/stores/hooks";
import { logout } from "../lib/stores/auth";
import accountStyles from "../styles/Account.module.css";

const emptyAddress = { label: "", recipientName: "", phone: "", addressLine1: "", city: "", state: "", country: "Nigeria" };

export function Account() {
  const dispatch = useAppDispatch(); const navigate = useNavigate(); const user = useAppSelector((state) => state.auth.user);
  const [orders, setOrders] = useState<Order[]>([]); const [addresses, setAddresses] = useState<Address[]>([]); const [address, setAddress] = useState(emptyAddress); const [error, setError] = useState(""); const [saved, setSaved] = useState("");
  const load = () => Promise.all([ordersApi.list(), ordersApi.addresses()]).then(([nextOrders, nextAddresses]) => { setOrders(nextOrders); setAddresses(nextAddresses); }).catch((err) => setError(err.message));
  useEffect(() => { load(); }, []);
  const signOut = async () => { await authApi.logout(); dispatch(logout()); navigate("/"); };
  const addAddress = async (event: FormEvent) => { event.preventDefault(); try { await ordersApi.addAddress(address); setAddress(emptyAddress); setSaved("Address saved."); load(); } catch (err) { setError(err instanceof Error ? err.message : "Unable to save address"); } };
  const deleteAddress = async (id: string) => { await ordersApi.deleteAddress(id); load(); };
  const uploadProof = async (orderId: string, file?: File) => { if (!file) return; try { await ordersApi.uploadProof(orderId, file); setSaved("Payment proof uploaded."); load(); } catch (err) { setError(err instanceof Error ? err.message : "Unable to upload proof"); } };
  return <main className={`account-scope ${accountStyles.moduleAnchor}`}>
    <div className="account-container">
      <section className="account-intro"><p className="eyebrow">MY NAL ACCOUNT</p><h1>Your account.<br />Your experience.</h1><p>Manage your details, saved delivery addresses, and NAL orders.</p></section>
      <section className="account-card account-profile"><p className="eyebrow">MY NAL ACCOUNT</p><h2>Welcome, {user?.name?.split(" ")[0]}.</h2><p className="profile-description">You're signed in to your NAL account.</p><div className="profile-details"><div><span>Full name</span><strong>{user?.name || "—"}</strong></div><div><span>Email address</span><strong>{user?.email || "—"}</strong></div><div><span>Email status</span><strong>{user?.emailVerified ? "Verified" : "Not verified"}</strong></div></div><button className="submit-btn logout-btn" onClick={signOut}>Sign Out</button></section>
    </div>
    <div className="account-container account-secondary">
      <section className="account-card"><h2>Saved addresses</h2>{addresses.map((item) => <div className="profile-details" key={item.id}><div><span>{item.label}</span><strong>{item.recipientName}, {item.addressLine1}, {item.city}</strong><button className="text-button" onClick={() => deleteAddress(item.id)}>Remove</button></div></div>)}<form onSubmit={addAddress}>{(["label", "recipientName", "phone", "addressLine1", "city", "state"] as const).map((field) => <div key={field}><label htmlFor={`address-${field}`}>{field}</label><input id={`address-${field}`} placeholder={field} value={address[field]} onChange={(e) => setAddress({ ...address, [field]: e.target.value })} required /></div>)}<button className="submit-btn">Add address</button></form></section>
      <section className="account-card account-orders"><h2>Orders</h2>{error && <p className="form-message" role="alert">{error}</p>}{saved && <p className="form-message">{saved}</p>}{orders.length ? orders.map((order) => <div className="profile-details" key={order.id}><div><span>{order.status}</span><strong>{order.orderNumber} · {formatMoney(order.totalKobo)}</strong>{order.status === "PENDING" && <label>Upload payment proof<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => uploadProof(order.id, e.target.files?.[0])} /></label>}</div></div>) : <p className="profile-description">No orders yet.</p>}</section>
    </div>
  </main>;
}
