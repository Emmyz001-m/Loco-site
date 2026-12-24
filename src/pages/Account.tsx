import { FormEvent, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../lib/api/auth'
import { ordersApi } from '../lib/api/orders'
import type { Address, Order } from '../lib/api/types'
import { formatMoney } from '../components/ProductCard'
import { useAppDispatch, useAppSelector } from '../lib/stores/hooks'
import { logout } from '../lib/stores/auth'

const emptyAddress = { label: '', recipientName: '', phone: '', addressLine1: '', city: '', state: '', country: 'Nigeria' }

export function Account() {
  const dispatch = useAppDispatch(); const navigate = useNavigate(); const user = useAppSelector((state) => state.auth.user)
  const [orders, setOrders] = useState<Order[]>([]); const [addresses, setAddresses] = useState<Address[]>([]); const [address, setAddress] = useState(emptyAddress); const [error, setError] = useState(''); const [saved, setSaved] = useState('')
  const load = () => Promise.all([ordersApi.list(), ordersApi.addresses()]).then(([nextOrders, nextAddresses]) => { setOrders(nextOrders); setAddresses(nextAddresses) }).catch((err) => setError(err.message))
  useEffect(() => { load() }, [])
  const signOut = async () => { await authApi.logout(); dispatch(logout()); navigate('/') }
  const addAddress = async (event: FormEvent) => { event.preventDefault(); try { await ordersApi.addAddress(address); setAddress(emptyAddress); setSaved('Address saved.'); load() } catch (err) { setError(err instanceof Error ? err.message : 'Unable to save address') } }
  const deleteAddress = async (id: string) => { await ordersApi.deleteAddress(id); load() }
  const uploadProof = async (orderId: string, file?: File) => { if (!file) return; try { await ordersApi.uploadProof(orderId, file); setSaved('Payment proof uploaded.'); load() } catch (err) { setError(err instanceof Error ? err.message : 'Unable to upload proof') } }
  return <main><section className="page-hero"><p className="eyebrow">MY ACCOUNT</p><h1>WELCOME, {user?.name?.split(' ')[0]}</h1></section><section className="section account-grid">{error && <p className="form-error">{error}</p>}{saved && <p className="form-success">{saved}</p>}<div className="account-card"><h2>Profile</h2><p>{user?.email}</p><p>{user?.emailVerified ? 'Email verified' : 'Email not verified'}</p><button className="btn btn-light" onClick={signOut}>Sign out</button></div><div className="account-card"><h2>Saved addresses</h2>{addresses.map((item) => <div className="order-row" key={item.id}><span>{item.label}: {item.addressLine1}, {item.city}</span><button onClick={() => deleteAddress(item.id)}>Remove</button></div>)}<form onSubmit={addAddress} className="address-form">{(['label', 'recipientName', 'phone', 'addressLine1', 'city', 'state'] as const).map((field) => <input key={field} placeholder={field} value={address[field]} onChange={(event) => setAddress({ ...address, [field]: event.target.value })} required />)}<button className="btn btn-dark">Add address</button></form></div><div className="account-card account-orders"><h2>Orders</h2>{orders.length ? orders.map((order) => <div className="order-row order-row-wrap" key={order.id}><span><strong>{order.orderNumber}</strong><small>{order.status}</small></span><strong>{formatMoney(order.totalKobo)}</strong>{order.status === 'PENDING' && <label className="file-action">Upload payment proof<input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(event) => uploadProof(order.id, event.target.files?.[0])} /></label>}</div>) : <p>No orders yet.</p>}</div></section></main>
}
