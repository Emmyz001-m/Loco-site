import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
export type CartItem = { variantId: string; productSlug: string; name: string; size?: string | null; color?: string | null; priceKobo: number; image?: string; quantity: number }
const cartSlice = createSlice({ name: 'cart', initialState: [] as CartItem[], reducers: {
  add: (state, action: PayloadAction<CartItem>) => { const item = state.find((entry) => entry.variantId === action.payload.variantId); if (item) item.quantity += action.payload.quantity; else state.push(action.payload) },
  setQuantity: (state, action: PayloadAction<{ variantId: string; quantity: number }>) => { const item = state.find((entry) => entry.variantId === action.payload.variantId); if (item) item.quantity = action.payload.quantity },
  remove: (state, action: PayloadAction<string>) => state.filter((entry) => entry.variantId !== action.payload),
  clear: () => [],
} })
export const { add, setQuantity, remove, clear } = cartSlice.actions
export default cartSlice.reducer
