import DashboardHero from "./DashboardHero";
import DashboardQuickActions from "./DashboardQuickActions";
import DashboardRecentTransaction from "./DashboardRecentTransactions";

export default function Dashboard({ handleNavigation }) {
  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
      <DashboardHero handleNavigation={handleNavigation} />
      <DashboardQuickActions handleNavigation={handleNavigation} />
      <DashboardRecentTransaction handleNavigation={handleNavigation} />

      {/* Bottom info */}
      <footer className="flex flex-col justify-between gap-2 pb-5 text-xs text-slate-400 sm:flex-row">
        <p>© 2026 FuelPay Sudan. All rights reserved.</p>
        <p>Secure digital fuel payments.</p>
      </footer>
    </div>
  );
}
