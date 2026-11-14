import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Droplets,
  Fuel,
  MapPin,
} from "lucide-react";
import { useState } from "react";

export default function BuyFuelForm() {
  const [stationName, setStationName] = useState("");
  const [city, setCity] = useState("");
  const [fuelType, setFuelType] = useState("Petrol");
  const [amount, setAmount] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    // const purchase = {
    //   stationName,
    //   city,
    //   fuelType,
    //   amount: Number(amount),
    // };

    // setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-5 sm:p-8">
      {/* Station name */}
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
            value={stationName}
            onChange={(e) => setStationName(e.target.value)}
            required
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          >
            <option value="" disabled>
              Select a fuel station
            </option>
            <option value="Nile Petroleum">Nile Petroleum</option>
            <option value="Petro Energy">Petro Energy</option>
            <option value="Sudapet">Oilibya</option>
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          City
        </label>

        <div className="relative">
          <MapPin
            size={19}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            required
            className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          >
            <option value="" disabled>
              Select your city
            </option>
            <option value="Khartoum">Khartoum</option>
            <option value="Omdurman">Omdurman</option>
            <option value="Bahri">Bahri</option>
            <option value="Port Sudan">Port Sudan</option>
            <option value="Wad Madani">Wad Madani</option>
            <option value="Kassala">Kassala</option>
            <option value="El Obeid">El Obeid</option>
            <option value="Nyala">Nyala</option>
          </select>

          <ChevronDown
            size={18}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      {/* Fuel type */}
      <div>
        <label className="mb-2 block text-sm capitalize font-semibold text-slate-700">
          Fuel type
        </label>

        <div className="grid grid-cols-2 gap-4">
          {["Petrol", "Diesel"].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setFuelType(type)}
              className={`flex items-center justify-center gap-2 rounded-xl border p-4 text-sm font-semibold transition ${
                fuelType === type
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 ring-1 ring-emerald-500"
                  : "border-slate-200 text-slate-500 hover:border-emerald-300"
              }`}
            >
              <Fuel size={19} />
              {type}
              {fuelType === type && <CheckCircle2 size={17} />}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel quantity */}
      <div>
        <label className="mb-2 block text-sm capitalize font-semibold text-slate-700">
          Amount of fuel
        </label>

        <div className="relative">
          <Droplets
            size={19}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="number"
            placeholder="Enter Fuel Price Ex: 30,000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="0"
            max="1000000"
            step="1000"
            required
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-11 pr-16 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
          />

          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-sm font-medium text-slate-400">
            SDG
          </span>
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Specify the quantity of fuel you want to purchase.
        </p>
      </div>

      {/* Purchase summary */}
      <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-500">Selected fuel</span>
          <span className="font-semibold text-slate-800">{fuelType}</span>
        </div>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="text-slate-500">Quantity</span>
          <span className="font-semibold text-slate-800">
            {amount ? `${amount} SDG` : "0 SDG"}
          </span>
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
      >
        Continue to purchase
        <ArrowRight size={18} />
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
