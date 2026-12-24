import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../api/types'
const authSlice = createSlice({ name: 'auth', initialState: { user: null as User | null, loading: true }, reducers: {
  setUser: (state, action: PayloadAction<User | null>) => { state.user = action.payload; state.loading = false },
  logout: (state) => { state.user = null; state.loading = false },
} })
export const { setUser, logout } = authSlice.actions
export default authSlice.reducer
