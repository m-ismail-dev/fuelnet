import { useEffect, useMemo, useState } from "react";
import {
  Wallet,
  ArrowDownToLine,
  ArrowUpFromLine,
  ReceiptText,
} from "lucide-react";
import { useNavigate } from "react-router";
import { getTransactions } from "../api/api";
import TransactionCard from "../components/TransactionCard";
import TransactionRow from "../components/TransactionRow";
import SubHeader from "../components/SubHeader";

const normalizeTransaction = (tx) => {
  const amount = Number(tx.amount || 0);
  const isRecharge = tx.type === "TOPUP";
  const date = new Date(tx.createdAt);

  return {
    id: tx.id,
    title: tx.type === "PAYMENT" ? "Fuel purchase" : tx.type === "TOPUP" ? "Wallet recharge" : "Transaction",
    description: tx.fromStation?.name || tx.toStation?.name || "FuelNet transaction",
    type: isRecharge ? "recharge" : "purchase",
    amount: Math.abs(amount),
    date: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
    time: date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
    status: tx.status === "SUCCEEDED" ? "Completed" : tx.status === "FAILED" ? "Failed" : "Pending",
  };
};

function Transactions() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");
  const [transactions, setTransactions] = useState([]);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadTransactions = async (cursor = null, append = false) => {
    setLoading(true);
    try {
      const data = await getTransactions(cursor, 10);
      const nextItems = (data?.items || []).map(normalizeTransaction);
      setTransactions((current) => (append ? [...current, ...nextItems] : nextItems));
      setNextCursor(data?.nextCursor ?? null);
    } catch {
      setTransactions([]);
      setNextCursor(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    (async () => {
      setLoading(true);
      try {
        const data = await getTransactions(null, 10);
        if (!active) return;
        setTransactions((data?.items || []).map(normalizeTransaction));
        setNextCursor(data?.nextCursor ?? null);
      } catch {
        if (active) {
          setTransactions([]);
          setNextCursor(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const filteredTransactions = useMemo(
    () => transactions.filter((transaction) => activeFilter === "all" || transaction.type === activeFilter),
    [activeFilter, transactions],
  );

  const totalRecharged = transactions
    .filter((item) => item.type === "recharge" && item.status === "Completed")
    .reduce((total, item) => total + item.amount, 0);

  const totalSpent = transactions
    .filter((item) => item.type === "purchase" && item.status === "Completed")
    .reduce((total, item) => total + item.amount, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Card Summary</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <TransactionCard
          name="Total transactions"
          amount={transactions.length}
          description="All wallet activities"
          icon={<ReceiptText size={24} />}
          color="text-blue-600"
          bgColor="bg-blue-50"
        />

        <TransactionCard
          name="Total recharged"
          amount={`${totalRecharged.toLocaleString("en-US")} SDG`}
          description="Successfully completed recharges"
          icon={<ArrowDownToLine size={24} />}
          color="text-emerald-600"
          bgColor="bg-emerald-50"
        />

        <TransactionCard
          name="Total spent"
          amount={`${totalSpent.toLocaleString("en-US")} SDG`}
          description="Successfully completed fuel purchases"
          icon={<ArrowUpFromLine size={24} />}
          color="text-orange-600"
          bgColor="bg-orange-50"
        />
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Wallet size={25} />} head="Recent transactions">
          View and manage your transaction history.
        </SubHeader>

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

        <div className="space-y-3 border-t border-slate-100 p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <h4 className="text-sm font-bold text-slate-800">Transaction list</h4>
            <span className="text-xs text-slate-400">{filteredTransactions.length} results</span>
          </div>

          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <TransactionRow
                key={transaction.id}
                transaction={transaction}
                onClick={() => navigate(`/receipts/${transaction.id}`)}
              />
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-slate-200 py-12 text-center">
              <ReceiptText size={32} className="mx-auto text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-600">No transactions found</p>
              <p className="mt-1 text-xs text-slate-400">Try changing your search or filter.</p>
            </div>
          )}

          {nextCursor && (
            <div className="pt-2 text-center">
              <button
                type="button"
                onClick={() => loadTransactions(nextCursor, true)}
                disabled={loading}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Loading..." : "Load more"}
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Transactions;
