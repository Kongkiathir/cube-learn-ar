import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/hooks/useAuth";
import PageTracker from "@/components/PageTracker";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import AccessibilityReport from "./pages/AccessibilityReport.tsx";
import AdminLogin from "./pages/AdminLogin.tsx";
import AdminDashboard from "./pages/AdminDashboard.tsx";
import AdminDebug from "./pages/AdminDebug.tsx";
import ContentEditor from "./pages/admin/ContentEditor.tsx";
import Review from "./pages/Review.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <PageTracker />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/accessibility-report" element={<AccessibilityReport />} />
            <Route path="/review" element={<Review />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/debug" element={<AdminDebug />} />
            <Route path="/admin/content" element={<ContentEditor />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
