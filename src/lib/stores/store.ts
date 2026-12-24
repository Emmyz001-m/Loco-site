import { configureStore } from '@reduxjs/toolkit'
import cart from './cart'
import auth from './auth'
import { serverApi } from '../api/server-api'
export const store = configureStore({
  reducer: { cart, auth, [serverApi.reducerPath]: serverApi.reducer },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(serverApi.middleware),
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
