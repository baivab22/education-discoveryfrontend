import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import userReducer from './userSlice'

// Redux Persist evaluates this module during server rendering too. Keep server
// reads inert and use localStorage only in the browser to avoid SSR warnings.
const storage = {
  getItem: async (key) =>
    typeof window === 'undefined' ? null : window.localStorage.getItem(key),
  setItem: async (key, value) => {
    if (typeof window !== 'undefined') window.localStorage.setItem(key, value)
    return value
  },
  removeItem: async (key) => {
    if (typeof window !== 'undefined') window.localStorage.removeItem(key)
  }
}

// Persist configuration
const persistConfig = {
  key: 'root', // key for the localStorage key
  storage // storage engine
}
// Create a persisted reducer
const persistedReducer = persistReducer(persistConfig, userReducer)

// Configure the store with the persisted reducer
const appStore = configureStore({
  reducer: {
    user: persistedReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types from redux-persist
        ignoredActions: [
          'persist/PERSIST',
          'persist/REGISTER',
          'persist/REHYDRATE'
        ]
      }
    })
})

// Start persistence only in the browser. On the server, rehydration is a no-op
// and must never hold up SSR rendering.
export const persistor =
  typeof window !== 'undefined' ? persistStore(appStore) : null

export default appStore
