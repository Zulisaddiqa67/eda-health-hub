import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Pharmacies from "./pages/Pharmacies.tsx";
import Orders from "./pages/Orders.tsx";
import Consult from "./pages/Consult.tsx";
import Profile from "./pages/Profile.tsx";
import PharmacyDashboard from "./pages/PharmacyDashboard.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/pharmacies" element={<Pharmacies />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/consult" element={<Consult />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/pharmacy-dashboard" element={<PharmacyDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
