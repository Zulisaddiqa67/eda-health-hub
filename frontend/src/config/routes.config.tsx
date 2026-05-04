import React from "react";
import { 
  Home, Building2, Package, Stethoscope, User, 
  LayoutDashboard, ClipboardList, TrendingUp, Settings, HelpCircle,
  BarChart3, Calendar as CalendarIcon, Clock, Users, Bell, Layers
} from "lucide-react";

// Top-level Pages
import Index from "../pages/Index";
import Pharmacies from "../pages/Pharmacies";
import Orders from "../pages/Orders";
import Consult from "../pages/Consult";
import Profile from "../pages/Profile";
import MedicineDetail from "../pages/MedicineDetail";
import OrderConfirmation from "../pages/OrderConfirmation";

// Auth & Public
import Login from "../pages/Login";
import Register from "../pages/Register";
import VerifyOTP from "../pages/Auth/VerifyOTP";
import SetupPassword from "../pages/Auth/SetupPassword";
import RegistrationSuccess from "../pages/Auth/RegistrationSuccess";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ForgotVerifyOTP from "../pages/Auth/ForgotVerifyOTP";
import ResetPassword from "../pages/Auth/ResetPassword";
import ResetSuccess from "../pages/Auth/ResetSuccess";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";

// Pharmacy Dashboard
import PharmacyDashboardLayout from "../pages/PharmacyDashboard/Layout";
import PharmacyOverview from "../pages/PharmacyDashboard/Overview";
import PharmacyOrders from "../pages/PharmacyDashboard/Orders";
import PharmacyOrderDetail from "../pages/PharmacyDashboard/OrderDetailView";
import PharmacyInventory from "../pages/PharmacyDashboard/Inventory";
import PharmacyMedicineView from "../pages/PharmacyDashboard/MedicineProductFullView";
import PharmacyCategoryView from "../pages/PharmacyDashboard/CategoryManagement";
import AddInventorySelection from "../pages/PharmacyDashboard/AddInventorySelection";
import PharmacyReports from "../pages/PharmacyDashboard/Reports";
import PharmacySettings from "../pages/PharmacyDashboard/Settings";
import PharmacyLogin from "../pages/PharmacyDashboard/Login";

// Doctor Portal
import DoctorSignup from "../pages/DoctorPortal/Signup";
import DoctorLogin from "../pages/DoctorPortal/Login";
import OnboardingWizard from "../pages/DoctorPortal/OnboardingWizard";
import DoctorDashboardLayout from "../pages/DoctorPortal/Dashboard/Layout";
import DoctorOverview from "../pages/DoctorPortal/Dashboard/Overview";
import DoctorSchedule from "../pages/DoctorPortal/Dashboard/Schedule";
import DoctorPatients from "../pages/DoctorPortal/Dashboard/Patients";
import DoctorNotifications from "../pages/DoctorPortal/Dashboard/Notifications";
import DoctorSettings from "../pages/DoctorPortal/Dashboard/Settings";

export interface SidebarConfig {
  label: string;
  icon?: React.ElementType;
  group?: "main" | "secondary";
  dashboardRole: "client" | "pharmacy" | "doctor";
  order: number;
}

export interface AppRoute {
  path: string;
  element: React.ReactNode;
  isPublic?: boolean;
  allowedRoles?: string[];
  sidebar?: SidebarConfig;
  children?: AppRoute[];
}

