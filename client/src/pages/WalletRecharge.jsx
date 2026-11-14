import { Wallet, ShieldCheck } from "lucide-react";
import SubHeader from "../components/SubHeader";
import WalletRechargeForm from "../components/WalletRechargeForm";

// TODO: refactor this page

function RechargeWallet({ onRecharge }) {
  return (
    <div className="mx-auto max-w-4xl space-y-7 p-5 sm:p-8">
      {/* Form card */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Wallet size={25} />} head={"Recharge your wallet"}>
          Add money to your FuelPay wallet securely.
        </SubHeader>

        {/* Form body */}
        <WalletRechargeForm onRecharge={onRecharge} />
      </section>

      {/* Information */}
      <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4">
        <ShieldCheck size={20} className="shrink-0 text-emerald-600" />
        <p className="text-xs leading-5 text-slate-500">
          Your wallet balance will be updated after your payment has been
          verified. Keep your payment receipt until the recharge is confirmed.
        </p>
      </div>
    </div>
  );
}

export default RechargeWallet;
