import { ArrowDownLeft, Fuel } from "lucide-react";

// export default function TransactionRow({ transaction }) {
//   return (
//     <div className="flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-slate-50 sm:px-6">
//       <div className="flex min-w-0 items-center gap-3">
//         <div
//           className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
//             transaction.type === "deposit"
//               ? "bg-emerald-50 text-emerald-600"
//               : "bg-orange-50 text-orange-500"
//           }`}
//         >
//           {transaction.type === "deposit" ? (
//             <ArrowDownLeft size={21} />
//           ) : (
//             <Fuel size={21} />
//           )}
//         </div>

//         <div className="min-w-0">
//           <h4 className="truncate text-sm font-semibold text-slate-800">
//             {transaction.title}
//           </h4>
//           <p className="truncate text-xs text-slate-400">
//             {transaction.station}
//           </p>
//           <p className="mt-1 text-[11px] text-slate-400">{transaction.date}</p>
//         </div>
//       </div>

//       <div className="shrink-0 text-right">
//         <p
//           className={`text-sm font-bold ${
//             transaction.amount > 0 ? "text-emerald-600" : "text-slate-800"
//           }`}
//         >
//           {transaction.amount > 0 ? "+" : "-"}
//           {formatMoney(transaction.amount)}
//         </p>
//         <span className="mt-1 inline-block rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700">
//           {transaction.status}
//         </span>
//       </div>
//     </div>
//   );
// }

export default function TransactionRow({ transaction, onClick }) {
  const isRecharge = transaction.type === "recharge";

  return (
    <button
      type="button"
      onClick={onClick}
      className="flex w-full flex-col gap-4 rounded-xl border border-slate-100 bg-white p-4 text-left transition hover:border-emerald-200 sm:flex-row sm:items-center sm:justify-between"
    >
      {/* Transaction details */}
      <div className="flex items-center gap-3">
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
            isRecharge
              ? "bg-emerald-50 text-emerald-600"
              : "bg-orange-50 text-orange-600"
          }`}
        >
          {isRecharge ? <ArrowDownLeft size={23} /> : <Fuel size={23} />}
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {transaction.title}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {transaction.description}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>{transaction.date}</span>
            <span>•</span>
            <span>{transaction.time}</span>
          </div>
        </div>
      </div>

      {/* Amount and status */}
      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
        <p
          className={`text-base font-bold ${
            isRecharge ? "text-emerald-600" : "text-slate-800"
          }`}
        >
          {isRecharge ? "+" : "-"}
          {transaction.amount.toLocaleString("en-US")} SDG
        </p>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            transaction.status === "Completed"
              ? "bg-emerald-50 text-emerald-700"
              : transaction.status === "Pending"
                ? "bg-amber-50 text-amber-700"
                : "bg-red-50 text-red-700"
          }`}
        >
          {transaction.status}
        </span>
      </div>
    </button>
  );
}
