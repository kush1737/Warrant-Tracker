import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import BlackHoleHeroSection from "../Components/blackhole-hero-section";
import {
  PlusCircle,
  PenLine,
  BrainCircuit,
  UploadCloud,
  X,
  ScanLine,
  CheckCircle2,
} from "lucide-react";

export default function AddProduct() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("manual"); // "manual" | "ai"

  const [form, setForm] = useState({
    productName: "",
    brand: "",
    category: "",
    modelNumber: "",
    serialNumber: "",
    purchasePrice: "",
    purchaseDate: "",
    seller: "",
    invoiceNumber: "",
    warrantyMonths: 12,
    returnDays: 7,
  });

  const [billFile, setBillFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const formatFileSize = (bytes) => {
    if (!bytes) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(0) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const validate = () => {
    const errs = {};
    if (!form.productName.trim()) errs.productName = "Product name is required";
    if (!form.purchasePrice || Number(form.purchasePrice) <= 0) {
      errs.purchasePrice = "Must be more than 0";
    }
    if (!form.purchaseDate) {
      errs.purchaseDate = "Purchase date is required";
    } else if (new Date(form.purchaseDate) > new Date()) {
      errs.purchaseDate = "Can't be a future date";
    }
    if (form.warrantyMonths === "" || Number(form.warrantyMonths) < 0) {
      errs.warrantyMonths = "Required";
    }
    if (form.returnDays === "" || Number(form.returnDays) < 0) {
      errs.returnDays = "Required";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    const payload = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== "") {
        payload.append(k, v);
      }
    });
    if (billFile) payload.append("billFile", billFile);

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/products`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("bv_token")}`,
        },
      });
      navigate("/vault");
    } catch (err) {
      if (err.response?.status === 401) navigate("/login");
      else setServerError(err.response?.data?.error || "Something went wrong while saving product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BlackHoleHeroSection />
      <div className="min-h-screen flex flex-col text-white">
        <Navbar />

        <main className="flex-1 flex flex-col items-center justify-center px-4 py-8 sm:py-12 relative z-10">
          <div className="w-full max-w-2xl">
            {/* Header outside card matching screenshot */}
            <div className="mb-6 flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-white/10 text-amber-400 mt-1 shadow-sm">
                <PlusCircle className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif-hero font-medium text-white">
                  Add a product
                </h1>
                <p className="text-white/60 text-sm mt-1">
                  Store the bill once. The vault tracks the rest.
                </p>
              </div>
            </div>

            {/* Main Card */}
            <div className="glass-card rounded-2xl p-6 sm:p-8 shadow-2xl border border-white/20 bg-white/[0.08] backdrop-blur-2xl">
              {/* Tab Selector: Manual Entry vs Scan with AI */}
              <div className="bg-black/30 p-1 rounded-xl border border-white/10 flex items-center gap-1 mb-6">
                <button
                  type="button"
                  onClick={() => setActiveTab("manual")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition cursor-pointer ${
                    activeTab === "manual"
                      ? "bg-white/15 text-white shadow-sm border border-white/15"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <PenLine className="w-4 h-4" />
                  <span>Manual entry</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("ai")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition cursor-pointer ${
                    activeTab === "ai"
                      ? "bg-white/15 text-white shadow-sm border border-white/15"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  <BrainCircuit className="w-4 h-4 text-amber-300" />
                  <span>Scan with AI</span>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-500/25 text-amber-300 border border-amber-500/30">
                    SOON
                  </span>
                </button>
              </div>

              {/* TAB 1: SCAN WITH AI (SOON - UNDER DEVELOPMENT) */}
              {activeTab === "ai" ? (
                <div className="space-y-6 py-2">
                  {/* Under Development Status */}
                  <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-3">
                      <BrainCircuit className="w-3.5 h-3.5" />
                      <span>Under Development</span>
                    </div>
                    <h2 className="text-2xl font-serif-hero text-white font-medium">
                      Smart AI Bill Scanner
                    </h2>
                    <p className="text-white/70 text-sm mt-2 max-w-md mx-auto leading-relaxed">
                      Upload or photograph your invoice, receipt, or warranty card — our AI automatically reads the document and populates every field for you.
                    </p>
                  </div>

                  {/* 3-Step Process Explanation */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4.5 space-y-3.5">
                    <h3 className="text-xs uppercase font-semibold text-white/80 tracking-wider">
                      How AI Auto-Fills Your Product Details
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex flex-col items-start">
                        <div className="w-7 h-7 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold mb-2">
                          1
                        </div>
                        <p className="font-semibold text-white mb-1">Upload Receipt</p>
                        <p className="text-white/60 leading-relaxed">
                          Drop any store receipt or digital PDF invoice (Amazon, Apple, Croma, Flipkart, etc.).
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex flex-col items-start">
                        <div className="w-7 h-7 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold mb-2">
                          2
                        </div>
                        <p className="font-semibold text-white mb-1">Intelligent OCR</p>
                        <p className="text-white/60 leading-relaxed">
                          Vision AI detects product name, brand, model, serial, price, seller, and invoice date.
                        </p>
                      </div>

                      <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex flex-col items-start">
                        <div className="w-7 h-7 rounded-md bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold mb-2">
                          3
                        </div>
                        <p className="font-semibold text-white mb-1">Instant Auto-Fill</p>
                        <p className="text-white/60 leading-relaxed">
                          All input fields are filled automatically and warranty countdowns are calculated. Review & save!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Feature extraction simulation */}
                  <div className="rounded-xl border border-dashed border-amber-500/30 bg-amber-500/5 p-4">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="text-white/80 font-medium flex items-center gap-1.5">
                        <ScanLine className="w-4 h-4 text-amber-400" />
                        Preview: Automatic Extraction Pipeline
                      </span>
                      <span className="text-amber-300 font-semibold text-[11px] bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/30">
                        Coming Soon
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      <div className="bg-black/40 p-2.5 rounded-lg border border-white/10">
                        <span className="text-white/40 block">Product</span>
                        <span className="text-white font-medium truncate block mt-0.5">
                          Philips Air Fryer
                        </span>
                        <span className="text-emerald-400 text-[9px] flex items-center gap-0.5 mt-1 font-medium">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Auto-filled
                        </span>
                      </div>
                      <div className="bg-black/40 p-2.5 rounded-lg border border-white/10">
                        <span className="text-white/40 block">Price</span>
                        <span className="text-white font-medium truncate block mt-0.5">
                          ₹8,999
                        </span>
                        <span className="text-emerald-400 text-[9px] flex items-center gap-0.5 mt-1 font-medium">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Auto-filled
                        </span>
                      </div>
                      <div className="bg-black/40 p-2.5 rounded-lg border border-white/10">
                        <span className="text-white/40 block">Seller</span>
                        <span className="text-white font-medium truncate block mt-0.5">
                          Amazon
                        </span>
                        <span className="text-emerald-400 text-[9px] flex items-center gap-0.5 mt-1 font-medium">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Auto-filled
                        </span>
                      </div>
                      <div className="bg-black/40 p-2.5 rounded-lg border border-white/10">
                        <span className="text-white/40 block">Warranty</span>
                        <span className="text-white font-medium truncate block mt-0.5">
                          12 Months
                        </span>
                        <span className="text-emerald-400 text-[9px] flex items-center gap-0.5 mt-1 font-medium">
                          <CheckCircle2 className="w-2.5 h-2.5" /> Calculated
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Switch Back to Manual CTA */}
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10">
                    <span className="text-xs text-white/50 text-center sm:text-left">
                      Currently under active development. You can add your product manually below.
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveTab("manual")}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs hover:bg-white/90 transition shadow-md cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                    >
                      <PenLine className="w-3.5 h-3.5" />
                      <span>Switch to Manual Entry</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* TAB 2: MANUAL ENTRY FORM */
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Bill / Receipt Upload Box */}
                  <div>
                    <label className="text-xs font-medium text-white/80 block mb-1.5">
                      Bill / receipt (optional)
                    </label>

                    {billFile ? (
                      <div className="border border-dashed border-amber-500/40 bg-amber-500/10 rounded-xl p-3 flex items-center justify-between">
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center shrink-0">
                            <UploadCloud className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-white text-sm font-medium truncate">
                              {billFile.name}
                            </p>
                            <p className="text-white/50 text-xs">
                              {formatFileSize(billFile.size)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setBillFile(null)}
                          className="text-white/50 hover:text-white p-1 rounded-lg transition cursor-pointer"
                          aria-label="Remove uploaded file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="border border-dashed border-white/20 hover:border-amber-400/50 bg-white/[0.03] hover:bg-white/[0.06] rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer transition text-center group">
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          onChange={(e) => {
                            if (e.target.files?.[0]) setBillFile(e.target.files[0]);
                          }}
                          className="hidden"
                        />
                        <UploadCloud className="w-6 h-6 text-white/50 group-hover:text-amber-400 transition-colors mb-1.5" />
                        <span className="text-sm text-white/80 group-hover:text-white font-medium transition-colors">
                          Click to upload or drag bill / receipt
                        </span>
                        <span className="text-xs text-white/40 mt-0.5">
                          PNG, JPG, PDF up to 10MB
                        </span>
                      </label>
                    )}
                  </div>

                  {/* Section 1: Product */}
                  <div>
                    <h3 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-3">
                      Product
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="sm:col-span-2">
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Product name <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Philips Air Fryer"
                          value={form.productName}
                          onChange={(e) => setForm({ ...form, productName: e.target.value })}
                          className={`w-full bg-white/5 border text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 ${
                            errors.productName ? "border-red-500" : "border-white/15 focus:border-amber-400/60"
                          }`}
                        />
                        {errors.productName && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.productName}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Brand
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Philips"
                          value={form.brand}
                          onChange={(e) => setForm({ ...form, brand: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Category
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Electronics, Appliances"
                          value={form.category}
                          onChange={(e) => setForm({ ...form, category: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                        <p className="text-[11px] text-white/40 mt-1">e.g. Electronics, Appliances</p>
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Model number
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. HD9200/90"
                          value={form.modelNumber}
                          onChange={(e) => setForm({ ...form, modelNumber: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Serial number
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. SN12847192"
                          value={form.serialNumber}
                          onChange={(e) => setForm({ ...form, serialNumber: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Purchase */}
                  <div>
                    <h3 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-3">
                      Purchase
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Price (₹) <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          placeholder="e.g. 8999"
                          value={form.purchasePrice}
                          onChange={(e) => setForm({ ...form, purchasePrice: e.target.value })}
                          className={`w-full bg-white/5 border text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 ${
                            errors.purchasePrice ? "border-red-500" : "border-white/15 focus:border-amber-400/60"
                          }`}
                        />
                        {errors.purchasePrice && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.purchasePrice}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Purchase date <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="date"
                          value={form.purchaseDate}
                          onChange={(e) => setForm({ ...form, purchaseDate: e.target.value })}
                          className={`w-full bg-white/5 border text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 ${
                            errors.purchaseDate ? "border-red-500" : "border-white/15 focus:border-amber-400/60"
                          }`}
                        />
                        {errors.purchaseDate && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.purchaseDate}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Seller
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Amazon, Croma"
                          value={form.seller}
                          onChange={(e) => setForm({ ...form, seller: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Invoice number
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. INV-98231"
                          value={form.invoiceNumber}
                          onChange={(e) => setForm({ ...form, invoiceNumber: e.target.value })}
                          className="w-full bg-white/5 border border-white/15 focus:border-amber-400/60 text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Protection */}
                  <div>
                    <h3 className="text-xs font-semibold text-white/90 uppercase tracking-wider mb-3">
                      Protection
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Warranty (months) <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          value={form.warrantyMonths}
                          onChange={(e) => setForm({ ...form, warrantyMonths: e.target.value })}
                          className={`w-full bg-white/5 border text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 ${
                            errors.warrantyMonths ? "border-red-500" : "border-white/15 focus:border-amber-400/60"
                          }`}
                        />
                        <p className="text-[11px] text-white/40 mt-1">
                          {form.warrantyMonths
                            ? `${form.warrantyMonths} = ${(Number(form.warrantyMonths) / 12).toFixed(1).replace(".0", "")} year`
                            : "e.g. 12 = 1 year"}
                        </p>
                        {errors.warrantyMonths && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.warrantyMonths}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-medium text-white/80 block mb-1">
                          Return window (days) <span className="text-red-400">*</span>
                        </label>
                        <input
                          type="number"
                          value={form.returnDays}
                          onChange={(e) => setForm({ ...form, returnDays: e.target.value })}
                          className={`w-full bg-white/5 border text-white rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-amber-400/50 ${
                            errors.returnDays ? "border-red-500" : "border-white/15 focus:border-amber-400/60"
                          }`}
                        />
                        <p className="text-[11px] text-white/40 mt-1">
                          {form.returnDays
                            ? `${form.returnDays} = ${form.returnDays}-day return`
                            : "e.g. 7 = 7-day return"}
                        </p>
                        {errors.returnDays && (
                          <p className="text-[11px] text-red-400 mt-1">{errors.returnDays}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {serverError && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs text-center">
                      {serverError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-neutral-950 hover:bg-neutral-900 border border-white/20 hover:border-white/40 text-white font-medium py-3 rounded-xl transition cursor-pointer shadow-xl disabled:opacity-50"
                  >
                    {loading ? "Saving Product..." : "Save product"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
