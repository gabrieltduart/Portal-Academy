import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "@/App";
import "@/index.css";
import "@/styles/schoolai.css";
import "@/styles/profiles.css";
import "@/styles/profileOverlays.css";
import { Toaster } from "sonner";
import { AuthProvider } from "@/hooks/useAuth";
import PlatformBrandMetadata from "@/components/features/PlatformBrandMetadata";

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="academy-readable">
          <PlatformBrandMetadata />
          <AuthProvider><App /></AuthProvider>
          <Toaster position="top-right" />
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
