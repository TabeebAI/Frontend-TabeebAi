import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppThemeProvider } from "@repo/ui/theme";
import { ToasterProvider } from "@contexts/toaster/toasterProvidor";
import ErrorBoundary from "@components/feedback/ErrorBoundary";
import PageNotFound from "@pages/pageNotFound";

import "uno.css";
import "./index.css";
import App from "./App";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
    mutations: {
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <QueryClientProvider client={queryClient}>
    <ErrorBoundary fallback={<PageNotFound />}>
      <AppThemeProvider>
        <ToasterProvider>
          <App />
        </ToasterProvider>
      </AppThemeProvider>
    </ErrorBoundary>
  </QueryClientProvider>
);
