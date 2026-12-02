import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { PageTransition } from "@/components/motion/PageTransition";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Converter from "./pages/Converter";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import TimeInState from "./pages/TimeInState";
import US from "./pages/US";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/us" element={<Navigate to="/" replace />} />
        <Route
          path="/"
          element={
            <PageTransition>
              <US />
            </PageTransition>
          }
        />
        <Route
          path="/world"
          element={
            <PageTransition>
              <Index />
            </PageTransition>
          }
        />
        <Route
          path="/converter"
          element={
            <PageTransition>
              <ConverterWrapper />
            </PageTransition>
          }
        />
        <Route
          path="/time-in/:state"
          element={
            <PageTransition>
              <TimeInState />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition>
              <NotFound />
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
}

function ConverterWrapper() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="container max-w-7xl mx-auto px-4 py-8">
        <Converter />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;
