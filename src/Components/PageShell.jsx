import { useRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import useReveal from "../utils/useReveal";

// Same look as the Home page: Navbar + glass card + Footer. Used by the new pages.
export default function PageShell({ icon: Icon, title, subtitle, deps = [], children }) {
  const page = useRef(null);
  useReveal(page, deps);

  return (
    <div ref={page} className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 glass-card m-6 rounded-2xl max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
        <div data-reveal className="mb-8">
          <div className="flex items-center gap-3">
            {Icon && <span className="p-2.5 rounded-xl bg-white/10 text-white"><Icon size={22} /></span>}
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{title}</h1>
          </div>
          {subtitle && <p className="text-white/60 mt-2 text-sm sm:text-base">{subtitle}</p>}
        </div>
        {children}
      </main>
      <Footer />
    </div>
  );
}
