// import "./App.css";
// import Login from "./pages/Login";

import { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Dashboard from "./components/Dashboard";

function App() {
  const [activeTab, setActiveTab] = useState("Overview");

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigation = (name) => {
    setActiveTab(name);
    setSidebarOpen(false);
    console.log(sidebarOpen);
  };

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
        <Dashboard handleNavigation={handleNavigation} />
      </main>
    </div>
  );
}

export default App;
