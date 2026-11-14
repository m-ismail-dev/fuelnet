import { useState } from "react";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ReceiptText,
} from "lucide-react";
import TransactionCard from "../components/TransactionCard";
import TransactionRow from "../components/TransactionRow";
import { transactions } from "../util/helper";
import SubHeader from "../components/SubHeader";

function Transactions() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesFilter =
      activeFilter === "all" || transaction.type === activeFilter;

    const matchesSearch =
      transaction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      transaction.id.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const totalRecharged = transactions
    .filter((item) => item.type === "recharge" && item.status === "Completed")
    .reduce((total, item) => total + item.amount, 0);

  const totalSpent = transactions
    .filter((item) => item.type === "purchase" && item.status === "Completed")
    .reduce((total, item) => total + item.amount, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
      {/* Page heading */}
      <div>
        <h2 className="text-xl font-bold text-slate-900">Card Summary</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TransactionCard
          name={"Total transactions"}
          amount={transactions.length}
          description={"All wallet activities"}
          icon={<ReceiptText size={24} />}
          color={"text-blue-600"}
          bgColor={"bg-blue-50"}
        />

        <TransactionCard
          name={"Total recharged"}
          amount={`${totalRecharged.toLocaleString("en-US")} SDG`}
          description={"Successfully completed recharges"}
          icon={<ArrowDownToLine size={24} />}
          color={"text-emerald-600"}
          bgColor={"bg-emerald-50"}
        />

        <TransactionCard
          name={"Total spent"}
          amount={`${totalRecharged.toLocaleString("en-US")} SDG`}
          description={"Successfully completed fuel purchases"}
          icon={<ArrowUpFromLine size={24} />}
          color={"text-orange-600"}
          bgColor={"bg-orange-50"}
        />
      </div>

      {/* Transaction history card */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Wallet size={25} />} head={"Recent transactions"}>
          View and manage your transaction history.
        </SubHeader>

        {/* Search and filters */}
        <div className="space-y-4 p-5 sm:p-6">
          <div className="flex flex-wrap justify-end gap-2">
            {[
              { label: "All transactions", value: "all" },
              { label: "Recharges", value: "recharge" },
              { label: "Fuel purchases", value: "purchase" },
            ].map((filter) => (
              <button
                key={filter.value}
                type="button"
                onClick={() => setActiveFilter(filter.value)}
                className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                  activeFilter === filter.value
                    ? "bg-emerald-600 text-white"
                    : "border border-slate-200 bg-white text-slate-500 hover:border-emerald-300 hover:text-emerald-700"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction list */}
        <div className="space-y-3 border-t border-slate-100 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-800">
              Transaction list
            </h4>
            <span className="text-xs text-slate-400">
              {filteredTransactions.length} results
            </span>
          </div>

          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <TransactionRow key={transaction.id} transaction={transaction} />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
              <ReceiptText size={32} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-600">
                No transactions found
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Transactions;
