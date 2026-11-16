import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { UserProvider } from "./context/userContext.jsx";
import AppLayout from "./pages/AppLayout.jsx";
import BuyFuel from "./pages/BuyFuel.jsx";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Transactions from "./pages/Transactions.jsx";
import WalletRecharge from "./pages/WalletRecharge.jsx";

function App() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavigation = (name) => {
    setActiveTab(name);
    setSidebarOpen(false);
  };

  return (
    <>
      <UserProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<Home />} />
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout
                    setSidebarOpen={setSidebarOpen}
                    sidebarOpen={sidebarOpen}
                    activeTab={activeTab}
                    handleNavigation={handleNavigation}
                  />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<Dashboard handleNavigation={handleNavigation} />} />
              <Route path="buy-fuel" element={<BuyFuel />} />
              <Route path="wallet-recharge" element={<WalletRecharge />} />
              <Route path="transaction" element={<Transactions />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </UserProvider>
      <Toaster />
    </>
  );
}

export default App;
