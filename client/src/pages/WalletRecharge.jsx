import { useState } from "react";
import {
  Wallet,
  Banknote,
  CreditCard,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import SubHeader from "../components/SubHeader";

// TODO: refactor this page

function RechargeWallet({ onRecharge }) {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Bank Transfer");
  const [submitted, setSubmitted] = useState(false);

  const rechargeAmount = Number(amount) || 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    const recharge = {
      amount: rechargeAmount,
      currency: "SDG",
      paymentMethod,
    };

    if (onRecharge) {
      onRecharge(recharge);
    }

    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-7 p-5 sm:p-8">
      {/* Form card */}
      <section className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <SubHeader icon={<Wallet size={25} />} head={"Recharge your wallet"}>
          Add money to your FuelPay wallet securely.
        </SubHeader>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8">
          {/* Recharge amount */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Recharge amount
            </label>

            <div className="relative">
              <Banknote
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="number"
                placeholder="Enter amount e.g. 50,000"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setSubmitted(false);
                }}
                min="1000"
                max="10000000"
                step="1000"
                required
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-16 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
              />

              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
                SDG
              </span>
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Minimum recharge amount: 1,000 SDG.
            </p>

            {/* Quick amount selection */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[10000, 25000, 50000].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setAmount(String(value));
                    setSubmitted(false);
                  }}
                  className={`rounded-xl border py-3 text-sm font-semibold transition ${
                    Number(amount) === value
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  {value.toLocaleString("en-US")}
                </button>
              ))}
            </div>
          </div>

          {/* Payment method */}
          <div>
            <label className="mb-3 block text-sm font-semibold text-slate-700">
              Payment method
            </label>

            <div className="space-y-3">
              {[
                {
                  name: "Bank Transfer",
                  description: "Transfer money from your bank account.",
                  icon: CreditCard,
                },
                {
                  name: "Mobile Banking",
                  description: "Pay using your mobile banking application.",
                  icon: Smartphone,
                },
                {
                  name: "Cash Deposit",
                  description: "Deposit cash through an authorized agent.",
                  icon: Banknote,
                },
              ].map((method) => {
                const Icon = method.icon;
                const selected = paymentMethod === method.name;

                return (
                  <button
                    key={method.name}
                    type="button"
                    onClick={() => {
                      setPaymentMethod(method.name);
                      setSubmitted(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-emerald-500 bg-emerald-50/60 ring-1 ring-emerald-500"
                        : "border-slate-200 hover:border-emerald-300"
                    }`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        selected
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      <Icon size={21} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-800">
                        {method.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {method.description}
                      </p>
                    </div>

                    {selected && (
                      <CheckCircle2
                        size={19}
                        className="shrink-0 text-emerald-600"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recharge summary */}
          <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Recharge amount</span>
              <span className="font-semibold text-slate-800">
                {rechargeAmount.toLocaleString("en-US")} SDG
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-slate-500">Payment method</span>
              <span className="font-semibold text-slate-800">
                {paymentMethod}
              </span>
            </div>

            <div className="mt-3 border-t border-emerald-100 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">
                  Total
                </span>
                <span className="text-lg font-bold text-emerald-700">
                  {rechargeAmount.toLocaleString("en-US")} SDG
                </span>
              </div>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={rechargeAmount < 1000}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Continue to recharge
            <ArrowRight size={18} />
          </button>

          {submitted && (
            <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={20} />
              Recharge request submitted successfully.
            </div>
          )}
        </form>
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
