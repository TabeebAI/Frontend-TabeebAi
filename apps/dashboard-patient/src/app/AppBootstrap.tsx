import React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { RouterProvider } from "react-router-dom";
import { router } from "@app/router";
import { ErrorBoundary } from "@app/providers/ErrorBoundary";
import { ThemeProvider } from "@app/providers/ThemeProvider";

export default function AppBootstrap() {
  const [queryClient] = React.useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
          },
          mutations: {
            retry: 1,
          },
        },
      })
  );

  return (
    <React.StrictMode>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider>
            <RouterProvider router={router} />
          </ThemeProvider>
          <Toaster position="top-right" />
        </QueryClientProvider>
      </ErrorBoundary>
    </React.StrictMode>
  );
}
