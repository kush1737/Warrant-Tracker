import { useEffect, useState } from "react";
import axios from "axios";
import { getWarrantyStatus,getReturnStatus } from "../utils/dateHelpers";
const statusColor = { active: "bg-green-100 text-green-700", expiring: "bg-orange-100 text-orange-700", expired: "bg-red-100 text-red-700" };
const statusLabel = { active: "Active", expiring: "Expiring Soon", expired: "Expired" };

export default function ProductList({ onSelect }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const token = localStorage.getItem("bv_token");

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/product", {
      params: { search },
      headers: { Authorization: `Bearer ${token}` },
    });
    setProducts(res.data);
  };

  useEffect(() => { fetchProducts(); }, [search]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    await axios.delete(`http://localhost:5000/api/product/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    fetchProducts();
  };

  return (
    <div>
      <input
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-sm border rounded-lg px-3 py-2 text-sm mb-4 bg-white"
      />

      {products.length === 0 && <p className="text-gray-400 text-sm">No products yet.</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p) => {
          const w = getWarrantyStatus(p.purchaseDate, p.warrantyMonths);
          const r = getReturnStatus(p.purchaseDate, p.returnDays);
          return (
            <div key={p._id} onClick={() => onSelect(p._id)} className="bg-white rounded-lg shadow-sm p-4 cursor-pointer">
              <div className="flex justify-between items-start">
                <p className="font-semibold">{p.productName}</p>
                <button onClick={(e) => handleDelete(e, p._id)} className="text-gray-300 hover:text-red-500 text-xs">✕</button>
              </div>
              <p className="text-xs text-gray-400 mb-2">{p.brand} · {p.category}</p>
              <span className={`text-xs px-2 py-1 rounded-full ${statusColor[w.status]}`}>{statusLabel[w.status]}</span>
              {!r.expired && <p className="text-xs text-orange-500 mt-2">Return: {r.daysLeft} days left</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}