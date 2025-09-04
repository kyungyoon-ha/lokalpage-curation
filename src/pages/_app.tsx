import '../styles/globals.css'
import type { AppProps } from 'next/app'
import LayoutWorkspace from '@/components/LayoutWorkspace'
import 'antd/dist/reset.css'
import {
  QueryClient,
  QueryClientProvider,
  // QueryCache,
} from '@tanstack/react-query'
import { useState } from 'react'
import { Suspense } from 'react'
import FallbackSuspense from '../components/FallbackSuspense'
import FallbackError from '../components/FallbackError'
import { ErrorBoundary } from 'react-error-boundary'
import { useRouter } from 'next/router'
import { UserProvider } from '@/contexts/useUserContext'
// import { AxiosError } from 'axios'
import LayoutLogin from '@/components/LayoutLogin'
import LayoutDefault from '@/components/LayoutDefault'
import { message } from 'antd'

// message 설정
message.config({
  top: 100,
  duration: 3,
  maxCount: 3,
})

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
          // mutations: {
          //   onError: (error) => {
          //     const axiosError = error as AxiosError<Error>
          //     if (axiosError.response?.status === 401) {
          //       const currentUrl = encodeURIComponent(window.location.href)
          //       window.location.href = `/?redirect=${currentUrl}`
          //       localStorage.removeItem('authToken')
          //     }
          //   },
          // },
        },
        // queryCache: new QueryCache({
        //   onError: (error) => {
        //     const axiosError = error as AxiosError<Error>
        //     if (axiosError.response?.status === 401) {
        //       const currentUrl = encodeURIComponent(window.location.href)
        //       window.location.href = `/?redirect=${currentUrl}`
        //       localStorage.removeItem('authToken')
        //     }
        //   },
        // }),
      }),
  )

  const isLoginPage = router.pathname === '/' || router.pathname === '/login'
  const isWorkspaceRoute = router.pathname.startsWith('/workspace')
  const Layout = isLoginPage
    ? LayoutLogin
    : isWorkspaceRoute
      ? LayoutWorkspace
      : LayoutDefault

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<FallbackSuspense />}>
        <ErrorBoundary FallbackComponent={FallbackError}>
          <UserProvider>
            <Layout>
              <Component {...pageProps} />
            </Layout>
          </UserProvider>
        </ErrorBoundary>
      </Suspense>
    </QueryClientProvider>
  )
}

export default MyApp
