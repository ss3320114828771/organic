"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6">
      {/* --- Advanced 3D Background Elements --- */}
      <div className="absolute inset-0 -z-10">
        {/* Animated Poly-colored Orbs */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-500/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-bounce duration-[10s]"></div>
        
        {/* Grid Overlay for 3D Depth */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/50 to-slate-950"></div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content: Text & CTA */}
        <div className="text-center lg:text-left space-y-8 animate-in fade-in slide-in-from-left duration-1000">
          <div className="inline-block px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-bold tracking-widest uppercase">
            🍃 100% Pure & Organic
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] tracking-tighter">
            Nature’s Best <br />
            <span className="bg-gradient-to-r from-emerald-400 via-green-500 to-blue-500 bg-clip-text text-transparent">
              In Every Drop.
            </span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Experience the premium collection of organic honey, nuts, and oils curated by 
            <span className="text-white font-semibold"> Hafiz Sajid Syed</span>. 
            From the heart of nature to your home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Link href="/products" className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95 transition-all text-center">
              Shop Collection
            </Link>
            <Link href="/about" className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold backdrop-blur-md hover:bg-white/10 transition-all text-center">
              Our Story
            </Link>
          </div>
        </div>

        {/* Right Content: 3D Visual Composition */}
        <div className="relative hidden lg:block animate-in fade-in zoom-in duration-1000 delay-200">
          {/* Main Decorative Image (n1.jpeg used as hero visual) */}
          <div className="relative z-10 w-[450px] h-[550px] mx-auto rounded-[3rem] overflow-hidden border border-white/20 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700 group">
            <img 
              src="/n1.jpeg" 
              alt="Organic Honey" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8">
              <p className="text-white font-bold text-2xl">Premium Honey</p>
              <p className="text-emerald-400">Pure Forest Gold</p>
            </div>
          </div>

          {/* Floating Feature Boxes (The "Poly-featured" Look) */}
          <div className="absolute -top-10 -right-10 p-6 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl animate-bounce duration-[5s] z-20">
            <span className="text-3xl">⭐</span>
            <p className="text-xs font-bold text-white mt-2">Top Rated<br/>Quality</p>
          </div>

          <div className="absolute bottom-10 -left-10 p-6 rounded-3xl bg-emerald-500/20 backdrop-blur-xl border border-white/20 shadow-xl animate-pulse z-20">
            <p className="text-2xl font-black text-white">4.9/5</p>
            <p className="text-[10px] uppercase tracking-widest text-emerald-400">Customer Review</p>
          </div>
        </div>
      </div>
    </section>
  );
}