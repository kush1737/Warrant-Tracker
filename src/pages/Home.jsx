import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ProductDetail from "../Components/ProductDetail";
import BlackHoleHeroSection from "../Components/blackhole-hero-section";
import { getWarrantyStatus, getReturnStatus } from "../utils/dateHelpers";
import {
  LayoutGrid,
  Plus,
  Package,
  Wallet,
  AlertTriangle,
  Clock,
  Search,
  Trash2,
  X,
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // "all" | "active" | "expiring" | "expired"

  const token = localStorage.getItem("bv_token");
console.log(import.meta.env.VITE_API_URL);
  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/products`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(res.data || []);
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`${import.meta.env.VITE_API_URL}/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch {
      alert("Failed to delete product");
    }
  };

  // Metrics Calculations
  const totalSpent = products.reduce((sum, p) => sum + (Number(p.purchasePrice) || 0), 0);

  const activeProducts = products.filter(
    (p) => getWarrantyStatus(p.purchaseDate, p.warrantyMonths).status === "active"
  );
  const expiringProducts = products.filter(
    (p) => getWarrantyStatus(p.purchaseDate, p.warrantyMonths).status === "expiring"
  );
  const expiredProducts = products.filter(
    (p) => getWarrantyStatus(p.purchaseDate, p.warrantyMonths).status === "expired"
  );
  const returnOpenProducts = products.filter(
    (p) => !getReturnStatus(p.purchaseDate, p.returnDays).expired
  );

  // Filtered list
  const filteredProducts = products.filter((p) => {
    const w = getWarrantyStatus(p.purchaseDate, p.warrantyMonths);

    // Status filter
    if (filter === "active" && w.status !== "active") return false;
    if (filter === "expiring" && w.status !== "expiring") return false;
    if (filter === "expired" && w.status !== "expired") return false;

    // Search query filter
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = p.productName?.toLowerCase().includes(q);
      const matchBrand = p.brand?.toLowerCase().includes(q);
      const matchCat = p.category?.toLowerCase().includes(q);
      const matchSeller = p.seller?.toLowerCase().includes(q);
      const matchInvoice = p.invoiceNumber?.toLowerCase().includes(q);
      return matchName || matchBrand || matchCat || matchSeller || matchInvoice;
    }

    return true;
  });

  return (
    <>
      <BlackHoleHeroSection />
      <div className="min-h-screen flex flex-col text-white selection:bg-amber-400 selection:text-black">
        <Navbar />

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 relative z-10">
          {selectedId ? (
            <div className="py-4">
              <ProductDetail
                productId={selectedId}
                onBack={() => {
                  setSelectedId(null);
                  fetchProducts();
                }}
              />
            </div>
          ) : (
            <>
              {/* Header: Title + Subtitle + "+ Add Product" Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 text-amber-400 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                    <LayoutGrid className="w-5 h-5" />
                  </div>
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-serif-hero font-medium text-white tracking-tight">
                      My Vault
                    </h1>
                    <p className="text-white/60 text-xs sm:text-sm mt-0.5">
                      All your products, bills and warranties.
                    </p>
                  </div>
                </div>

                {/* + Add product Button */}
                <Link
                  to="/add-product"
                  className="bg-neutral-950 hover:bg-neutral-900 border border-white/20 hover:border-white/40 text-white font-medium px-4 py-2.5 rounded-xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add product</span>
                </Link>
              </div>

              {/* 4 Summary Metric Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
                {/* Card 1: Products in vault */}
                <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/20 text-amber-300 flex items-center justify-center mb-3">
                    <Package className="w-4 h-4" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {products.length}
                  </p>
                  <p className="text-xs text-white/50 font-medium">Products in vault</p>
                </div>

                {/* Card 2: Total spent */}
                <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
                  <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <Wallet className="w-4 h-4" />
                  </div>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1 truncate">
                    ₹{totalSpent.toLocaleString()}
                  </p>
                  <p className="text-xs text-white/50 font-medium">Total spent</p>
                </div>

                {/* Card 3: Warranty expiring soon */}
                <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-amber-400 mb-1">
                    {expiringProducts.length}
                  </p>
                  <p className="text-xs text-white/50 font-medium">Warranty expiring soon</p>
                </div>

                {/* Card 4: Return window open */}
                <div className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Clock className="w-4 h-4" />
                  </div>
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {returnOpenProducts.length}
                  </p>
                  <p className="text-xs text-white/50 font-medium">Return window open</p>
                </div>
              </div>

              {/* Search & Filter Bar */}
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
                {/* Search Input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search name, brand, seller, invoice..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white placeholder-white/35 rounded-xl pl-10 pr-9 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 transition backdrop-blur-md"
                  />
                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Filter Pills with Counts */}
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={() => setFilter("all")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer flex items-center gap-1.5 ${
                      filter === "all"
                        ? "bg-neutral-950 text-white border border-white/30 shadow-md"
                        : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span>All</span>
                    <span className="text-[11px] opacity-75 font-normal">
                      {products.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilter("active")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer flex items-center gap-1.5 ${
                      filter === "active"
                        ? "bg-neutral-950 text-white border border-white/30 shadow-md"
                        : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span>Active</span>
                    <span className="text-[11px] opacity-75 font-normal">
                      {activeProducts.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilter("expiring")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer flex items-center gap-1.5 ${
                      filter === "expiring"
                        ? "bg-neutral-950 text-white border border-white/30 shadow-md"
                        : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span>Expiring soon</span>
                    <span className="text-[11px] opacity-75 font-normal">
                      {expiringProducts.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilter("expired")}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer flex items-center gap-1.5 ${
                      filter === "expired"
                        ? "bg-neutral-950 text-white border border-white/30 shadow-md"
                        : "bg-white/5 text-white/60 hover:text-white hover:bg-white/10 border border-white/10"
                    }`}
                  >
                    <span>Expired</span>
                    <span className="text-[11px] opacity-75 font-normal">
                      {expiredProducts.length}
                    </span>
                  </button>
                </div>
              </div>

              {/* Loading State */}
              {loading && (
                <div className="py-16 text-center text-white/50 text-sm">
                  Loading your vault products...
                </div>
              )}

              {/* Empty State: No Products in Vault */}
              {!loading && products.length === 0 && (
                <div className="glass-card rounded-2xl p-10 sm:p-14 text-center border border-white/15 bg-white/[0.04] backdrop-blur-xl max-w-lg mx-auto">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-4">
                    <Package className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">Your vault is empty</h3>
                  <p className="text-white/60 text-xs sm:text-sm mb-6 max-w-xs mx-auto">
                    Store your first bill or warranty to start tracking protection periods automatically.
                  </p>
                  <Link
                    to="/add-product"
                    className="inline-flex items-center gap-2 bg-neutral-950 hover:bg-neutral-900 border border-white/20 text-white font-medium px-5 py-2.5 rounded-xl text-sm transition shadow-lg"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add your first product</span>
                  </Link>
                </div>
              )}

              {/* No Results from Filter / Search */}
              {!loading && products.length > 0 && filteredProducts.length === 0 && (
                <div className="glass-card rounded-2xl p-8 sm:p-12 text-center border border-white/15 bg-white/[0.04] backdrop-blur-xl">
                  <p className="text-white/70 text-sm mb-3">No products match your search or filter.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setFilter("all");
                    }}
                    className="text-amber-400 hover:text-amber-300 text-xs font-medium cursor-pointer underline"
                  >
                    Reset filters
                  </button>
                </div>
              )}

              {/* Product Cards Grid (3 Columns) */}
              {!loading && filteredProducts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProducts.map((p) => {
                    const w = getWarrantyStatus(p.purchaseDate, p.warrantyMonths);
                    const r = getReturnStatus(p.purchaseDate, p.returnDays);
                    const totalDays = (Number(p.warrantyMonths) || 12) * 30.4;
                    const percent = Math.max(0, Math.min(100, Math.round((w.daysLeft / totalDays) * 100)));

                    return (
                      <div
                        key={p._id}
                        onClick={() => setSelectedId(p._id)}
                        className="glass-card rounded-2xl p-4 sm:p-5 border border-white/20 bg-white/[0.08] backdrop-blur-xl shadow-xl hover:border-white/40 transition-all flex flex-col justify-between cursor-pointer group"
                      >
                        {/* Header: Icon + Title + Category + Trash */}
                        <div>
                          <div className="flex items-start justify-between gap-3 mb-3">
                            <div className="flex items-start gap-3 min-w-0">
                              <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center justify-center shrink-0">
                                <Package className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-semibold text-white text-sm sm:text-base leading-snug truncate group-hover:text-amber-300 transition-colors">
                                  {p.productName}
                                </h3>
                                <p className="text-white/50 text-xs mt-0.5 truncate">
                                  {p.brand ? p.brand : "—"}
                                  {p.category ? ` · ${p.category}` : ""}
                                </p>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => handleDelete(e, p._id)}
                              className="text-white/30 hover:text-red-400 p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
                              title="Delete product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Warranty Progress */}
                          <div className="mt-3.5 mb-4">
                            <div className="flex justify-between items-center text-xs">
                              <span className="text-white/50 font-medium">Warranty</span>
                              <span
                                className={`font-medium ${
                                  w.status === "expired"
                                    ? "text-red-400"
                                    : w.status === "expiring"
                                    ? "text-amber-300"
                                    : "text-white/85"
                                }`}
                              >
                                {w.status === "expired" ? "Expired" : `${w.daysLeft} days left`}
                              </span>
                            </div>

                            <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  w.status === "expired"
                                    ? "bg-red-500/50 w-full"
                                    : w.status === "expiring"
                                    ? "bg-amber-500"
                                    : "bg-emerald-500"
                                }`}
                                style={{
                                  width: w.status === "expired" ? "100%" : `${percent}%`,
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Footer: Badges + Price */}
                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {w.status === "active" && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                Active
                              </span>
                            )}
                            {w.status === "expiring" && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                Expiring soon
                              </span>
                            )}
                            {w.status === "expired" && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-red-500/15 text-red-400 border border-red-500/30">
                                Expired
                              </span>
                            )}

                            {!r.expired && (
                              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                Return: {r.daysLeft}d left
                              </span>
                            )}
                          </div>

                          <span className="text-white font-semibold text-xs sm:text-sm shrink-0">
                            ₹{Number(p.purchasePrice || 0).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
}
