import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import RoleRoute from "./components/RoleRoute";

// Import the centralized routing configuration
import { APP_ROUTES, AppRoute } from "./config/routes.config";

const queryClient = new QueryClient();

// Helper to recursively render routes
const renderRoutes = (routes: AppRoute[]) => {
  return routes.map((route, index) => {
    
    // Create the base route
    const baseRoute = route.children ? (
      <Route key={index} path={route.path} element={route.element}>
        {renderRoutes(route.children)}
      </Route>
    ) : (
      <Route key={index} path={route.path} element={route.element} />
    );

    // If the route doesn't specify allowed roles, assume it's public or protected by its parent
    if (route.isPublic || !route.allowedRoles || route.allowedRoles.length === 0) {
      return baseRoute;
    }

    // Wrap in RoleRoute if specific roles are required
    return (
      <Route key={`role-${index}`} element={<RoleRoute allowedRoles={route.allowedRoles} />}>
        {baseRoute}
      </Route>
    );
  });
};

import { LanguageProvider } from "./context/LanguageContext";

const App = () => (
  <LanguageProvider>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                {renderRoutes(APP_ROUTES)}
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  </LanguageProvider>
);

export default App;
