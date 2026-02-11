"use client";

import { useState } from "react";

const PRODUCTS = [
  { id: 1, name: "Pure Forest Honey", price: 25, img: "/n1.jpeg", category: "Sweeteners", color: "from-amber-400 to-orange-600" },
  { id: 2, name: "Organic Walnuts", price: 35, img: "/n2.jpeg", category: "Nuts", color: "from-emerald-400 to-green-700" },
  { id: 3, name: "Cold Pressed Olive Oil", price: 45, img: "/n3.jpeg", category: "Oils", color: "from-blue-400 to-indigo-600" },
  { id: 4, name: "Premium Saffron", price: 90, img: "/n4.jpeg", category: "Spices", color: "from-rose-400 to-red-600" },
  { id: 5, name: "Roasted Cashews", price: 30, img: "/n5.jpeg", category: "Nuts", color: "from-cyan-400 to-blue-500" },
];

const CATEGORIES = ["All", "Nuts", "Oils", "Sweeteners", "Spices"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = activeCategory === "All" 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 md:px-8">
      {/* Background poly-colored mesh */}
      <div className="fixed inset-0 -z-10 bg-slate-950">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Advanced Header & Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
              Our Collection
            </h1>
            <p className="text-slate-400">Purely organic, ethically sourced.</p>
          </div>

          {/* Multicolored Boxed Category Buttons */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                  activeCategory === cat 
                  ? "bg-emerald-500 border-emerald-400 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]" 
                  : "bg-white/5 border-white/10 text-slate-400 hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              className="group relative bg-slate-900/40 border border-white/10 rounded-[2.5rem] overflow-hidden hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image Container with 3D Zoom */}
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold border border-white/10">
                  {product.category}
                </div>
              </div>

              {/* Content Box */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 group-hover:text-emerald-400 transition-colors">
                  {product.name}
                </h3>
                <div className="flex items-center justify-between mt-6">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Price</span>
                    <span className="text-2xl font-black text-white">${product.price}</span>
                  </div>
                  
                  {/* Advanced Multi-gradient Button */}
                  <button className={`relative p-[2px] rounded-2xl bg-gradient-to-br ${product.color} hover:scale-110 active:scale-95 transition-all shadow-lg`}>
                    <div className="bg-slate-900 px-4 py-2 rounded-[14px] flex items-center gap-2 group-hover:bg-transparent transition-colors">
                      <span className="font-bold text-sm">Add to Cart</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}