import {
  ArrowDownLeft,
  ArrowUpRight,
  ChevronRight,
  Fuel,
  MapPin,
  Plus,
  Receipt,
  Wallet,
} from "lucide-react";

const formatMoney = (amount) =>
  `${Math.abs(amount).toLocaleString("en-US")} SDG`;

export default function Dashboard({
  handleNavigation,
  setFilter,
  filter,
  filteredTransactions,
}) {
  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
      Welcome
      <section>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">
          Good morning, Ahmed 👋
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Here's what's happening with your wallet today.
        </p>
      </section>
      Balance and stats
      <section className="grid gap-5 lg:grid-cols-3">
        Wallet card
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
                125,000
                <span className="ml-2 text-lg font-medium text-emerald-200">
                  SDG
                </span>
              </h3>
              <p className="mt-2 text-xs text-emerald-200">
                Wallet ID: FP-204819
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50">
                <Plus size={18} />
                Add money
              </button>
              <button
                onClick={() => handleNavigation("Buy Fuel")}
                className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Fuel size={18} />
                Buy fuel
              </button>
            </div>
          </div>
        </div>
        Stats
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-1">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <ArrowDownLeft size={21} />
            </div>
            <p className="text-xs text-slate-400">Total deposits</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              80,000 <span className="text-xs font-medium">SDG</span>
            </h3>
            <p className="mt-1 text-xs text-emerald-600">Money received</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <ArrowUpRight size={21} />
            </div>
            <p className="text-xs text-slate-400">Total spent</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">
              27,000 <span className="text-xs font-medium">SDG</span>
            </h3>
            <p className="mt-1 text-xs text-slate-400">Fuel purchases</p>
          </div>
        </div>
      </section>
      Quick actions
      <section>
        <h3 className="mb-4 text-lg font-bold text-slate-900">Quick actions</h3>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            {
              title: "Buy fuel",
              description: "Purchase petrol or diesel",
              icon: Fuel,
              color: "bg-emerald-50 text-emerald-600",
              action: "Buy Fuel",
            },
            {
              title: "Add money",
              description: "Top up your wallet",
              icon: Plus,
              color: "bg-blue-50 text-blue-600",
              action: "Add Money",
            },
            {
              title: "Find stations",
              description: "Explore nearby stations",
              icon: MapPin,
              color: "bg-orange-50 text-orange-600",
              action: "Find Stations",
            },
            {
              title: "Transactions",
              description: "View your activity",
              icon: Receipt,
              color: "bg-purple-50 text-purple-600",
              action: "Transactions",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                onClick={() => handleNavigation(item.action)}
                className="group rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
              >
                <div
                  className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={22} />
                </div>
                <h4 className="text-sm font-bold text-slate-800">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-slate-400">
                  {item.description}
                </p>
                <ChevronRight
                  size={17}
                  className="mt-3 text-slate-300 transition group-hover:translate-x-1 group-hover:text-emerald-600"
                />
              </button>
            );
          })}
        </div>
      </section>
      Transactions
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Recent transactions
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Keep track of your wallet activity.
            </p>
          </div>

          <button
            onClick={() => handleNavigation("Transactions")}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all →
          </button>
        </div>
        Filters
        <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-5 py-4">
          {["All", "Deposits", "Purchases"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition ${
                filter === item
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-50 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
        Transaction list
        <div className="divide-y divide-slate-100">
          {filteredTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50 sm:px-6"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                    transaction.type === "deposit"
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-orange-50 text-orange-500"
                  }`}
                >
                  {transaction.type === "deposit" ? (
                    <ArrowDownLeft size={21} />
                  ) : (
                    <Fuel size={21} />
                  )}
                </div>

                <div className="min-w-0">
                  <h4 className="truncate text-sm font-semibold text-slate-800">
                    {transaction.title}
                  </h4>
                  <p className="truncate text-xs text-slate-400">
                    {transaction.station}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {transaction.date}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className={`text-sm font-bold ${
                    transaction.amount > 0
                      ? "text-emerald-600"
                      : "text-slate-800"
                  }`}
                >
                  {transaction.amount > 0 ? "+" : "-"}
                  {formatMoney(transaction.amount)}
                </p>
                <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700">
                  {transaction.status}
                </span>
              </div>
            </div>
          ))}

          {filteredTransactions.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-400">
              No transactions found.
            </p>
          )}
        </div>
      </section>
      Bottom info
      <footer className="flex flex-col justify-between gap-2 pb-5 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 FuelPay Sudan. All rights reserved.</p>
        <p>Secure digital fuel payments.</p>
      </footer>
    </div>
  );
}
