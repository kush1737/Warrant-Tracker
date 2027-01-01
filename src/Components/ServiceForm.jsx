import { useState } from "react";
import axios from "axios";
import { Plus, CheckCircle2 } from "lucide-react";

const empty = { serviceDate: "", serviceType: "Service", description: "", cost: "" };
const inputClass =
  "w-full bg-neutral-900/90 border border-white/20 focus:border-amber-400 text-white placeholder-white/35 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 transition [color-scheme:dark]";

export default function ServiceForm({ productId, products = [], onAdded }) {
  const [form, setForm] = useState(empty);
  const [product, setProduct] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const targetProduct = productId || product;
    if (!targetProduct) {
      setError("Please select a product from your vault");
      return;
    }

    setSaving(true);
    try {
      await axios.post(
        "http://localhost:5000/api/services",
        { ...form, cost: Number(form.cost) || 0, product: targetProduct },
        { headers: { Authorization: `Bearer ${localStorage.getItem("bv_token")}` } }
      );
      setForm(empty);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      onAdded();
    } catch (err) {
      setError(err.response?.data?.error || "Could not save the service record");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-white">
      {!productId && (
        <div className="sm:col-span-2">
          <label className="text-xs font-medium text-white/75 block mb-1.5">
            Select Product <span className="text-amber-400">*</span>
          </label>
          <select
            required
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={`${inputClass} cursor-pointer`}
          >
            <option value="" className="bg-neutral-950 text-white/50">
              Choose a product from your vault...
            </option>
            {products.map((p) => (
              <option key={p._id} value={p._id} className="bg-neutral-900 text-white">
                {p.productName} {p.brand ? `(${p.brand})` : ""}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="text-xs font-medium text-white/75 block mb-1.5">
          Service Date <span className="text-amber-400">*</span>
        </label>
        <input
          type="date"
          required
          value={form.serviceDate}
          onChange={(e) => setForm({ ...form, serviceDate: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-xs font-medium text-white/75 block mb-1.5">
          Type of Service
        </label>
        <select
          value={form.serviceType}
          onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
          className={`${inputClass} cursor-pointer`}
        >
          <option className="bg-neutral-900 text-white">Service</option>
          <option className="bg-neutral-900 text-white">Repair</option>
          <option className="bg-neutral-900 text-white">Replacement</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label className="text-xs font-medium text-white/75 block mb-1.5">
          Description / Work Performed
        </label>
        <input
          placeholder="e.g. Annual AC gas refill, Screen replacement, Oil & filter change"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-xs font-medium text-white/75 block mb-1.5">
          Cost (₹) <span className="text-amber-400">*</span>
        </label>
        <input
          type="number"
          min="0"
          required
          placeholder="e.g. 1500"
          value={form.cost}
          onChange={(e) => setForm({ ...form, cost: e.target.value })}
          className={inputClass}
        />
      </div>

      <div className="flex items-end">
        <button
          type="submit"
          disabled={saving}
          className="w-full bg-neutral-950 hover:bg-neutral-900 border border-white/20 hover:border-white/40 text-white rounded-xl py-2.5 font-medium transition shadow-xl cursor-pointer disabled:opacity-50 text-sm flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>{saving ? "Saving..." : "Add Service Record"}</span>
        </button>
      </div>

      {success && (
        <div className="sm:col-span-2 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Service record saved successfully!</span>
        </div>
      )}

      {error && (
        <p className="sm:col-span-2 text-red-400 text-xs bg-red-500/10 border border-red-500/25 p-2.5 rounded-xl">
          {error}
        </p>
      )}
    </form>
  );
}
