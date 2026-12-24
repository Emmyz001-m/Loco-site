import { api } from './client'
import type { Category, Product, ProductPage } from './types'
export const catalogApi = {
  categories: () => api<Category[]>('/categories'),
  products: (query: { categorySlug?: string; search?: string; take?: number; skip?: number } = {}) => {
    const params = new URLSearchParams()
    Object.entries(query).forEach(([key, value]) => value !== undefined && params.set(key, String(value)))
    return api<ProductPage>(`/products?${params}`)
  },
  product: (slug: string) => api<Product>(`/products/${encodeURIComponent(slug)}`),
  createCategory: (body: Partial<Category>) => api<Category>('/admin/categories', { method: 'POST', body: JSON.stringify(body) }),
  updateCategory: (id: string, body: Partial<Category>) => api<Category>(`/admin/categories/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  deleteCategory: (id: string) => api(`/admin/categories/${id}`, { method: 'DELETE' }),
  createProduct: (body: Record<string, unknown>) => api<Product>('/admin/products', { method: 'POST', body: JSON.stringify(body) }),
  updateProduct: (id: string, body: Record<string, unknown>) => api<Product>(`/admin/products/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  setProductActive: (id: string, isActive: boolean) => api<Product>(`/admin/products/${id}/active`, { method: 'PATCH', body: JSON.stringify({ isActive }) }),
  createVariant: (productId: string, body: Record<string, unknown>) => api<Variant>(`/admin/products/${productId}/variants`, { method: 'POST', body: JSON.stringify(body) }),
  updateVariant: (id: string, body: Record<string, unknown>) => api<Variant>(`/admin/variants/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  setPrice: (id: string, priceKobo: number) => api(`/admin/variants/${id}/price`, { method: 'PATCH', body: JSON.stringify({ priceKobo }) }),
  setStock: (id: string, stock: number) => api(`/admin/variants/${id}/stock`, { method: 'PATCH', body: JSON.stringify({ stock }) }),
  uploadImage: (id: string, file: File) => { const body = new FormData(); body.append('file', file); return api(`/admin/products/${id}/images`, { method: 'POST', body }) },
  addExternalImage: (id: string, body: { url: string; altText?: string }) => api(`/admin/products/${id}/images/url`, { method: 'POST', body: JSON.stringify(body) }),
  reorderImages: (id: string, imageIds: string[]) => api(`/admin/products/${id}/images/reorder`, { method: 'PATCH', body: JSON.stringify({ imageIds }) }),
  deleteImage: (id: string) => api(`/admin/images/${id}`, { method: 'DELETE' }),
}
import type { Variant } from './types'
