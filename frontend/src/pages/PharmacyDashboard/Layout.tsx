
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/PharmacyDashboard/Sidebar";
import { Header } from "@/components/PharmacyDashboard/Header";
import { DashboardProvider } from "@/context/DashboardContext";

const PharmacyDashboardLayout = () => {
  return (
    <DashboardProvider>
      <div className="flex h-screen bg-background overflow-hidden font-body">
        {/* Fixed Sidebar */}
        <Sidebar />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 md:pl-64 transition-all duration-300">
          <Header />
          <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
            <div className="max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </DashboardProvider>
  );
};

export default PharmacyDashboardLayout;
