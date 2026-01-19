import { configureStore } from '@reduxjs/toolkit'
import authReducer from './slices/authSlice'
import policyReducer from './slices/policySlice'
import claimReducer from './slices/claimSlice'
import quoteReducer from './slices/quoteSlice'
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    policies: policyReducer,
    claims: claimReducer,
    quotes: quoteReducer,
    user: userReducer,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
