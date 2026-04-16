import React from "react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { store } from "../store/store";
import { Toaster } from "sonner";

// Create a client
const queryClient = new QueryClient();

export function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster
          position="top-right"
          richColors
          closeButton
          theme="light"
          toastOptions={{
            style: {
              borderRadius: "12px",
              border: "1px solid #e2e8f0",
              padding: "16px",
            },
          }}
        />
      </QueryClientProvider>
    </Provider>
  );
}
