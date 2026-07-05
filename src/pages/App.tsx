import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { RouteSEO } from "@/components/common/RouteSEO";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
const queryClient = new QueryClient();

// Lazy load pages for better performance
const Index = lazy(() => import("@/pages/Index"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const ThreePL = lazy(() => import("@/pages/services/ThreePL"));
const Contact = lazy(() => import("@/pages/Contact"));
const Careers = lazy(() => import("@/pages/Careers"));
const GlobalPresence = lazy(() => import("@/pages/GlobalPresence"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfUsePage = lazy(() => import("@/pages/TermsOfUse"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// Admin pages
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const AdminLayout = lazy(() => import("@/pages/AdminLayout"));
const AdminDashboard = lazy(() => import("@/pages/Dashboard"));
const ManageAboutPage = lazy(() => import("@/pages/ManageAbout"));
const ManageServicesPage = lazy(() => import("@/pages/ManageServices"));

const LoadingComponent = () => (
  <div className="flex h-screen items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-brand-navy" />
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router>
          <RouteSEO />
          <Suspense fallback={<LoadingComponent />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/services/3pl" element={<ThreePL />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/global-presence" element={<GlobalPresence />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-use" element={<TermsOfUsePage />} />
    
              {/* Admin Routes */}
              <Route path="/admin/login" element={<LoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="manage-about" element={<ManageAboutPage />} />
                <Route path="manage-services" element={<ManageServicesPage />} />
              </Route>
    
              {/* 404 Not Found Route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;