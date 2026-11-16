import {
  ArrowRight,
  Banknote,
  CheckCircle2,
  CreditCard,
  Smartphone,
} from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { topupWallet } from "../api/api";

export default function WalletRechargeForm({ onRecharge }) {
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const rechargeAmount = Number(amount) || 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      const response = await topupWallet(String(amount).trim());
      if (onRecharge) onRecharge({ amount: rechargeAmount, currency: "SDG" });
      setSubmitted(true);
      toast.success(`Recharge successful: ${response?.type || "TOPUP"}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8">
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
            min="0.01"
            max="10000000"
            step="0.01"
            required
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-16 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          />

          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
            SDG
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Minimum recharge amount: 1 SDG.
        </p>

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

      <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Recharge amount</span>
          <span className="font-semibold text-slate-800">
            {rechargeAmount.toLocaleString("en-US")} SDG
          </span>
        </div>

        <div className="mt-3 border-t border-emerald-100 pt-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Total</span>
            <span className="text-lg font-bold text-emerald-700">
              {rechargeAmount.toLocaleString("en-US")} SDG
            </span>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || rechargeAmount < 1}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Processing..." : "Continue to recharge"}
        {!loading && <ArrowRight size={18} />}
      </button>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={20} />
          Recharge request submitted successfully.
        </div>
      )}
    </form>
  );
}
