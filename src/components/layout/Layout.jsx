import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-gray-50 text-slate-800">
      
      <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen(v => !v)} />

      <div className="flex-1 flex flex-col">

        <Topbar onToggleSidebar={() => setSidebarOpen(v => !v)} />
        <main className="p-6 lg:p-8 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
