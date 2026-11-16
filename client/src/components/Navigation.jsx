import {
  ChevronRight,
  CircleHelp,
  CreditCard,
  Fuel,
  Home,
  LogOut,
  Receipt,
  Settings,
  X,
} from "lucide-react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { logout } from "../api/api";
import { useUser } from "../context/userContext";

export default function Navigation({
  sidebarOpen,
  setSidebarOpen,
  activeTab,
  handleNavigation,
}) {
  const navigate = useNavigate();
  const { setUser } = useUser();

  const navItems = [
    { name: "Dashboard", icon: Home, path: "dashboard" },
    { name: "Buy Fuel", icon: Fuel, path: "buy-fuel" },
    { name: "Wallet Recharge", icon: CreditCard, path: "wallet-recharge" },
    { name: "Stations", icon: Fuel, path: "stations" },
    { name: "Send Money", icon: Receipt, path: "send" },
    { name: "Transactions", icon: Receipt, path: "transactions" },
  ];

  async function handleLogout() {
    try {
      await logout();
      setUser(null);
      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  }

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-100 bg-white p-5 transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Fuel size={23} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">FuelNet</h1>
              <p className="text-xs font-semibold text-slate-500">Sudan</p>
            </div>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>

        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-600">
          Menu
        </p>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.name;

            return (
              <Link
                to={item.path}
                key={item.name}
                onClick={() => {
                  handleNavigation(item.name);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "bg-emerald-50 text-emerald-800 font-semibold"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon size={19} />
                {item.name}
                {active && <ChevronRight size={16} className="ml-auto" />}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-slate-100 pt-5">
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-slate-50">
            <Settings size={19} />
            Settings
          </button>
          <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-slate-50">
            <CircleHelp size={19} />
            Help & Support
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50"
          >
            <LogOut size={19} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
