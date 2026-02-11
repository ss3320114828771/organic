"use client";

import Image from "next/image";

export default function AboutPage() {
  const values = [
    { title: "100% Organic", desc: "Purely sourced from certified farms.", color: "from-green-400 to-emerald-600" },
    { title: "Eco-Friendly", desc: "Sustainable packaging for a better planet.", color: "from-blue-400 to-cyan-600" },
    { title: "Fast Delivery", desc: "Freshness delivered to your doorstep.", color: "from-orange-400 to-red-500" }
  ];

  return (
    <div className="relative min-h-screen pt-20 pb-12 overflow-hidden">
      {/* 3D Background Decoration */}
      <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Our Journey to <br />
            <span className="bg-gradient-to-r from-emerald-400 via-green-500 to-teal-400 bg-clip-text text-transparent">
              Organic Excellence
            </span>
          </h1>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Hafiz Sajid Syed Organic Store was founded on the principle of bringing the purest 
            gifts of nature back to the modern table. We believe health is wealth, and it starts with what you eat.
          </p>
        </div>

        {/* Story Section - Mobile Responsive Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="relative group overflow-hidden rounded-3xl border border-white/10">
            {/* Using n5.jpeg as the representative about image */}
            <img 
              src="/n5.jpeg" 
              alt="Organic Farming" 
              className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60"></div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-emerald-400">Why Choose Us?</h2>
            <p className="text-slate-300">
              In a world full of processed foods, we stand as a bridge to the soil. Every product 
              bearing our name is rigorously tested for purity, ensuring you get the nutrients 
              your body deserves without the chemicals it doesn't.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                <span className="text-emerald-400 font-bold">10k+</span>
                <p className="text-sm text-slate-400">Happy Customers</p>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                <span className="text-cyan-400 font-bold">50+</span>
                <p className="text-sm text-slate-400">Certified Products</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section - Multi-colored Boxed Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-white/20 hover:-translate-y-2 transition-all duration-300 text-center"
            >
              <div className={`w-12 h-12 mx-auto mb-6 rounded-full bg-gradient-to-br ${value.color} blur-sm`}></div>
              <h3 className="text-xl font-bold mb-3">{value.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}