import React from "react";
import { Navigate } from "react-router-dom";
import { 
  Home, Building2, Package, Stethoscope, User, 
  LayoutDashboard, ClipboardList, TrendingUp, Settings, HelpCircle,
  BarChart3, Calendar as CalendarIcon, Clock, Users, Bell, Layers,
  Store, RotateCcw, ShieldAlert
} from "lucide-react";

// Top-level Pages
import CHome from "../pages/Client/Home.tsx";
import Products from "../pages/Client/CategoryProducts.tsx";
import ProductDetails from "../pages/Client/ProductDetail.tsx";
import Index from "../pages/Client/Index.tsx";
import Branches from "../pages/Client/Branches.tsx";
import Orders from "../pages/Client/Orders.tsx";
import Consult from "../pages/Client/Consult.tsx";
import Profile from "../pages/Client/Profile.tsx";
import MedicineDetail from "../pages/Client/MedicineDetail.tsx";
import OrderConfirmation from "../pages/Client/OrderConfirmation.tsx";
import Cart from "../pages/Client/Cart.tsx";
import PaymentMethod from "../pages/Client/PaymentMethod.tsx";
import EmergencyContact from "../pages/Client/EmergencyContact.tsx";
import TrackOrder from "../pages/Client/TrackOrder.tsx";
import OrderCompleted from "../pages/Client/OrderCompleted.tsx";
import Search from "../pages/Client/Search.tsx";
import Health from "../pages/Client/Health.tsx";
import DeliveryAddress from "../pages/Client/DeliveryAddress.tsx";
import AddressMapSelect from "../pages/Client/AddressMapSelect.tsx";
import AddressDetails from "../pages/Client/AddressDetails.tsx";
import CompleteProfile from "../pages/Client/CompleteProfile.tsx";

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

// Branch Dashboard
import BranchDashboardLayout from "../pages/BranchDashboard/Layout";
import BranchOverview from "../pages/BranchDashboard/Overview";
import BranchOrders from "../pages/BranchDashboard/Orders";
import BranchOrderDetail from "../pages/BranchDashboard/OrderDetailView";
import BranchInventory from "../pages/BranchDashboard/Inventory";
import BranchMedicineView from "../pages/BranchDashboard/MedicineProductFullView";
import BranchCategoryView from "../pages/BranchDashboard/CategoryManagement";
import BranchReports from "../pages/BranchDashboard/Reports";
import BranchSettings from "../pages/BranchDashboard/Settings";
import BranchLogin from "../pages/BranchDashboard/Login";
import BranchUsers from "../pages/BranchDashboard/Users.tsx";
import BranchPharmacies from "../pages/BranchDashboard/Pharmacies";
import BranchRefunds from "../pages/BranchDashboard/Refunds";
import BranchFraudDetection from "../pages/BranchDashboard/FraudDetection";
import BranchSupport from "../pages/BranchDashboard/Support";
import AddManager from "../pages/BranchDashboard/AddManager";
import AddPharmacy from "../pages/BranchDashboard/AddPharmacy";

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

// Rider Flow
import RiderDashboard from "../pages/Rider/RiderDashboard";
import RiderProfile from "../pages/Rider/RiderProfile";
import IncomingOrder from "../pages/Rider/IncomingOrder";
import OrderDetails from "../pages/Rider/OrderDetails";
import PickupNavigation from "../pages/Rider/PickupNavigation";
import PickupConfirmed from "../pages/Rider/PickupConfirmed";
import CustomerNavigation from "../pages/Rider/CustomerNavigation";
import OTPVerification from "../pages/Rider/OTPVerification";
import DeliverySuccess from "../pages/Rider/DeliverySuccess";

export interface SidebarConfig {
  label: string;
  icon?: React.ElementType;
  group?: "main" | "secondary";
  dashboardRole: "client" | "branch" | "doctor";
  order: number;
  badge?: number | string;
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
  
  { path: "/branch/login", element: <BranchLogin />, isPublic: true },

