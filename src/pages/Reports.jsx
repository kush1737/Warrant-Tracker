import { useEffect, useState } from "react";
import axios from "axios";
import { ChartColumn, Wallet, Layers, TrendingUp } from "lucide-react";
import PageShell from "../Components/PageShell";

export default function Reports() {
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/product`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("bv_token")}` },
    }).then((res) => setProducts(res.data)).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  // add up the price of every product, category by category
  const groups = {};
  products.forEach((p) => {
    const name = (p.category || "").trim() || "Uncategorized";
    const key = name.toLowerCase();
    groups[key] = groups[key] || { name, count: 0, total: 0 };
    groups[key].count += 1;
    groups[key].total += p.purchasePrice || 0;
  });
  const rows = Object.values(groups).sort((a, b) => b.total - a.total);
  const grandTotal = rows.reduce((sum, r) => sum + r.total, 0);
  const biggest = rows[0]?.total || 1; // the longest bar belongs to the biggest category

  const stats = [
    { label: "Total spent", value: `₹${grandTotal.toLocaleString()}`, icon: Wallet },
    { label: "Categories", value: rows.length, icon: Layers },
    { label: "Top category", value: rows[0]?.name || "—", icon: TrendingUp },
  ];

  return (
    <PageShell icon={ChartColumn} title="Reports" subtitle="See where your money went, category by category." deps={[loaded]}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} data-reveal className="bg-white rounded-xl shadow-sm p-4 flex items-center gap-3">
            <span className="p-2.5 rounded-lg bg-primary/10 text-primary"><Icon size={20} /></span>
            <div className="min-w-0">
              <p className="text-lg font-bold text-gray-800 truncate">{value}</p>
              <p className="text-xs text-gray-400">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div data-reveal className="bg-white rounded-xl shadow-sm p-4 sm:p-6">
        <h2 className="font-semibold text-gray-800 mb-4">Spend by category</h2>
        {rows.length === 0 ? (
          <p className="text-sm text-gray-400">No products yet. Add a product to see your report.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left min-w-[480px]">
              <thead className="text-gray-400 border-b border-gray-200">
                <tr>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Products</th>
                  <th className="py-2 pr-3 text-right">Total spent</th>
                  <th className="py-2 pl-3 w-2/5">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((r) => {
                  const pct = grandTotal ? Math.round((r.total / grandTotal) * 100) : 0;
                  return (
                    <tr key={r.name}>
                      <td className="py-3 pr-3 font-medium text-gray-800">{r.name}</td>
                      <td className="py-3 pr-3 text-gray-500">{r.count}</td>
                      <td className="py-3 pr-3 text-right text-gray-800">₹{r.total.toLocaleString()}</td>
                      <td className="py-3 pl-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-2.5 bg-gray-100 rounded-full overflow-hidden">
                            <div data-bar className="h-full bg-primary rounded-full" style={{ width: `${Math.round((r.total / biggest) * 100)}%` }} />
                          </div>
                          <span className="text-xs text-gray-400 w-9 text-right">{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </PageShell>
  );
}
