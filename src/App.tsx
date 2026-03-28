import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Login from "./pages/Login.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import CategoryPage from "./pages/CategoryPage.tsx";
import GeneticVulnerabilityPage from "./pages/GeneticVulnerabilityPage.tsx";
import DiseaseDetailPage from "./pages/DiseaseDetailPage.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/genetic-vulnerability" element={<GeneticVulnerabilityPage />} />
          <Route path="/dashboard/genetic-vulnerability/:diseaseId" element={<DiseaseDetailPage />} />
          <Route path="/dashboard/:category" element={<CategoryPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
