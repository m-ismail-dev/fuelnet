import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getTransactions } from "../api/api";
import TransactionRow from "./TransactionRow";

const normalizeTransaction = (tx) => {
  const amount = Number(tx.amount || 0);
  const date = new Date(tx.createdAt);

  return {
    id: tx.id,
    title: tx.type === "PAYMENT" ? "Fuel purchase" : tx.type === "TOPUP" ? "Wallet recharge" : "Transaction",
    description: tx.fromStation?.name || tx.toStation?.name || "FuelNet transaction",
    type: tx.type === "TOPUP" ? "recharge" : "purchase",
    amount: Math.abs(amount),
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    time: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    status: tx.status === "SUCCEEDED" ? "Completed" : tx.status === "FAILED" ? "Failed" : "Pending",
  };
};

export default function DashboardRecentTransaction({ handleNavigation }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    getTransactions()
      .then((data) => setTransactions((data?.items || []).map(normalizeTransaction)))
      .catch(() => setTransactions([]));
  }, []);

  const filteredTransactions = transactions.filter((transaction) => {
    if (filter === "All") return true;
    if (filter === "Recharges") return transaction.type === "recharge";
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
          onClick={() => {
            handleNavigation("Transactions");
            navigate("/transactions");
          }}
          className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
        >
          View all →
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto border-b border-slate-100 px-5 py-4">
        {["All", "Recharges", "Purchases"].map((item) => (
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

      <div className="divide-y divide-slate-100">
        {filteredTransactions.length === 0 ? (
          <p className="p-8 text-center text-sm font-semibold text-slate-600">
            No transactions found.
          </p>
        ) : (
          filteredTransactions.slice(0, 3).map((transaction) => (
            <TransactionRow
              transaction={transaction}
              key={transaction.id}
              onClick={() => navigate(`/receipts/${transaction.id}`)}
            />
          ))
        )}
      </div>
    </section>
  );
}
