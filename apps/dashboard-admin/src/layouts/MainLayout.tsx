import React, { useEffect } from "react";
import { useLocation, Outlet } from "react-router-dom";
import Navbar from "@components/common/navigations/navbar/navbar";

const MainLayout: React.FC = () => {

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-800">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden ">
        {/* Navbar */}
        <header className="w-full px:0 lg:px-4">
          <Navbar />
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
