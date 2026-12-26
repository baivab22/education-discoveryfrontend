'use client'
import { useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { createQueryClient } from '@/config/reactQuery.config'

const ReactQueryContainer = ({ children }) => {
  // One QueryClient per browser session (never shared across SSR requests).
  const [queryClient] = useState(createQueryClient)

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

export default ReactQueryContainer
