import { api, idempotencyKey } from './client'
import type { Broadcast, Customer } from './types'
export const adminApi = {
  customers: (query = '') => api<{ items: Customer[]; total: number }>(`/admin/customers${query}`),
  customer: (id: string) => api<Customer>(`/admin/customers/${id}`),
  previewCount: (body: Record<string, unknown>) => api<{ count: number; summaryText: string }>('/broadcasts/preview-count', { method: 'POST', body: JSON.stringify(body) }),
  preview: (body: Record<string, unknown>) => api<{ subject: string; htmlPreview: string; textPreview: string; recipientCount: number }>('/broadcasts/preview', { method: 'POST', body: JSON.stringify(body) }),
  createBroadcast: (body: Record<string, unknown>) => api<Broadcast>('/broadcasts', { method: 'POST', headers: { 'Idempotency-Key': idempotencyKey() }, body: JSON.stringify(body) }),
  broadcasts: () => api<{ items: Broadcast[]; total: number }>('/broadcasts'),
  sendBroadcast: (id: string) => api(`/broadcasts/${id}/send`, { method: 'POST', headers: { 'Idempotency-Key': idempotencyKey() } }),
  updateBroadcast: (id: string, body: Record<string, unknown>) => api<Broadcast>(`/broadcasts/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteBroadcast: (id: string) => api(`/broadcasts/${id}`, { method: 'DELETE' }),
  sender: () => api<{ senderName?: string; senderEmail?: string }>('/settings/store/sender'),
  updateSender: (body: { senderName?: string; senderEmail?: string }) => api('/settings/store/sender', { method: 'PATCH', body: JSON.stringify(body) }),
}
