import { Bell, Menu } from "lucide-react";

export default function Header({ setSidebarOpen, activeTab }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-md sm:px-8">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={23} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-slate-900">{activeTab}</h2>
          <p className="hidden text-xs font-semibold text-slate-600 sm:block">
            Welcome back, Ahmed
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          className="relative rounded-xl border border-slate-100 p-2.5 text-slate-500 hover:bg-slate-50"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Ahmed Mohamed
            </p>
            {/* <p className="text-xs text-slate-500">Personal account</p> */}
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 font-bold text-emerald-700">
            AM
          </div>
        </div>
      </div>
    </header>
  );
}
