import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

interface RoleRouteProps {
  allowedRoles: string[];
}

const RoleRoute: React.FC<RoleRouteProps> = ({ allowedRoles }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  const normalizedRole = user.role?.replace("ROLE_", "") || "";

  if (!normalizedRole) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("tokenExpiry");
    return <Navigate to="/login" replace />;
  }

  const effectiveRole = normalizedRole === "DRIVER" ? "RIDER" : normalizedRole;

  if (!allowedRoles.includes(effectiveRole) && !allowedRoles.includes(normalizedRole) && !allowedRoles.includes(user.role)) {
    // Smart redirect based on actual user role
    // This prevents users from getting "stuck" on unauthorized screens if they visit the root URL `/`
    if (effectiveRole === "RIDER") {
      return <Navigate to="/rider" replace />;
    }
    if (normalizedRole.includes("BRANCH") || normalizedRole === "CHAIN_ADMIN") {
      return <Navigate to="/branch-dashboard" replace />;
    }
    if (normalizedRole === "DOCTOR") {
      return <Navigate to="/doctor/dashboard" replace />;
    }
    if (normalizedRole === "CLIENT" || normalizedRole === "USER") {
      return <Navigate to="/" replace />;
    }
    
    // Fallback if role is completely unknown
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;
