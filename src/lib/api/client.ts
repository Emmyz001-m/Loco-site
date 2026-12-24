export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api/v1').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(public status: number, public code?: string, message?: string) {
    super(message || code || `Request failed (${status})`)
  }
}

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')
  const isForm = options.body instanceof FormData
  if (options.body && !isForm) headers.set('Content-Type', 'application/json')
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
    credentials: 'include',
    body: isForm || typeof options.body !== 'object' || options.body === null
      ? options.body
      : JSON.stringify(options.body),
  })
  const text = await response.text()
  const data = text ? JSON.parse(text) : null
  if (!response.ok) {
    const body = data && typeof data === 'object' ? data : {}
    throw new ApiError(response.status, body.code, Array.isArray(body.message) ? body.message.join(', ') : body.message)
  }
  return data as T
}

export const idempotencyKey = () => crypto.randomUUID()
