import { Fuel, CheckCircle2 } from "lucide-react";
import SubHeader from "../components/SubHeader";
import BuyFuelForm from "../components/BuyFuelForm";

export default function BuyFuel() {
  // TODO: refactor this page

  return (
    <div className="mx-auto max-w-4xl space-y-7 p-5 sm:p-8">
      {/* Form card */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Fuel size={25} />} head={"Fuel purchase request"}>
          Enter your station and fuel details.
        </SubHeader>

        {/* Form body */}
        <BuyFuelForm />
      </section>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4">
        <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
        <p className="text-xs leading-5 text-slate-500">
          Make sure the station name and city are correct before proceeding.
          Your purchase will need to be verified by the station.
        </p>
      </div>
    </div>
  );
}
