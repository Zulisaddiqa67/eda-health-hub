import { ReactNode } from "react";
import BottomNavbar from "@/components/rider/BottomNavbar";

interface RiderLayoutProps {
  children: ReactNode;
}

export default function RiderLayout({ children }: RiderLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#111827]">
      <div className="max-w-xl mx-auto px-4 pb-28 pt-6">
        {children}
      </div>
      <BottomNavbar />
    </div>
  );
}
