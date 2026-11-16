import { Link, Navigate } from "react-router";
import { useUser } from "../context/userContext";

export default function Home() {
  const { isAuthenticated } = useUser();

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-900">
      <div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-5xl items-center justify-center">
        <div className="w-full max-w-3xl rounded-3xl bg-gradient-to-br from-emerald-800 to-emerald-950 p-8 text-white shadow-xl sm:p-12">
          <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs tracking-[0.2em] text-emerald-100">
            FuelNet
          </span>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Secure and fast fuel prepayment network.
          </h1>

          <p className="mt-4 text-sm text-emerald-100 sm:text-base">
            Buy fuel, recharge your wallet, and track every transaction.
          </p>

          <div className="mt-8 flex gap-3">
            <Link
              to="/login"
              className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-emerald-800"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
