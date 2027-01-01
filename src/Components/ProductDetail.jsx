import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowLeft, Pencil, ExternalLink, FileText, Wrench } from "lucide-react";
import { getWarrantyStatus, getReturnStatus } from "../utils/dateHelpers";
import StatusBadge from "./StatusBadge";
import ServiceForm from "./ServiceForm";

const fields = [
  { name: "productName", label: "Product Name", type: "text" },
  { name: "brand", label: "Brand", type: "text" },
  { name: "category", label: "Category", type: "text" },
  { name: "modelNumber", label: "Model Number", type: "text" },
  { name: "serialNumber", label: "Serial Number", type: "text" },
  { name: "purchasePrice", label: "Price (₹)", type: "number" },
  { name: "purchaseDate", label: "Purchase Date", type: "date" },
  { name: "seller", label: "Seller", type: "text" },
  { name: "invoiceNumber", label: "Invoice Number", type: "text" },
  { name: "warrantyMonths", label: "Warranty (months)", type: "number" },
  { name: "returnDays", label: "Return Window (days)", type: "number" },
];

const typeBadgeStyles = {
  Service: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Repair: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Replacement: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

const token = () => localStorage.getItem("bv_token");
const authHeader = () => ({ headers: { Authorization: `Bearer ${token()}` } });

export default function ProductDetail({ productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [services, setServices] = useState([]);
  const [editing, setEditing] = useState(false);
  const [showAddService, setShowAddService] = useState(false);
  const [form, setForm] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [newBill, setNewBill] = useState(null);

  const load = async () => {
    try {
      const p = await axios.get(`http://localhost:5000/api/product/${productId}`, authHeader());
      const s = await axios.get(`http://localhost:5000/api/services/product/${productId}`, authHeader());
      setProduct(p.data);
      setServices(s.data || []);
      setForm({
        ...p.data,
        purchaseDate: p.data.purchaseDate ? p.data.purchaseDate.slice(0, 10) : "",
      });
    } catch (err) {
      setError("Failed to load product details.");
    }
  };

  useEffect(() => {
    load();
  }, [productId]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const data = new FormData();
      fields.forEach((f) => data.append(f.name, form[f.name] ?? ""));
      if (newBill) data.append("billFile", newBill);
      await axios.put(`http://localhost:5000/api/product/${productId}`, data, authHeader());
      setNewBill(null);
      setEditing(false);
      load();
    } catch (err) {
      setError(err.response?.data?.error || "Could not save changes");
    } finally {
      setSaving(false);
    }
  };

  if (!product) return null;

  const w = getWarrantyStatus(product.purchaseDate, product.warrantyMonths);
  const r = getReturnStatus(product.purchaseDate, product.returnDays);
  const totalCost = services.reduce((sum, s) => sum + (Number(s.cost) || 0), 0);
  const billUrl = product.billFilePath ? `http://localhost:5000/${product.billFilePath.replace(/\\/g, "/")}` : null;
  const billIsImage = billUrl && /\.(png|jpe?g|gif|webp)$/i.test(billUrl);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-white/60 hover:text-white mb-2 text-sm transition cursor-pointer"
      >
        <ArrowLeft size={16} /> Back to Vault
      </button>

      {/* Main Product Card */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-2xl text-white">
        <div className="flex justify-between items-start mb-4 gap-3">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif-hero font-medium text-white">
              {editing ? "Edit Product" : product.productName}
            </h2>
            {!editing && (
              <p className="text-white/60 text-sm mt-1">
                {product.brand ? `${product.brand} · ` : ""}{product.category || "General"} · ₹{Number(product.purchasePrice || 0).toLocaleString()}
              </p>
            )}
          </div>

          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="flex items-center gap-1.5 text-xs sm:text-sm bg-white/10 hover:bg-white/20 border border-white/15 text-white px-3.5 py-1.5 rounded-xl transition cursor-pointer"
            >
              <Pencil size={14} /> Edit
            </button>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            {fields.map((f) => (
              <div key={f.name}>
                <label className="text-xs font-medium text-white/70 block mb-1">
                  {f.label}
                </label>
                <input
                  type={f.type}
                  name={f.name}
                  value={form[f.name] ?? ""}
                  onChange={handleChange}
                  className="w-full bg-neutral-900/90 border border-white/20 focus:border-amber-400 text-white placeholder-white/30 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 transition [color-scheme:dark]"
                />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label className="text-xs font-medium text-white/70 block mb-1">
                {product.billFilePath ? "Replace bill (optional)" : "Add bill (optional)"}
              </label>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => setNewBill(e.target.files[0] || null)}
                className="w-full bg-neutral-900/90 border border-white/20 rounded-xl px-3.5 py-2 text-sm text-white/80 cursor-pointer file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border file:border-white/20 file:bg-white/10 file:text-white file:text-xs file:font-medium hover:file:bg-white/20"
              />
            </div>

            {error && (
              <p className="sm:col-span-2 text-red-400 text-xs bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg">
                {error}
              </p>
            )}

            <div className="sm:col-span-2 flex gap-3 mt-3">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 bg-neutral-950 hover:bg-neutral-900 border border-white/25 text-white rounded-xl py-2.5 font-medium transition shadow-lg cursor-pointer disabled:opacity-50 text-sm"
              >
                {saving ? "Saving Changes..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setNewBill(null);
                  setEditing(false);
                }}
                className="flex-1 bg-white/10 hover:bg-white/20 border border-white/15 text-white rounded-xl py-2.5 font-medium transition cursor-pointer text-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            {/* Metadata Grid */}
            <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-xs sm:text-sm text-white/80 mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div>
                <span className="text-white/40 block text-xs">Purchase Date</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.purchaseDate ? new Date(product.purchaseDate).toLocaleDateString() : "—"}
                </span>
              </div>
              <div>
                <span className="text-white/40 block text-xs">Seller</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.seller || "—"}
                </span>
              </div>
              <div>
                <span className="text-white/40 block text-xs">Invoice Number</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.invoiceNumber || "—"}
                </span>
              </div>
              <div>
                <span className="text-white/40 block text-xs">Model Number</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.modelNumber || "—"}
                </span>
              </div>
              <div>
                <span className="text-white/40 block text-xs">Serial Number</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.serialNumber || "—"}
                </span>
              </div>
              <div>
                <span className="text-white/40 block text-xs">Warranty Period</span>
                <span className="font-medium text-white mt-0.5 block">
                  {product.warrantyMonths} Months
                </span>
              </div>
            </div>

            {/* Status Badges */}
            <div className="flex gap-2 flex-wrap mb-6">
              <StatusBadge status={w.status} />
              {!r.expired && (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Return: {r.daysLeft}d left
                </span>
              )}
            </div>

            {/* Bill / Receipt Section */}
            {product.billFilePath ? (
              <div className="pt-4 border-t border-white/10">
                <span className="text-xs text-white/50 block mb-2 font-medium">Attached Bill</span>
                {billIsImage && (
                  <img
                    src={billUrl}
                    alt="Bill receipt"
                    className="max-h-64 rounded-xl border border-white/20 mb-3 object-contain bg-black/40"
                  />
                )}
                <a
                  href={billUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm px-4 py-2 rounded-xl transition shadow-md"
                >
                  <ExternalLink size={15} /> Open Bill Document
                </a>
              </div>
            ) : (
              <div className="pt-4 border-t border-white/10">
                <p className="flex items-center gap-2 text-white/40 text-xs sm:text-sm">
                  <FileText size={16} /> No bill uploaded for this product
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* Service & Repair History Section */}
      {!editing && (
        <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-2xl text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center">
                <Wrench size={16} />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-white">Service & Repair History</h3>
                <p className="text-xs text-white/50">Maintenance, repairs, and service costs for this item</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white/90">
                Total spent: <span className="font-bold text-amber-400">₹{totalCost.toLocaleString()}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowAddService(!showAddService)}
                className="text-xs font-medium px-3 py-1.5 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-white/20 text-white transition cursor-pointer"
              >
                {showAddService ? "Hide Form" : "+ Add Service"}
              </button>
            </div>
          </div>

          {/* Toggleable Add Service Form */}
          {showAddService && (
            <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <h4 className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-3">
                Log New Service / Repair
              </h4>
              <ServiceForm
                productId={productId}
                onAdded={() => {
                  load();
                  setShowAddService(false);
                }}
              />
            </div>
          )}

          {/* Services List */}
          {services.length === 0 ? (
            <div className="text-center py-6 text-white/40 text-sm">
              <p>No service records logged yet for this product.</p>
              <button
                type="button"
                onClick={() => setShowAddService(true)}
                className="mt-2 text-xs text-amber-400 hover:text-amber-300 underline cursor-pointer"
              >
                Log the first service or repair
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {services.map((s) => (
                <div
                  key={s._id}
                  className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${
                        typeBadgeStyles[s.serviceType] || "bg-white/10 text-white/80 border-white/15"
                      }`}
                    >
                      {s.serviceType}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {s.description || "General maintenance"}
                      </p>
                      <p className="text-xs text-white/40">
                        {new Date(s.serviceDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <span className="font-semibold text-sm text-white shrink-0 self-end sm:self-auto">
                    ₹{Number(s.cost || 0).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