export const APP_ROUTES: AppRoute[] = [
  // =====================
  // PUBLIC ROUTES
  // =====================
  { path: "/login", element: <Login />, isPublic: true },
  { path: "/register", element: <Register />, isPublic: true },
  { path: "/verify-otp", element: <VerifyOTP />, isPublic: true },
  { path: "/setup-password", element: <SetupPassword />, isPublic: true },
  { path: "/registration-success", element: <RegistrationSuccess />, isPublic: true },
  { path: "/forgot-password", element: <ForgotPassword />, isPublic: true },
  { path: "/forgot-password-otp", element: <ForgotVerifyOTP />, isPublic: true },
  { path: "/reset-password", element: <ResetPassword />, isPublic: true },
  { path: "/reset-success", element: <ResetSuccess />, isPublic: true },
  { path: "/unauthorized", element: <Unauthorized />, isPublic: true },
  
  { path: "/doctor/login", element: <DoctorLogin />, isPublic: true },
  { path: "/doctor/signup", element: <DoctorSignup />, isPublic: true },
  
  { path: "/pharmacy/login", element: <PharmacyLogin />, isPublic: true },

  // =====================
  // CLIENT ROUTES
  // =====================
  { 
    path: "/", 
    element: <Index />, 
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Home", icon: Home, dashboardRole: "client", order: 1 }
  },
  { 
    path: "/pharmacies", 
    element: <Pharmacies />, 
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Pharmacies", icon: Building2, dashboardRole: "client", order: 2 }
  },
  { 
    path: "/orders", 
    element: <Orders />, 
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Orders", icon: Package, dashboardRole: "client", order: 3 }
  },
  { 
    path: "/consult", 
    element: <Consult />, 
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Consult", icon: Stethoscope, dashboardRole: "client", order: 4 }
  },
  { 
    path: "/profile", 
    element: <Profile />, 
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Profile", icon: User, dashboardRole: "client", order: 5 }
  },
  { path: "/medicine/:id", element: <MedicineDetail />, allowedRoles: ["CLIENT", "SUPER_ADMIN"] },
  { path: "/order-success", element: <OrderConfirmation />, allowedRoles: ["CLIENT", "SUPER_ADMIN"] },

  // =====================
  // DOCTOR PORTAL
  // =====================
  { path: "/doctor/onboarding", element: <OnboardingWizard />, allowedRoles: ["DOCTOR", "SUPER_ADMIN"] },
  {
    path: "/doctor/dashboard",
    element: <DoctorDashboardLayout />,
    allowedRoles: ["DOCTOR", "SUPER_ADMIN"],
    children: [
      { 
        path: "", 
        element: <DoctorOverview />,
        sidebar: { label: "Overview", icon: BarChart3, dashboardRole: "doctor", order: 1 }
      },
      { 
        path: "appointments", 
        element: <DoctorOverview />,
        sidebar: { label: "Appointments", icon: CalendarIcon, dashboardRole: "doctor", order: 2 }
      },
      { 
        path: "patients", 
        element: <DoctorPatients />,
        sidebar: { label: "My Patients", icon: Users, dashboardRole: "doctor", order: 3 }
      },
      { 
        path: "schedule", 
        element: <DoctorSchedule />,
        sidebar: { label: "Schedule", icon: Clock, dashboardRole: "doctor", order: 4 }
      },
      { 
        path: "notifications", 
        element: <DoctorNotifications />,
        sidebar: { label: "Notifications", icon: Bell, dashboardRole: "doctor", order: 5 }
      },
      { 
        path: "settings", 
        element: <DoctorSettings />,
        sidebar: { label: "Practice Settings", icon: Settings, dashboardRole: "doctor", order: 6 }
      }
    ]
  },

  // =====================
  // PHARMACY DASHBOARD
  // =====================
  {
    path: "/pharmacy-dashboard",
    element: <PharmacyDashboardLayout />,
    allowedRoles: ["PHARMACY_ADMIN", "PHARMACY_STAFF", "CHAIN_ADMIN", "SUPER_ADMIN"],
    children: [
      { 
        path: "", 
        element: <PharmacyOverview />,
        sidebar: { label: "Dashboard", icon: LayoutDashboard, dashboardRole: "pharmacy", group: "main", order: 1 }
      },
      { 
        path: "orders", 
        element: <PharmacyOrders />,
        sidebar: { label: "Orders", icon: ClipboardList, dashboardRole: "pharmacy", group: "main", order: 2 }
      },
      { path: "orders/:id", element: <PharmacyOrderDetail /> },
      { 
        path: "inventory", 
        element: <PharmacyInventory />,
        sidebar: { label: "Inventory", icon: Package, dashboardRole: "pharmacy", group: "main", order: 3 }
      },
      { 
        path: "inventory/categories", 
        element: <PharmacyCategoryView />,
        sidebar: { label: "Categories", icon: Layers, dashboardRole: "pharmacy", group: "main", order: 3.5 }
      },
      { path: "inventory/add", element: <AddInventorySelection /> },
      { path: "inventory/new", element: <PharmacyMedicineView /> },
      { path: "inventory/:id", element: <PharmacyMedicineView /> },
      { 
        path: "reports", 
        element: <PharmacyReports />,
        sidebar: { label: "Analytics", icon: TrendingUp, dashboardRole: "pharmacy", group: "main", order: 4 }
      },
      { 
        path: "settings", 
        element: <PharmacySettings />,
        sidebar: { label: "Settings", icon: Settings, dashboardRole: "pharmacy", group: "secondary", order: 5 }
      },
      { 
        path: "support", 
        element: <PharmacyOverview />, // Fallback to overview as per original App.tsx
        sidebar: { label: "Support", icon: HelpCircle, dashboardRole: "pharmacy", group: "secondary", order: 6 }
      }
    ]
  },

  // =====================
  // CATCH-ALL
  // =====================
  { path: "*", element: <NotFound />, isPublic: true }
];

/**
 * Utility to extract sidebar navigation links for a specific dashboard role
 */
export const getSidebarNavigation = (role: "client" | "pharmacy" | "doctor") => {
  const links: { path: string; label: string; icon: React.ElementType; group: "main" | "secondary" }[] = [];

  const extractLinks = (routes: AppRoute[], parentPath: string = "") => {
    routes.forEach(route => {
      const fullPath = parentPath 
        ? `${parentPath}${route.path ? `/${route.path}` : ""}`
        : route.path;

      if (route.sidebar && route.sidebar.dashboardRole === role) {
        links.push({
          path: fullPath,
          label: route.sidebar.label,
          icon: route.sidebar.icon!,
          group: route.sidebar.group || "main"
        });
      }

      if (route.children) {
        extractLinks(route.children, route.path);
      }
    });
  };

  extractLinks(APP_ROUTES);
  
  return links; // The order should naturally follow the config file order, or you can .sort() here.
};
