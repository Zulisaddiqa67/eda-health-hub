
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/PharmacyDashboard/Sidebar";
import { Header } from "@/components/PharmacyDashboard/Header";
import { DashboardProvider } from "@/context/DashboardContext";

const PharmacyDashboardLayout = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-8">
            <div className="max-w-[1600px] mx-auto">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default PharmacyDashboardLayout;
