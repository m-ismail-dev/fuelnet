import { ArrowDownLeft, ArrowUpRight, Fuel, Plus, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getWallet } from "../api/api";
import { useUser } from "../context/userContext";

export default function DashboardHero({ handleNavigation }) {
  const navigate = useNavigate();
  const { user } = useUser();
  const [wallet, setWallet] = useState({ balance: "0.00", allocations: [] });

  useEffect(() => {
    getWallet()
      .then((data) => setWallet(data))
      .catch(() => setWallet({ balance: "0.00", allocations: [] }));
  }, []);

  const totalSpend = wallet.allocations.reduce((sum, item) => sum + Number(item.balance || 0), 0);

  return (
    <>
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Good morning, {user?.name || "there"} 👋
        </h2>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-700 to-emerald-950 p-6 text-white shadow-lg shadow-emerald-900/10 lg:col-span-2">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full border-[35px] border-white/5" />
          <div className="absolute -bottom-28 right-32 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="relative z-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-100">
                <Wallet size={19} />
                <span className="text-sm">Available balance</span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs">
                ● Active
              </span>
            </div>

            <div className="my-7">
              <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">
                {Number(wallet.balance || 0).toLocaleString("en-US")}
                <span className="ml-2 text-lg font-medium text-emerald-200">
                  SDG
                </span>
              </h3>
              <p className="mt-2 text-xs text-emerald-200">
                Wallet ID: {user?.id || "active"}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => {
                  handleNavigation("Wallet Recharge");
                  navigate("/wallet-recharge");
                }}
                className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50"
              >
                <Plus size={18} />
                Add money
              </button>
              <button
                onClick={() => {
                  handleNavigation("Buy Fuel");
                  navigate("/buy-fuel");
                }}
                className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Fuel size={18} />
                Buy fuel
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ArrowDownLeft size={21} />
            </div>
            <p className="text-xs text-slate-400">Current wallet</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              {Number(wallet.balance || 0).toLocaleString("en-US")} <span className="text-xs font-medium">SDG</span>
            </h3>
            <p className="mt-1 text-xs text-emerald-600">Available now</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <ArrowUpRight size={21} />
            </div>
            <p className="text-xs text-slate-400">Station allocations</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              {totalSpend.toLocaleString("en-US")} <span className="text-xs font-medium">SDG</span>
            </h3>
            <p className="mt-1 text-xs text-slate-400">Reserved at stations</p>
          </div>
        </div>
      </section>
    </>
  );
}
