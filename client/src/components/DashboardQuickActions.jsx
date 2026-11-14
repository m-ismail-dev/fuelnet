import { Fuel, MapPin, Plus, Receipt } from "lucide-react";
import Card from "./Card";

const quickActions = [
  {
    title: "Buy fuel",
    description: "Purchase petrol or diesel",
    icon: Fuel,
    color: "bg-emerald-50 text-emerald-600",
    action: "Buy Fuel",
  },
  {
    title: "Add money",
    description: "Top up your wallet",
    icon: Plus,
    color: "bg-blue-50 text-blue-600",
    action: "Add Money",
  },
  {
    title: "Find stations",
    description: "Explore nearby stations",
    icon: MapPin,
    color: "bg-orange-50 text-orange-600",
    action: "Find Stations",
  },
  {
    title: "Transactions",
    description: "View your activity",
    icon: Receipt,
    color: "bg-purple-50 text-purple-600",
    action: "Transactions",
  },
];

export default function DashboardQuickActions({ handleNavigation }) {
  return (
    <section>
      <h3 className="mb-4 text-lg font-bold text-slate-900">Quick actions</h3>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {quickActions.map((item) => (
          <Card
            item={item}
            key={item.title}
            handleNavigation={handleNavigation}
          />
        ))}
      </div>
    </section>
  );
}
