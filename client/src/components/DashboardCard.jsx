import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";

export default function DashboardCard({ item, handleNavigation }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => {
        handleNavigation(item.action);
        navigate(item.href);
      }}
      className="group rounded-2xl border border-slate-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-md"
    >
      <div
        className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
      >
        <item.icon size={22} />
      </div>
      <h4 className="font-bold text-slate-800">{item.title}</h4>
      <p className="mt-1 text-xs font-semibold leading-5 text-slate-500">
        {item.description}
      </p>
      <ChevronRight
        size={17}
        className="mt-3 text-slate-300 transition group-hover:translate-x-1 group-hover:text-emerald-600"
      />
    </div>
  );
}
