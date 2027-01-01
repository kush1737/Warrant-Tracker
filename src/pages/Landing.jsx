import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import BlackHoleHeroSection from "../Components/blackhole-hero-section";
import { ShieldCheck, ArrowRight, Check, Package, Wrench } from "lucide-react";

export default function Landing() {
  const { user, logout } = useAuth();

  return (
    <div className="relative min-h-screen text-white flex flex-col justify-between overflow-x-hidden selection:bg-amber-400 selection:text-black">
      {/* Background layer: Black hole WebGL canvas + subtle dot grid & cosmic glow */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        <BlackHoleHeroSection className="w-full h-full" />
        <div className="absolute inset-0 bg-dot-grid opacity-25 pointer-events-none" />
        <div className="absolute top-1/4 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Top Header / Navigation */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 sm:py-8 flex items-center justify-between relative z-20">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src="/logo.png"
            alt="Bill Vault"
            className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
          />
          <span className="font-bold text-white text-lg sm:text-xl tracking-tight">
            Bill Vault
          </span>
        </Link>

        <nav className="flex items-center gap-5 sm:gap-8 text-sm">
          <Link
            to="/about"
            className="text-white/75 hover:text-white transition-colors"
          >
            About
          </Link>
          {user ? (
            <>
              <Link
                to="/vault"
                className="text-white/75 hover:text-white transition-colors hidden sm:inline"
              >
                Vault
              </Link>
              <button
                onClick={() => logout()}
                className="text-red-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                Log out
              </button>
              <Link
                to="/vault"
                className="px-4 sm:px-5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all shadow-md"
              >
                My Vault
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-white/75 hover:text-white transition-colors"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="px-4 sm:px-5 py-2 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-white/20 text-white font-medium text-xs sm:text-sm backdrop-blur-md transition-all shadow-md"
              >
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <main className="w-full max-w-7xl mx-auto px-6 py-8 sm:py-12 lg:py-16 flex-1 flex flex-col justify-center relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 xl:col-span-6 flex flex-col items-start text-left">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-xs sm:text-sm text-white/90 mb-6 shadow-sm">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className="font-medium tracking-wide">Warranty & Bill Vault</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-serif-hero text-white tracking-tight leading-[1.12] mb-6">
              <span className="block font-medium">Never lose a bill.</span>
              <span className="block italic text-amber-300 font-normal">
                Never miss a
              </span>
              <span className="block italic text-amber-300 font-normal">
                warranty.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-white/70 text-base sm:text-lg max-w-lg leading-relaxed mb-8">
              Keep every purchase, bill, warranty and repair in one safe place, and see exactly how many days are left.
            </p>

            {/* CTA Buttons */}
            <div className="flex items-center gap-4 flex-wrap mb-8">
              <Link
                to={user ? "/vault" : "/signup"}
                className="px-6 py-3.5 rounded-2xl bg-neutral-950 hover:bg-neutral-900 text-white font-medium border border-white/25 hover:border-white/40 shadow-2xl transition-all flex items-center gap-2 group cursor-pointer"
              >
                <span>{user ? "Open your vault" : "Create your vault"}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-white/80" />
              </Link>
              {!user && (
                <Link
                  to="/login"
                  className="px-6 py-3.5 rounded-2xl bg-white hover:bg-white/90 text-neutral-900 font-semibold transition-all cursor-pointer shadow-lg"
                >
                  Log in
                </Link>
              )}
            </div>

            {/* Trust Checklist */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/70">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Free to use</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Private to you</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Works on your phone</span>
              </div>
            </div>
          </div>

          {/* Right Column: Floating Preview Cards */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex justify-center items-center py-6 lg:py-0">
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-none lg:w-[480px] lg:h-[460px] flex flex-col gap-5 sm:gap-6 lg:block">
              
              {/* Card 1: Samsung TV */}
              <div className="animate-float-1 lg:absolute lg:top-0 lg:left-2 z-20 glass-card rounded-2xl p-4 sm:p-5 w-full lg:w-[320px] shadow-2xl backdrop-blur-2xl border border-white/25 bg-white/[0.08] hover:border-white/40 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                    <Package className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold text-sm sm:text-base leading-snug truncate">
                      Samsung 55" QLED TV
                    </h3>
                    <p className="text-white/50 text-xs mt-0.5">Samsung Electronics</p>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-white/50 font-medium">Warranty</span>
                    <span className="text-white/90 font-medium">247 days left</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/10 rounded-full mt-1.5 overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full w-[68%]" />
                  </div>
                </div>

                <div className="mt-3.5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Active
                  </span>
                </div>
              </div>

              {/* Card 2: iPhone 15 */}
              <div className="animate-float-2 lg:absolute lg:top-24 lg:right-2 z-30 glass-card rounded-2xl p-4 w-full sm:w-auto sm:self-end lg:w-[230px] shadow-2xl backdrop-blur-2xl border border-white/25 bg-white/[0.08] hover:border-white/40 transition-colors">
                <h3 className="text-white font-semibold text-sm sm:text-base leading-snug">
                  iPhone 15
                </h3>
                <p className="text-white/50 text-xs mt-0.5">Apple · Mobile</p>
                <div className="mt-3">
                  <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-medium bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Return: 3 days left
                  </span>
                </div>
              </div>

              {/* Card 3: LG Split AC */}
              <div className="animate-float-3 lg:absolute lg:bottom-4 lg:left-8 z-10 glass-card rounded-2xl p-4 sm:p-5 w-full lg:w-[320px] shadow-2xl backdrop-blur-2xl border border-white/25 bg-white/[0.08] hover:border-white/40 transition-colors">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                    <Wrench className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-semibold text-sm sm:text-base leading-snug truncate">
                      LG Split AC
                    </h3>
                    <p className="text-white/50 text-xs mt-0.5">Gas refill · ₹1,200</p>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                  <span>Total spent on repairs:</span>
                  <span className="text-white/90 font-medium">₹2,400</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </main>

      {/* Subtle bottom padding / credit */}
      <footer className="w-full py-4 text-center text-xs text-white/30 relative z-10">
        © {new Date().getFullYear()} Bill Vault. All rights reserved.
      </footer>
    </div>
  );
}
