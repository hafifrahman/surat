import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense, useState } from 'react'
import { HelmetProvider } from 'react-helmet-async'
import { BrowserRouter } from 'react-router'

import { ThemeProvider } from '@/components/ui/theme'
import { queryConfig } from '@/lib/react-query'

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: queryConfig,
      }),
  )

  return (
    <Suspense fallback={'Loading...'}>
      <BrowserRouter>
        <QueryClientProvider client={queryClient}>
          <HelmetProvider>
            <ThemeProvider>{children}</ThemeProvider>
          </HelmetProvider>
        </QueryClientProvider>
      </BrowserRouter>
    </Suspense>
  )
}
