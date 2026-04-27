import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface RoleRouteProps {
  allowedRoles: string[];
}

const RoleRoute: React.FC<RoleRouteProps> = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (!user || !allowedRoles.includes(user.role)) {
    // Smart redirect based on actual user role
    // This prevents users from getting "stuck" on unauthorized screens if they visit the root URL `/`
    if (user?.role?.includes("PHARMACY")) {
      return <Navigate to="/pharmacy-dashboard" replace />;
    }
    if (user?.role === "DOCTOR") {
      return <Navigate to="/doctor/dashboard" replace />;
    }
    if (user?.role === "CLIENT") {
      return <Navigate to="/" replace />;
    }
    
    // Fallback if role is completely unknown
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
