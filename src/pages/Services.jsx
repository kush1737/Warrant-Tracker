import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Wrench, Wallet, Package, Trash2, Plus, Search, X } from "lucide-react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import BlackHoleHeroSection from "../Components/blackhole-hero-section";
import ServiceForm from "../Components/ServiceForm";

const auth = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem("bv_token")}` } });

const typeStyles = {
  Service: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Repair: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Replacement: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

export default function Services() {
  const [products, setProducts] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");

  const load = async () => {
    try {
      const p = await axios.get(`${import.meta.env.VITE_API_URL}/product`, auth());
      const s = await axios.get(`${import.meta.env.VITE_API_URL}/services`, auth());
      setProducts(p.data || []);
      setServices(s.data || []);
    } catch {
      /* Keep empty state if error or server offline */
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this service record?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/services/${id}`, auth());
      load();
    } catch {
      alert("Failed to delete service record");
    }
  };

  const total = services.reduce((sum, s) => sum + (Number(s.cost) || 0), 0);
  const uniqueProductsServiced = new Set(
    services.map((s) => s.product?._id || s.product).filter(Boolean)
  ).size;

  const filteredServices = services.filter((s) => {
    if (selectedType !== "all" && s.serviceType !== selectedType) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchProduct = s.product?.productName?.toLowerCase().includes(q);
      const matchDesc = s.description?.toLowerCase().includes(q);
      const matchType = s.serviceType?.toLowerCase().includes(q);
      return matchProduct || matchDesc || matchType;
    }
    return true;
  });

  return (
    <>
      <BlackHoleHeroSection />
      <div className="min-h-screen flex flex-col text-white selection:bg-amber-400 selection:text-black">
        <Navbar />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-amber-400 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif-hero font-medium text-white tracking-tight">
                  Service & Repair Hub
                </h1>
                <p className="text-white/60 text-xs sm:text-sm mt-0.5">
                  Track maintenance history, repair costs, and service schedules across all products.
                </p>
              </div>
            </div>

            <Link
              to="/vault"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm transition backdrop-blur-md self-start sm:self-auto"
            >
              Back to My Vault
            </Link>
          </div>

          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
            {/* Card 1: Total Spent */}
            <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                <Wallet className="w-4 h-4" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                ₹{total.toLocaleString()}
              </p>
              <p className="text-xs text-white/50 font-medium">Total spent on repairs & service</p>
            </div>

            {/* Card 2: Total Records */}
            <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/20 text-amber-300 flex items-center justify-center mb-3">
                <Wrench className="w-4 h-4" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-amber-400 mb-1">
                {services.length}
              </p>
              <p className="text-xs text-white/50 font-medium">Service logs recorded</p>
            </div>

            {/* Card 3: Products Maintained */}
            <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                <Package className="w-4 h-4" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {uniqueProductsServiced}
              </p>
              <p className="text-xs text-white/50 font-medium">Vault products serviced</p>
            </div>
          </div>

          {/* Section 1: Add a Record */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-2xl mb-8">
            <div className="mb-5 pb-4 border-b border-white/10">
              <h2 className="text-lg sm:text-xl font-semibold text-white">Log a New Record</h2>
              <p className="text-xs text-white/50 mt-1">
                Record routine maintenance, component replacements, or out-of-warranty repairs.
              </p>
            </div>

            {products.length === 0 && !loading ? (
              <div className="text-center py-6">
                <p className="text-sm text-white/60 mb-3">
                  You don't have any products in your vault yet. Add a product first to start logging services.
                </p>
                <Link
                  to="/add-product"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-950 hover:bg-neutral-900 border border-white/20 text-white text-xs font-medium transition shadow-lg"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add a product first</span>
                </Link>
              </div>
            ) : (
              <ServiceForm products={products} onAdded={load} />
            )}
          </div>

          {/* Section 2: All Records */}
          <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-white">
                  All Records ({services.length})
                </h2>
                <p className="text-xs text-white/50 mt-0.5">
                  Complete history of all recorded services and expenditures.
                </p>
              </div>

              {/* Search & Type Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-white/40 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search records..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-44 sm:w-56 bg-neutral-900/90 border border-white/20 focus:border-amber-400 text-white placeholder-white/35 rounded-xl pl-8 pr-7 py-1.5 text-xs focus:outline-none transition"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 bg-black/30 p-1 rounded-xl border border-white/10">
                  {["all", "Service", "Repair", "Replacement"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer capitalize ${
                        selectedType === type
                          ? "bg-white/20 text-white shadow-sm"
                          : "text-white/60 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {loading ? (
              <div className="py-12 text-center text-white/50 text-sm">
                Loading service records...
              </div>
            ) : services.length === 0 ? (
              <div className="text-center py-12 text-white/40 text-sm">
                <Wrench className="w-8 h-8 mx-auto mb-2 opacity-30 text-amber-400" />
                <p>No service records logged yet.</p>
                <p className="text-xs text-white/30 mt-1">
                  Use the form above to log your first service or repair.
                </p>
              </div>
            ) : filteredServices.length === 0 ? (
              <div className="text-center py-8 text-white/50 text-xs">
                No records match your filter.
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setSelectedType("all");
                  }}
                  className="ml-2 text-amber-400 underline cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[560px]">
                  <thead>
                    <tr className="border-b border-white/10 text-white/50 text-xs uppercase tracking-wider">
                      <th className="py-3 px-3 font-medium">Date</th>
                      <th className="py-3 px-3 font-medium">Product</th>
                      <th className="py-3 px-3 font-medium">Type</th>
                      <th className="py-3 px-3 font-medium">Description</th>
                      <th className="py-3 px-3 font-medium text-right">Cost</th>
                      <th className="py-3 px-3 text-right"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                    {filteredServices.map((s) => (
                      <tr key={s._id} className="hover:bg-white/[0.02] transition">
                        <td className="py-3.5 px-3 text-white/60 whitespace-nowrap">
                          {new Date(s.serviceDate).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-3 font-medium text-white">
                          {s.product?.productName || "Deleted product"}
                        </td>
                        <td className="py-3.5 px-3">
                          <span
                            className={`inline-block text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                              typeStyles[s.serviceType] || "bg-white/10 text-white/80 border-white/15"
                            }`}
                          >
                            {s.serviceType}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-white/70 max-w-xs truncate">
                          {s.description || "—"}
                        </td>
                        <td className="py-3.5 px-3 text-right font-semibold text-white">
                          ₹{Number(s.cost || 0).toLocaleString()}
                        </td>
                        <td className="py-3.5 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => handleDelete(s._id)}
                            className="p-1 text-white/30 hover:text-red-400 transition cursor-pointer rounded-lg"
                            title="Delete record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
