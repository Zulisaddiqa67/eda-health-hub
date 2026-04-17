import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index.tsx";
import Pharmacies from "./pages/Pharmacies.tsx";
import Orders from "./pages/Orders.tsx";
import Consult from "./pages/Consult.tsx";
import Profile from "./pages/Profile.tsx";
import PharmacyDashboardLayout from "./pages/PharmacyDashboard/Layout.tsx";
import PharmacyOverview from "./pages/PharmacyDashboard/Overview.tsx";
import PharmacyOrders from "./pages/PharmacyDashboard/Orders.tsx";
import PharmacyOrderDetail from "./pages/PharmacyDashboard/OrderDetailView.tsx";
import PharmacyInventory from "./pages/PharmacyDashboard/Inventory.tsx";
import PharmacyMedicineView from "./pages/PharmacyDashboard/MedicineProductFullView.tsx";
import PharmacyReports from "./pages/PharmacyDashboard/Reports.tsx";
import PharmacySettings from "./pages/PharmacyDashboard/Settings.tsx";
import PharmacyLogin from "./pages/PharmacyDashboard/Login.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import MedicineDetail from "./pages/MedicineDetail.tsx";
import OrderConfirmation from "./pages/OrderConfirmation.tsx";
import DoctorSignup from "./pages/DoctorPortal/Signup.tsx";
import DoctorLogin from "./pages/DoctorPortal/Login.tsx";
import OnboardingWizard from "./pages/DoctorPortal/OnboardingWizard.tsx";
import DoctorDashboardLayout from "./pages/DoctorPortal/Dashboard/Layout.tsx";
import DoctorOverview from "./pages/DoctorPortal/Dashboard/Overview.tsx";
import DoctorSchedule from "./pages/DoctorPortal/Dashboard/Schedule.tsx";
import DoctorPatients from "./pages/DoctorPortal/Dashboard/Patients.tsx";
import DoctorNotifications from "./pages/DoctorPortal/Dashboard/Notifications.tsx";
import DoctorSettings from "./pages/DoctorPortal/Dashboard/Settings.tsx";
import NotFound from "./pages/NotFound.tsx";

import RoleRoute from "./components/RoleRoute";
import Unauthorized from "./pages/Unauthorized.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/unauthorized" element={<Unauthorized />} />
              
              {/* Doctor Portal - Auth */}
              <Route path="/doctor/login" element={<DoctorLogin />} />
              <Route path="/doctor/signup" element={<DoctorSignup />} />
              
              {/* Pharmacy - Auth */}
              <Route path="/pharmacy/login" element={<PharmacyLogin />} />

              {/* Protected Routes - Client Only */}
              <Route element={<RoleRoute allowedRoles={["CLIENT", "ADMIN"]} />}>
                <Route path="/" element={<Index />} />
                <Route path="/pharmacies" element={<Pharmacies />} />
                <Route path="/orders" element={<Orders />} />
                <Route path="/consult" element={<Consult />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/medicine/:id" element={<MedicineDetail />} />
                <Route path="/order-success" element={<OrderConfirmation />} />
              </Route>

              {/* Protected Routes - Doctor Only */}
              <Route element={<RoleRoute allowedRoles={["DOCTOR", "ADMIN"]} />}>
                <Route path="/doctor/onboarding" element={<OnboardingWizard />} />
                <Route path="/doctor/dashboard" element={<DoctorDashboardLayout />}>
                  <Route index element={<DoctorOverview />} />
                  <Route path="appointments" element={<DoctorOverview />} />
                  <Route path="schedule" element={<DoctorSchedule />} />
                  <Route path="patients" element={<DoctorPatients />} />
                  <Route path="notifications" element={<DoctorNotifications />} />
                  <Route path="settings" element={<DoctorSettings />} />
                </Route>
              </Route>

              {/* Protected Routes - Pharmacy Only */}
              <Route element={<RoleRoute allowedRoles={["PHARMACY", "ADMIN"]} />}>
                <Route path="/pharmacy-dashboard" element={<PharmacyDashboardLayout />}>
                  <Route index element={<PharmacyOverview />} />
                  <Route path="orders" element={<PharmacyOrders />} />
                  <Route path="orders/:id" element={<PharmacyOrderDetail />} />
                  <Route path="inventory" element={<PharmacyInventory />} />
                  <Route path="inventory/new" element={<PharmacyMedicineView />} />
                  <Route path="inventory/:id" element={<PharmacyMedicineView />} />
                  <Route path="reports" element={<PharmacyReports />} />
                  <Route path="settings" element={<PharmacySettings />} />
                  <Route path="support" element={<PharmacyOverview />} />
                </Route>
              </Route>

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
