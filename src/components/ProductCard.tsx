"use client";

import React from 'react';

interface ProductProps {
  name: string;
  price: number;
  image: string;
  category: string;
  gradient: string; // e.g., "from-emerald-400 to-cyan-500"
}

export default function ProductCard({ name, price, image, category, gradient }: ProductProps) {
  return (
    <div className="group relative w-full h-[450px] rounded-[2.5rem] bg-slate-900/40 border border-white/10 overflow-hidden transition-all duration-500 hover:border-white/30 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:-translate-y-2">
      
      {/* 1. Image Layer with 3D Zoom */}
      <div className="relative h-2/3 w-full overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
        />
        
        {/* Floating Category Tag */}
        <div className="absolute top-5 left-5 px-4 py-1.5 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-[10px] font-black uppercase tracking-widest text-white/80">
          {category}
        </div>
      </div>

      {/* 2. Glassmorphic Content Section */}
      <div className="relative h-1/3 w-full p-6 flex flex-col justify-between bg-gradient-to-b from-transparent to-slate-950/80">
        
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors duration-300">
            {name}
          </h3>
          <p className="text-slate-500 text-xs font-medium">Certified Organic Product</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">Price</span>
            <span className="text-2xl font-black text-white">${price}</span>
          </div>

          {/* 3. Advanced Multicolored Boxed Button */}
          <button className="relative group/btn overflow-hidden rounded-2xl p-[2px] transition-transform active:scale-90">
            {/* Animated Gradient Border */}
            <div className={`absolute inset-0 bg-gradient-to-r ${gradient} animate-gradient-x`}></div>
            
            {/* Inner Button Content */}
            <div className="relative px-5 py-3 rounded-[14px] bg-slate-900 transition-colors group-hover/btn:bg-transparent">
              <span className="text-sm font-bold text-white flex items-center gap-2">
                Add to Cart
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="bottom-12 M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 4. Background Glow Interaction */}
      <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r ${gradient} opacity-0 group-hover:opacity-20 blur-[60px] transition-opacity duration-500`}></div>
    </div>
  );
}