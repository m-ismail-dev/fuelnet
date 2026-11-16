import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router";
import {
  allocateToStation,
  getStations,
  moveBetweenStations,
  payAtStation,
  releaseFromStation,
} from "../api/api";

export default function Stations() {
  const navigate = useNavigate();
  const { stationId } = useParams();
  const [stations, setStations] = useState([]);
  const [selectedId, setSelectedId] = useState(stationId ? Number(stationId) : "");
  const [amount, setAmount] = useState("");
  const [toId, setToId] = useState("");
  const [loading, setLoading] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    getStations()
      .then((data) => {
        const list = data ?? [];
        setStations(list);
        if (stationId) setSelectedId(Number(stationId));
        else if (list[0]) setSelectedId(list[0].id);
      })
      .catch((error) => toast.error(error.message));
  }, [stationId]);

  const current = stations.find((s) => Number(s.id) === Number(selectedId)) || stations[0];

  async function run(action) {
    if (busy.current || !current || !amount) return;
    if (action === "move" && !toId) {
      toast.error("Choose a destination station");
      return;
    }
    busy.current = true;
    setLoading(true);
    try {
      let response;
      if (action === "allocate") response = await allocateToStation(current.id, amount);
      if (action === "release") response = await releaseFromStation(current.id, amount);
      if (action === "pay") response = await payAtStation(current.id, amount);
      if (action === "move") response = await moveBetweenStations(current.id, Number(toId), amount);

      if (response.status === 'SUCCEEDED') toast.success(`"${action}" succeeded`);
      else toast.error(`${action} faild`)

      if (action == "pay" && response?.id) navigate(`/receipts/${response.id}`);
      setAmount("");
      setToId("");
      const next = await getStations();
      setStations(next ?? []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }

  if (!current) return null;

  return (
    <div className="mx-auto max-w-xl space-y-4 p-5">
      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <label className="mb-2 block text-sm font-semibold text-slate-700">Station</label>
        <select
          value={selectedId}
          onChange={(event) => setSelectedId(event.target.value)}
          className="w-full rounded-xl border p-3 text-sm"
        >
          {stations.map((station) => (
            <option key={station.id} value={station.id}>
              {station.name} — {station.balance}
            </option>
          ))}
        </select>
      </div>

      <div className="rounded-2xl border bg-white p-4 shadow-sm">
        <label className="mb-2 block text-sm font-semibold text-slate-700">Amount</label>
        <input
          type="number"
          step="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          className="w-full rounded-xl border p-3 text-sm"
          placeholder="SDG"
        />

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button onClick={() => run("allocate")} disabled={loading} className="rounded-xl bg-emerald-600 p-3 text-sm font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed">Allocate</button>
          <button onClick={() => run("release")} disabled={loading} className="rounded-xl border p-3 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed">Release</button>
          <button onClick={() => run("pay")} disabled={loading} className="rounded-xl border p-3 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed">Pay</button>
          <button onClick={() => run("move")} disabled={loading} className="rounded-xl border p-3 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed">Move</button>
        </div>

        {current && stations.length > 1 && (
          <div className="mt-4">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Move to</label>
            <select
              value={toId}
              onChange={(event) => setToId(event.target.value)}
              className="w-full rounded-xl border p-3 text-sm"
            >
              <option value="">Select destination</option>
              {stations
                .filter((station) => Number(station.id) !== Number(current.id))
                .map((station) => (
                  <option key={station.id} value={station.id}>
                    {station.name}
                  </option>
                ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
}