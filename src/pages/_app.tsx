import "../styles/globals.css";
import type { AppProps } from "next/app";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "antd/dist/reset.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Suspense } from "react";
import FallbackSuspense from "../components/FallbackSuspense";
import FallbackError from "../components/FallbackError";
import { ErrorBoundary } from "react-error-boundary";

function MyApp({ Component, pageProps }: AppProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1분
            retry: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<FallbackSuspense />}>
        <ErrorBoundary FallbackComponent={FallbackError}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            <Header />
            <div style={{ flex: 1 }}>
              <Component {...pageProps} />
            </div>
            <Footer />
          </div>
        </ErrorBoundary>
      </Suspense>
    </QueryClientProvider>
  );
}

export default MyApp;
