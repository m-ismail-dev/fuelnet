import { Fuel, CheckCircle2 } from "lucide-react";
import SubHeader from "../components/SubHeader";
import BuyFuelForm from "../components/BuyFuelForm";

export default function BuyFuel() {
  // TODO: refactor this page

  return (
    <div className="mx-auto max-w-4xl space-y-7 p-5 sm:p-8">
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Fuel size={25} />} head={"Fuel purchase request"}>
          Choose a station and enter the amount.
        </SubHeader>

        <BuyFuelForm />
      </section>

      <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4">
        <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
        <p className="text-xs leading-5 text-slate-500">
          Confirm the station and amount before sending the payment request.
        </p>
      </div>
    </div>
  );
}
