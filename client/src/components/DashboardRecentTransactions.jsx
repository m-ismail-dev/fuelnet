import { useState } from "react";
import TransactionCard from "./TransactionCard";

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

export default function DashboardRecentTransaction({ handleNavigation }) {
  const [filter, setFilter] = useState("All");

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "All") return true;
    if (filter === "Deposits") return transaction.type === "deposit";
    if (filter === "Purchases") return transaction.type === "purchase";
    return true;
  });

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:p-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            Recent transactions
          </h3>
          <p className="mt-1 text-xs font-semibold text-slate-400">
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

      {/* Filters */}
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
      {/* Transaction list */}
      <div className="divide-y divide-slate-100">
        {filteredTransactions.length === 0 ? (
          <p className="p-8 text-center font-semibold text-sm text-slate-600">
            No transactions found.
          </p>
        ) : (
          filteredTransactions.map((transaction) => (
            <TransactionCard transaction={transaction} key={transaction.id} />
          ))
        )}
      </div>
    </section>
  );
}
