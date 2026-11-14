// import "./App.css";
// import Login from "./pages/Login";

import { useState } from "react";
import {
  Bell,
  Wallet,
  Fuel,
  Plus,
  MapPin,
  Receipt,
  Home,
  Settings,
  LogOut,
  ArrowDownLeft,
  ArrowUpRight,
  Menu,
  X,
  ChevronRight,
  CircleHelp,
} from "lucide-react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Dashboard from "./components/Dashboard";

const transactions = [
  {
    id: 1,
    title: "Fuel purchase",
    station: "Al-Jazeera Fuel Station",
    date: "Today, 09:30 AM",
    amount: -15000,
    type: "purchase",
    status: "Completed",
  },
  {
    id: 2,
    title: "Wallet deposit",
    station: "Bank transfer",
    date: "Yesterday, 04:15 PM",
    amount: 50000,
    type: "deposit",
    status: "Completed",
  },
  {
    id: 3,
    title: "Fuel purchase",
    station: "Khartoum Fuel Station",
    date: "Nov 11, 11:20 AM",
    amount: -12000,
    type: "purchase",
    status: "Completed",
  },
  {
    id: 4,
    title: "Wallet deposit",
    station: "Bank transfer",
    date: "Nov 10, 02:00 PM",
    amount: 30000,
    type: "deposit",
    status: "Completed",
  },
];

function App() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [filter, setFilter] = useState("All");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "All") return true;
    if (filter === "Deposits") return transaction.type === "deposit";
    if (filter === "Purchases") return transaction.type === "purchase";
    return true;
  });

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
        {/* Header */}
        <Header setSidebarOpen={setSidebarOpen} activeTab={activeTab} />
        {/* <Dashboard /> */}
      </main>
    </div>
  );
}

export default App;
