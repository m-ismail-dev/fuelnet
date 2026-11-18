import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Droplets,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getStations, payAtStation } from "../api/api";
import { useNavigate } from "react-router";

export default function BuyFuelForm() {
  const navigate = useNavigate();
  const [stations, setStations] = useState([]);
  const [stationId, setStationId] = useState("");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getStations()
      .then((data) => setStations(data ?? []))
      .catch((error) => toast.error(error.message));
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      const response = await payAtStation(Number(stationId), String(amount).trim());
      setSubmitted(true);
      if (response.status === 'SUCCEEDED') toast.success('"pay" succeeded');
      else toast.error('Payment faild')
      navigate(`/receipts/${response.id}`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8">
      <div>
        <label className="mb-2 block text-sm capitalize font-semibold text-slate-700">
          Fuel station name
        </label>

        <div className="relative">
          <Building2
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
          />

          <select
            value={stationId}
            onChange={(e) => setStationId(e.target.value)}
            required
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          >
            <option value="" disabled>
              Select a fuel station
            </option>
            {stations.map((station) => (
              <option key={station.id} value={station.id}>
                {station.name} — {station.balance}
              </option>
            ))}
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm capitalize font-semibold text-slate-700">
          Amount
        </label>

        <div className="relative">
          <Droplets
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="number"
            placeholder="Enter amount in SDG"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0.01"
            max="10000000"
            step="0.01"
            required
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-16 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          />

          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
            SDG
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          This will pay from the selected station allocation using the API contract.
        </p>
      </div>

      <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Selected station</span>
          <span className="font-semibold text-slate-800">
            {stations.find((station) => String(station.id) === String(stationId))?.name || "None"}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-slate-500">Amount</span>
          <span className="font-semibold text-slate-800">
            {amount ? `${amount} SDG` : "0 SDG"}
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !stationId || !amount}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? "Processing..." : "Continue to purchase"}
        {!loading && <ArrowRight size={18} />}
      </button>

      {submitted && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-700">
          <CheckCircle2 size={20} />
          Purchase request submitted successfully.
        </div>
      )}
    </form>
  );
}
