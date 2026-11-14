export default function SubHeader({ icon, head, children }) {
  return (
    <div className="border-b border-slate-100 bg-emerald-50/50 p-5 sm:p-6">
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          {icon}
        </div>

        <div>
          <h3 className="text-lg font-bold capitalize text-slate-900">
            {head}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{children}</p>
        </div>
      </div>
    </div>
  );
}
