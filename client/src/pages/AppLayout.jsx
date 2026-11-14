import { Outlet } from "react-router";
import Header from "../components/Header";
import Navigation from "../components/Navigation";

export default function AppLayout({
  activeTab,
  setSidebarOpen,
  handleNavigation,
  sidebarOpen,
}) {
  return (
    <div className="min-h-screen bg-[#F5F7F6] text-slate-800">
      <Navigation
        activeTab={activeTab}
        setSidebarOpen={setSidebarOpen}
        handleNavigation={handleNavigation}
        sidebarOpen={sidebarOpen}
      />

      <main className="min-h-screen lg:ml-64">
        <Header setSidebarOpen={setSidebarOpen} activeTab={activeTab} />
        <Outlet />
      </main>
    </div>
  );
}
