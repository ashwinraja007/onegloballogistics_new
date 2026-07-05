
import { Suspense, lazy, Component, ReactNode } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { RouteSEO } from "@/components/common/RouteSEO";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "sonner";

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center flex-col gap-4 bg-gray-50">
          <img src="/ogl-logo.png" alt="OGL" className="h-16 w-auto" />
          <h2 className="text-xl font-semibold text-brand-navy">Something went wrong</h2>
          <p className="text-gray-500 text-sm">Please try refreshing the page.</p>
          <div className="flex gap-3">
            <button onClick={() => window.location.reload()}
              className="px-4 py-2 bg-brand-navy text-white rounded-lg text-sm hover:bg-brand-navy/90">
              Refresh Page
            </button>
            <button onClick={() => { localStorage.removeItem('ogl_site_content'); window.location.reload(); }}
              className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-100">
              Reset & Refresh
            </button>
          </div>
          <p className="text-xs text-gray-400">"Reset & Refresh" clears saved admin data (safe to use)</p>
        </div>
      );
    }
    return this.props.children;
  }
}

const queryClient = new QueryClient();

// Public pages
const Index = lazy(() => import("@/pages/Index"));
const About = lazy(() => import("@/pages/About"));
const Services = lazy(() => import("@/pages/Services"));
const Contact = lazy(() => import("@/pages/Contact"));
const Careers = lazy(() => import("@/pages/Careers"));
const GlobalPresence = lazy(() => import("@/pages/GlobalPresence"));
const PrivacyPolicyPage = lazy(() => import("@/pages/PrivacyPolicy"));
const TermsOfUsePage = lazy(() => import("@/pages/TermsOfUse"));
const NotFound = lazy(() => import("@/pages/NotFound"));

// Service detail pages
const AirFreight = lazy(() => import("@/pages/services/AirFreight"));
const OceanFreight = lazy(() => import("@/pages/services/OceanFreight"));
const Transportation = lazy(() => import("@/pages/services/Transportation"));
const CustomsClearance = lazy(() => import("@/pages/services/CustomsClearance"));
const Warehousing = lazy(() => import("@/pages/services/Warehousing"));
const ProjectLogistics = lazy(() => import("@/pages/services/ProjectLogistics"));
const ProjectCargo = lazy(() => import("@/pages/services/ProjectCargo"));
const ThreePL = lazy(() => import("@/pages/services/ThreePL"));
const FCL = lazy(() => import("@/pages/services/FCL"));
const LCL = lazy(() => import("@/pages/services/LCL"));
const LCLConsolidation = lazy(() => import("@/pages/services/LCLConsolidation"));
const CFS = lazy(() => import("@/pages/services/CFS"));
const LiquidTransportation = lazy(() => import("@/pages/services/LiquidTransportation"));

// Admin pages
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const AdminLayout = lazy(() => import("@/pages/AdminLayout"));
const AdminDashboard = lazy(() => import("@/pages/Dashboard"));
const ManageSection = lazy(() => import("@/pages/ManageSection"));
const DebugPage = lazy(() => import("@/pages/Debug"));

const LoadingComponent = () => (
  <div className="flex h-screen items-center justify-center">
    <Loader2 className="h-8 w-8 animate-spin text-brand-navy" />
  </div>
);

function App() {
  return (
    <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router>
          <RouteSEO />
          <ScrollToTop />
          <Suspense fallback={<LoadingComponent />}>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/global-presence" element={<GlobalPresence />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-of-use" element={<TermsOfUsePage />} />
              <Route path="/terms" element={<TermsOfUsePage />} />

              {/* Service Detail Routes */}
              <Route path="/services/air-freight" element={<AirFreight />} />
              <Route path="/services/sea-freight" element={<OceanFreight />} />
              <Route path="/services/ocean-freight" element={<OceanFreight />} />
              <Route path="/services/road-freight" element={<Transportation />} />
              <Route path="/services/transportation" element={<Transportation />} />
              <Route path="/services/customs-clearance" element={<CustomsClearance />} />
              <Route path="/services/warehousing" element={<Warehousing />} />
              <Route path="/services/project-logistics" element={<ProjectLogistics />} />
              <Route path="/services/project-cargo" element={<ProjectCargo />} />
              <Route path="/services/3pl" element={<ThreePL />} />
              <Route path="/services/fcl" element={<FCL />} />
              <Route path="/services/lcl" element={<LCL />} />
              <Route path="/services/lcl-consolidation" element={<LCLConsolidation />} />
              <Route path="/services/cfs" element={<CFS />} />
              <Route path="/services/liquid-transportation" element={<LiquidTransportation />} />

              {/* Admin Routes */}
              <Route path="/admin/login" element={<LoginPage />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="manage/:sectionName" element={<ManageSection />} />
              </Route>

              {/* Debug Route */}
              <Route path="/debug" element={<DebugPage />} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          <Toaster richColors />
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
