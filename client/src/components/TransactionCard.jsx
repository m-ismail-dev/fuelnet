import { ArrowDownLeft, Fuel } from "lucide-react";

const formatMoney = (amount) =>
  `${Math.abs(amount).toLocaleString("en-US")} SDG`;

export default function TransactionCard({ transaction }) {
  return (
    <div className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50 sm:px-6">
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
          <p className="mt-1 text-[11px] text-slate-400">{transaction.date}</p>
        </div>
      </div>

      <div className="shrink-0 text-right">
        <p
          className={`text-sm font-bold ${
            transaction.amount > 0 ? "text-emerald-600" : "text-slate-800"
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
  );
}
