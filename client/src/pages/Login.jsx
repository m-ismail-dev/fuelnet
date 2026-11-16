import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { login } from "../api/api";
import { useUser } from "../context/userContext";

function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setUser } = useUser();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const data = await login(phone.trim(), password, rememberMe);
      setUser(data.user);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-emerald-50 flex justify-center items-center h-dvh mx-auto">
      <form
        className="bg-white rounded-lg shadow-xl text-sm text-gray-500 border border-gray-200 p-8 py-12 w-80 sm:w-88"
        onSubmit={handleSubmit}
      >
        <p className="text-2xl font-medium text-center">
          <span className="text-emerald-500">User</span> Login
        </p>

        <div className="mt-4">
          <label className="block text-emerald-600">Phone Number</label>
          <input
            type="tel"
            placeholder="0xxxxxxxxx"
            required
            minLength="8"
            maxLength="15"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="mt-4">
          <label className="block text-emerald-600">Password</label>
          <input
            type="password"
            placeholder="******"
            required
            minLength="1"
            maxLength="72"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="flex items-center justify-between mt-4">
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="w-4 h-4 accent-emerald-500 cursor-pointer rounded"
              checked={rememberMe}
              onChange={() => setRememberMe((value) => !value)}
            />
            <span className="text-gray-600">Remember me</span>
          </label>
        </div>

        <p className="mt-4">
          Create an account?
          <Link to="/register" className="text-emerald-500">
            Click here
          </Link>
        </p>

        <button
          type="submit"
          disabled={loading}
          className="bg-emerald-500 hover:bg-emerald-600 transition-all text-white w-full py-2 rounded-md mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </main>
  );
}

export default Login;