  // =====================
  // CLIENT ROUTES
  // =====================
  { 
    path: "/", 
    element: <CHome />, 
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Home", icon: Home, dashboardRole: "client", order: 1 }
  },
  { 
    path: "/branches", 
    element: <Branches />, 
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Branches", icon: Building2, dashboardRole: "client", order: 2 }
  },
  { 
    path: "/orders", 
    element: <Orders />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Orders", icon: Package, dashboardRole: "client", order: 3 }
  },
  { 
    path: "/consult", 
    element: <Consult />, 
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Consult", icon: Stethoscope, dashboardRole: "client", order: 4 }
  },
  { 
    path: "/profile", 
    element: <Profile />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
    sidebar: { label: "Profile", icon: User, dashboardRole: "client", order: 5 }
  },
  { 
    path: "/cart",
    element: <Cart />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  { 
    path: "/payment-method",
    element: <PaymentMethod />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/products/:category",
    element: <Products />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  { 
    path: "/medicine/:id",
    element: <MedicineDetail />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  { 
    path: "/product/:id",
    element: <ProductDetails />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  { 
    path: "/order-success",
    element: <OrderConfirmation />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/emergency-contact",
    element: <EmergencyContact />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/track-order",
    element: <TrackOrder />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/order-completed",
    element: <OrderCompleted />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },

  {
    path: "/search",
    element: <Search />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/health",
    element: <Health />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/delivery-address",
    element: <DeliveryAddress />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/delivery-address/map",
    element: <AddressMapSelect />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/delivery-address/form",
    element: <AddressDetails />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },
  {
    path: "/complete-profile",
    element: <CompleteProfile />,
    isPublic: false,
    allowedRoles: ["CLIENT", "SUPER_ADMIN"],
  },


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
  // BRANCH DASHBOARD
  // =====================
  {
    path: "/branch-dashboard",
    element: <BranchDashboardLayout />,
    allowedRoles: ["BRANCH_ADMIN", "BRANCH_STAFF", "CHAIN_ADMIN", "SUPER_ADMIN"],
    children: [
      { 
        path: "", 
        element: <BranchOverview />,
        sidebar: { label: "Dashboard", icon: LayoutDashboard, dashboardRole: "branch", group: "main", order: 1 }
      },
      { 
        path: "inventory", 
        element: <BranchInventory />,
        sidebar: { label: "Products", icon: Package, dashboardRole: "branch", group: "main", order: 2 }
      },
      { path: "inventory/categories", element: <BranchCategoryView /> },
      { path: "inventory/add", element: <Navigate to="/branch-dashboard/inventory/new?type=PRODUCT" replace /> },
      { path: "inventory/new", element: <BranchMedicineView /> },
      { path: "inventory/:id", element: <BranchMedicineView /> },
      { 
        path: "users", 
        element: <BranchUsers />,
        sidebar: { label: "Users", icon: Users, dashboardRole: "branch", group: "main", order: 3 }
      },
      { path: "managers/add", element: <AddManager /> },
      { path: "managers/:managerId/edit", element: <AddManager /> },
      { 
        path: "pharmacies", 
        element: <BranchPharmacies />,
        sidebar: { label: "Pharmacies", icon: Store, dashboardRole: "branch", group: "main", order: 4 }
      },
      { path: "pharmacies/add", element: <AddPharmacy /> },
      { path: "pharmacies/:pharmacyId/edit", element: <AddPharmacy /> },
      { 
        path: "orders", 
        element: <BranchOrders />,
        sidebar: { label: "Orders", icon: ClipboardList, dashboardRole: "branch", group: "main", order: 5 }
      },
      { path: "orders/:id", element: <BranchOrderDetail /> },
      { 
        path: "refunds", 
        element: <BranchRefunds />,
        sidebar: { label: "Refunds", icon: RotateCcw, dashboardRole: "branch", group: "main", order: 6 }
      },
      { 
        path: "fraud", 
        element: <BranchFraudDetection />,
        sidebar: { label: "Fraud Detection", icon: ShieldAlert, dashboardRole: "branch", group: "main", order: 7 }
      },
      { 
        path: "reports", 
        element: <BranchReports />,
        sidebar: { label: "Analytics", icon: TrendingUp, dashboardRole: "branch", group: "secondary", order: 8 }
      },
      { 
        path: "support",
        element: <BranchSupport />,
        sidebar: { label: "Support", icon: HelpCircle, dashboardRole: "branch", group: "secondary", order: 9 }
      },
      { 
        path: "settings", 
        element: <BranchSettings />,
        sidebar: { label: "Settings", icon: Settings, dashboardRole: "branch", group: "secondary", order: 10 }
      }
    ]
  },

  // =====================
  // RIDER FLOW
  // =====================
  { path: "/rider", element: <RiderDashboard />, allowedRoles: ["CLIENT","ADMIN","RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/profile", element: <RiderProfile />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/ledger", element: <RiderDashboard />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/order", element: <IncomingOrder />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/details", element: <OrderDetails />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/pickup", element: <PickupNavigation />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/pickup-confirm", element: <PickupConfirmed />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/customer", element: <CustomerNavigation />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/otp", element: <OTPVerification />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },
  { path: "/rider/success", element: <DeliverySuccess />, allowedRoles: ["RIDER", "DRIVER", "SUPER_ADMIN"] },

  // =====================
  // CATCH-ALL
  { path: "*", element: <NotFound />, isPublic: true }
];

/**
 * Utility to extract sidebar navigation links for a specific dashboard role
 */
export const getSidebarNavigation = (role: "client" | "branch" | "doctor") => {
  const links: { path: string; label: string; icon: React.ElementType; group: "main" | "secondary"; order: number; badge?: number | string }[] = [];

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
          group: route.sidebar.group || "main",
          order: route.sidebar.order,
          badge: route.sidebar.badge,
        });
      }

      if (route.children) {
        extractLinks(route.children, route.path);
      }
    });
  };

  extractLinks(APP_ROUTES);
  
  return links.sort((a, b) => a.order - b.order);
};
