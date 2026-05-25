"use client";

import Sidebar from "@/components/ui/Sidebar";
import MobileSidebar from "@/components/ui/MobileSidebar";
import { ReactNode } from "react";

export default function PrayersLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1">
      <Sidebar />
      <MobileSidebar />
      <div className="flex-1 md:mr-64 w-full bg-background">{children}</div>
    </div>
  );
}
