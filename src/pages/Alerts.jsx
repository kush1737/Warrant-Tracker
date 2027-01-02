import { useEffect, useState } from "react";
import axios from "axios";
import { Bell, ShieldCheck, Clock } from "lucide-react";
import PageShell from "../Components/PageShell";
import { getWarrantyStatus, getReturnStatus } from "../utils/dateHelpers";

// "5 days left" -> red when 7 days or less, orange otherwise
const urgency = (days) => (days <= 7 ? "border-red-500 text-red-600" : "border-orange-400 text-orange-600");
const dayText = (days) => (days === 0 ? "Last day today" : days === 1 ? "1 day left" : `${days} days left`);
const endDate = (days) => new Date(Date.now() + days * 86400000).toLocaleDateString();

function AlertCard({ p, days, label }) {
  return (
    <div data-reveal className={`bg-white rounded-xl shadow-sm p-4 border-l-4 flex justify-between items-center gap-3 ${urgency(days)}`}>
      <div className="min-w-0">
        <p className="font-semibold text-gray-800 truncate">{p.productName}</p>
        <p className="text-xs text-gray-400">{p.brand} · {p.category}</p>
        <p className="text-xs text-gray-500 mt-1">{label} on {endDate(days)}</p>
      </div>
      <span className="text-sm font-bold whitespace-nowrap">{dayText(days)}</span>
    </div>
  );
}

function Group({ icon: Icon, title, empty, children, count }) {
  return (
    <section className="mb-8">
      <h2 data-reveal className="flex items-center gap-2 text-white font-semibold mb-3">
        <Icon size={18} /> {title}
        <span className="ml-1 text-xs bg-white/15 px-2 py-0.5 rounded-full">{count}</span>
      </h2>
      {count === 0 ? <p data-reveal className="text-white/50 text-sm">{empty}</p> : <div className="grid gap-3 sm:grid-cols-2">{children}</div>}
    </section>
  );
}

export default function Alerts() {
  const [products, setProducts] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}/product`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("bv_token")}` },
    }).then((res) => setProducts(res.data)).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  // warranties ending within 30 days
  const warranty = products
    .map((p) => ({ p, ...getWarrantyStatus(p.purchaseDate, p.warrantyMonths) }))
    .filter((x) => x.status === "expiring")
    .sort((a, b) => a.daysLeft - b.daysLeft);

  // return windows ending within 7 days
  const returns = products
    .map((p) => ({ p, ...getReturnStatus(p.purchaseDate, p.returnDays) }))
    .filter((x) => !x.expired && x.daysLeft <= 7)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <PageShell icon={Bell} title="Alerts & Reminders" subtitle="Warranties and return windows that need your attention." deps={[loaded]}>
      {loaded && warranty.length === 0 && returns.length === 0 && (
        <div data-reveal className="bg-white rounded-xl p-8 text-center mb-8">
          <ShieldCheck className="mx-auto text-success mb-2" size={36} />
          <p className="font-semibold text-gray-800">All clear</p>
          <p className="text-sm text-gray-400">No warranty or return deadline in the near future.</p>
        </div>
      )}

      <Group icon={ShieldCheck} title="Warranty ending in 30 days" count={warranty.length} empty="No warranty is about to end.">
        {warranty.map((x) => <AlertCard key={x.p._id} p={x.p} days={x.daysLeft} label="Warranty ends" />)}
      </Group>

      <Group icon={Clock} title="Return window ending soon (7 days)" count={returns.length} empty="No return window is about to close.">
        {returns.map((x) => <AlertCard key={x.p._id} p={x.p} days={x.daysLeft} label="Return closes" />)}
      </Group>
    </PageShell>
  );
}
