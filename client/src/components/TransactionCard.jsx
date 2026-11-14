export default function TransactionCard({
  name,
  amount,
  description,
  icon,
  color,
  bgColor,
}) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-700">{name}</p>
          <h3 className={`mt-2 text-2xl font-bold ${color}`}>{amount}</h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${bgColor} ${color}`}
        >
          {icon}
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">{description}</p>
    </div>
  );
}
