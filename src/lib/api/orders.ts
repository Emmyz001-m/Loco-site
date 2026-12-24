import { api, idempotencyKey } from './client'
import type { Address, Order } from './types'
export const ordersApi = {
  list: () => api<Order[]>('/orders'),
  get: (id: string) => api<Order>(`/orders/${id}`),
  create: (body: { addressId?: string; items: { variantId: string; quantity: number }[] }) => api<Order>('/orders', { method: 'POST', headers: { 'Idempotency-Key': idempotencyKey() }, body: JSON.stringify(body) }),
  uploadProof: (id: string, file: File) => { const body = new FormData(); body.append('file', file); return api(`/orders/${id}/payment-proof`, { method: 'POST', body }) },
  addresses: () => api<Address[]>('/addresses'),
  addAddress: (body: Partial<Address>) => api<Address>('/addresses', { method: 'POST', body: JSON.stringify(body) }),
  updateAddress: (id: string, body: Partial<Address>) => api<Address>(`/addresses/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteAddress: (id: string) => api(`/addresses/${id}`, { method: 'DELETE' }),
  analytics: () => api<{ totalOrderValueKobo: number; verifiedRevenueKobo: number }>('/orders/analytics/summary'),
  adminOrders: (query = '') => api<{ items: Order[]; total: number }>(`/admin/orders${query}`),
  adminOrder: (id: string) => api<Order>(`/admin/orders/${id}`),
  updateStatus: (id: string, body: Record<string, unknown>) => api<Order>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify(body) }),
  reviewProof: (orderId: string, proofId: string, body: Record<string, unknown>) => api(`/admin/orders/${orderId}/payment-proofs/${proofId}`, { method: 'PATCH', body: JSON.stringify(body) }),
}
