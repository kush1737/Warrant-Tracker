import { Info, ShieldCheck, Clock, Receipt, Wrench, Bell, ChartColumn, Bot } from "lucide-react";
import PageShell from "../Components/PageShell";

const features = [
  { icon: ShieldCheck, title: "Warranty countdown", text: "See exactly how many days of warranty are left on every product." },
  { icon: Clock, title: "Return tracker", text: "Never miss the short window in which you can return a product." },
  { icon: Receipt, title: "Bill vault", text: "Keep a photo or PDF of every bill safely next to the product." },
  { icon: Wrench, title: "Service history", text: "Log repairs and servicing and watch the total cost add up." },
  { icon: Bell, title: "Alerts", text: "Get a clear list of warranties and returns that are ending soon." },
  { icon: ChartColumn, title: "Reports", text: "Understand where your money went with a spend-by-category report." },
];

const steps = [
  { title: "Create your account", text: "Sign up in a few seconds. Your vault is private to you." },
  { title: "Add a product", text: "Enter the details and attach a photo or PDF of the bill." },
  { title: "We do the counting", text: "Warranty and return countdowns are calculated automatically." },
  { title: "Stay ahead", text: "Check Alerts, add service records and review your Reports." },
];

export default function About() {
  return (
    <PageShell icon={Info} title="About Bill Vault" subtitle="Never lose a bill. Never miss a warranty.">
      <p data-reveal className="text-white/80 leading-relaxed max-w-2xl mb-10">
        Bill Vault keeps every purchase in one safe place: the product, the bill, the warranty,
        the return window and every repair. Instead of searching through emails, galleries and
        old paper, you open your vault and everything is already there.
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} data-reveal className="rounded-2xl p-5 bg-white/10 border border-white/15 hover:bg-white/15 hover:-translate-y-1 transition">
            <span className="inline-flex p-2.5 rounded-xl bg-white/10 text-white mb-3"><Icon size={20} /></span>
            <h3 className="font-semibold text-white mb-1">{title}</h3>
            <p className="text-sm text-white/60">{text}</p>
          </div>
        ))}
      </div>

      <h2 data-reveal className="text-xl font-bold text-white mb-6">How it works</h2>
      <div className="relative pl-12 mb-12">
        <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-white/15" />
        <div data-line className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-white" />
        {steps.map((s, i) => (
          <div key={s.title} data-reveal className="relative mb-8 last:mb-0">
            <span className="absolute -left-12 top-0 w-10 h-10 rounded-full bg-white text-black font-bold flex items-center justify-center">{i + 1}</span>
            <h3 className="font-semibold text-white">{s.title}</h3>
            <p className="text-sm text-white/60">{s.text}</p>
          </div>
        ))}
      </div>

      <div data-reveal className="rounded-2xl p-5 bg-white/10 border border-white/15 flex items-start gap-4">
        <span className="p-2.5 rounded-xl bg-white/10 text-white"><Bot size={22} /></span>
        <div>
          <h3 className="font-semibold text-white">AI bill scanner <span className="ml-2 text-[10px] uppercase bg-amber-400/20 text-amber-300 px-2 py-0.5 rounded-full align-middle">Under development</span></h3>
          <p className="text-sm text-white/60 mt-1">Soon you will be able to upload a bill and have the details filled in automatically.</p>
        </div>
      </div>
    </PageShell>
  );
}
