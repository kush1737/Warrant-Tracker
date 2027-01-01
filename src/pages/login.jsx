import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BlackHoleHeroSection from "../Components/blackhole-hero-section";

export default function login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form.email, form.password);
      navigate("/vault");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <>
    <BlackHoleHeroSection/>
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="glass-card rounded-2xl p-8 w-full max-w-sm shadow-2xl">
        <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
        <p className="text-sm text-white/60 mb-6">Log in to your vault</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email" placeholder="Email" required
            className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="password" placeholder="Password" required
            className="w-full bg-white/10 border border-white/20 text-white placeholder-white/40 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/40"
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <button className="w-full bg-white text-black rounded-lg py-2.5 font-semibold hover:bg-white/90 transition">
            Log In
          </button>
        </form>

        <p className="text-sm text-white/60 mt-5 text-center">
          No account? <Link to="/signup" className="text-white font-medium underline">Sign up</Link>
        </p>
      </div>
    </div>
    </>
  );
}