import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { API_BASE_URL } from './client'
import type { Address, Broadcast, Category, Customer, Order, Product, ProductPage, User } from './types'

const baseQuery = fetchBaseQuery({ baseUrl: API_BASE_URL, credentials: 'include' })

export const serverApi = createApi({
  reducerPath: 'serverApi',
  baseQuery,
  tagTypes: ['Auth', 'Category', 'Product', 'Order', 'Address', 'Customer', 'Broadcast', 'Analytics'],
  endpoints: (builder) => ({
    me: builder.query<User, void>({ query: () => '/auth/me', providesTags: ['Auth'] }),
    categories: builder.query<Category[], void>({ query: () => '/categories', providesTags: ['Category'] }),
    products: builder.query<ProductPage, Record<string, string | number | undefined>>({ query: (params) => ({ url: '/products', params }), providesTags: ['Product'] }),
    product: builder.query<Product, string>({ query: (slug) => `/products/${slug}`, providesTags: ['Product'] }),
    orders: builder.query<Order[], void>({ query: () => '/orders', providesTags: ['Order'] }),
    addresses: builder.query<Address[], void>({ query: () => '/addresses', providesTags: ['Address'] }),
    adminOrders: builder.query<{ items: Order[]; total: number }, string>({ query: (query) => `/admin/orders${query}`, providesTags: ['Order'] }),
    customers: builder.query<{ items: Customer[]; total: number }, string>({ query: (query) => `/admin/customers${query}`, providesTags: ['Customer'] }),
    broadcasts: builder.query<{ items: Broadcast[]; total: number }, void>({ query: () => '/broadcasts', providesTags: ['Broadcast'] }),
    analytics: builder.query<{ totalOrderValueKobo: number; verifiedRevenueKobo: number }, void>({ query: () => '/orders/analytics/summary', providesTags: ['Analytics'] }),
  }),
})

export const { useMeQuery, useCategoriesQuery, useProductsQuery, useProductQuery, useOrdersQuery, useAddressesQuery, useAdminOrdersQuery, useCustomersQuery, useBroadcastsQuery, useAnalyticsQuery } = serverApi
