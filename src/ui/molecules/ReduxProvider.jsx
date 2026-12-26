'use client'

import { Provider } from 'react-redux'
import appStore from '../../app/utils/appStore'

// Do not gate rendering behind redux-persist rehydration: PersistGate renders
// nothing during SSR and blocks first paint on every route until localStorage
// is read on the client. persistStore() rehydrates asynchronously in the
// background and components re-render naturally when REHYDRATE is dispatched.
export default function ReduxProvider({ children }) {
  return <Provider store={appStore}>{children}</Provider>
}
