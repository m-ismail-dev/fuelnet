import DashboardHero from "../components/DashboardHero";
import DashboardQuickActions from "../components/DashboardQuickActions";
import DashboardRecentTransaction from "../components/DashboardRecentTransactions";
import Footer from "../components/Footer";

export default function Dashboard({ handleNavigation }) {
  return (
    <div className="mx-auto max-w-7xl space-y-7 p-5 sm:p-8">
      <DashboardHero handleNavigation={handleNavigation} />
      <DashboardQuickActions handleNavigation={handleNavigation} />
      <DashboardRecentTransaction handleNavigation={handleNavigation} />
      <Footer />
    </div>
  );
}
