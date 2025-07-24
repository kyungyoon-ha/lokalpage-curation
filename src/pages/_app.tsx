import '../styles/globals.css'
import type { AppProps } from 'next/app'
import Layout from '@/components/Layout'
import 'antd/dist/reset.css'
import {
  QueryClient,
  QueryClientProvider,
  QueryCache,
} from '@tanstack/react-query'
import { useState } from 'react'
import { Suspense } from 'react'
import FallbackSuspense from '../components/FallbackSuspense'
import FallbackError from '../components/FallbackError'
import { ErrorBoundary } from 'react-error-boundary'
import { useRouter } from 'next/router'
import { UserProvider } from '@/contexts/useUserContext'
import { AxiosError } from 'axios'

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
          mutations: {
            onError: (error) => {
              const axiosError = error as AxiosError<Error>
              if (axiosError.response?.status === 401) {
                const currentUrl = encodeURIComponent(window.location.href)
                window.location.href = `/?redirect=${currentUrl}`
                localStorage.removeItem('authToken')
              }
            },
          },
        },
        queryCache: new QueryCache({
          onError: (error) => {
            const axiosError = error as AxiosError<Error>
            if (axiosError.response?.status === 401) {
              const currentUrl = encodeURIComponent(window.location.href)
              window.location.href = `/?redirect=${currentUrl}`
              localStorage.removeItem('authToken')
            }
          },
        }),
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
