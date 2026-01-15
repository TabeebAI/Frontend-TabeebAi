import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import DoctorNavbar from "@widget/Header/LabtechNavbar";
import DoctorSidebar from "@widget/Sidebar/LabtechSidebar";
import { Footer } from "@repo/ui/widget";

const LabtechDashboardLayout: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const toggleSidebar = () => setIsCollapsed((prev) => !prev);

  const sidebarWidthClass = isCollapsed
    ? "w-0 lg:w-[69px]"
    : "w-0 lg:w-[260px]";

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
      <aside
        className={`relative transition-all duration-300 ${sidebarWidthClass}`}
      >
        <DoctorSidebar isCollapsed={isCollapsed} onToggle={toggleSidebar} />
      </aside>

      {/* Main content area */}
      <div className="flex min-h-screen flex-1 flex-col overflow-hidden">
        <header className="w-full px-2 pt-0 lg:px-4 lg:pt-4">
          <DoctorNavbar
            isCollapsed={isCollapsed}
            onToggleSidebar={toggleSidebar}
          />
        </header>

        <main className="flex-1 overflow-auto pb-2 pt-2 md:pb-4">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default LabtechDashboardLayout;
