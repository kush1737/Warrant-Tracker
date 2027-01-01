import { useEffect, useState } from "react";
import axios from "axios";
import { getWarrantyStatus } from "../utils/dateHelpers";
import BlackHoleHeroSection from "./blackhole-hero-section";
export default function Dashboard() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/product", {
      headers: { Authorization: `Bearer ${localStorage.getItem("bv_token")}` },
    }).then((res) => setProducts(res.data)).catch(() => {});
  }, []);

  const totalSpent = products.reduce((s, p) => s + (p.purchasePrice || 0), 0);
  const expiring = products.filter((p) => getWarrantyStatus(p.purchaseDate, p.warrantyMonths).status === "expiring");

  return (
    <>
    <BlackHoleHeroSection/>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
      <div className="bg-white rounded-lg p-4 text-center shadow-sm">
        <p className="text-xl font-bold">{products.length}</p>
        <p className="text-xs text-gray-400">Products</p>
      </div>
      <div className="bg-white rounded-lg p-4 text-center shadow-sm">
        <p className="text-xl font-bold">₹{totalSpent.toLocaleString()}</p>
        <p className="text-xs text-gray-400">Total Spent</p>
      </div>
      <div className="bg-white rounded-lg p-4 text-center shadow-sm">
        <p className="text-xl font-bold text-orange-500">{expiring.length}</p>
        <p className="text-xs text-gray-400">Expiring Soon</p>
      </div>
    </div>
    </>
  );
}