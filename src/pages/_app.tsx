import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Layout from '@/components/Layout'
import 'antd/dist/reset.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import { Suspense } from 'react'
import FallbackSuspense from '../components/FallbackSuspense'
import FallbackError from '../components/FallbackError'
import { ErrorBoundary } from 'react-error-boundary'
import { useRouter } from 'next/router'
import { UserProvider } from '@/contexts/useUserContext'

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1분
            retry: false,
          },
        },
      }),
  )

  const isLoginPage = router.pathname === '/' || router.pathname === '/login'

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<FallbackSuspense />}>
        <ErrorBoundary FallbackComponent={FallbackError}>
          <UserProvider>
            {isLoginPage ? (
              <Component {...pageProps} />
            ) : (
              <Layout>
                <Component {...pageProps} />
              </Layout>
            )}
          </UserProvider>
        </ErrorBoundary>
      </Suspense>
    </QueryClientProvider>
  )
}

export default MyApp
