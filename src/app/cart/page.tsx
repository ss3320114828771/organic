"use client";

import { useState } from "react";
import Link from "next/link";

// Mock data based on your requirements (n1, n2, n3)
const initialCart = [
  { id: 1, name: "Premium Honey", price: 25.0, img: "/n1.jpeg", qty: 1 },
  { id: 2, name: "Organic Almonds", price: 40.0, img: "/n2.jpeg", qty: 2 },
  { id: 3, name: "Pure Olive Oil", price: 15.0, img: "/n3.jpeg", qty: 1 },
];

export default function CartPage() {
  const [cart, setCart] = useState(initialCart);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 5.0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* Background Glows */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-[120px]"></div>
      </div>

      <h1 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-white to-slate-500 bg-clip-text text-transparent">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Product List Section */}
        <div className="lg:col-span-2 space-y-6">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col sm:flex-row items-center gap-6 p-5 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all duration-300"
              >
                <div className="w-full sm:w-32 h-32 rounded-2xl overflow-hidden bg-slate-800">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-xl font-bold text-white">{item.name}</h3>
                  <p className="text-emerald-400 font-medium">${item.price.toFixed(2)}</p>
                </div>

                <div className="flex items-center gap-4 bg-slate-900/50 rounded-xl p-2 border border-white/5">
                  <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition">-</button>
                  <span className="font-bold w-4 text-center">{item.qty}</span>
                  <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition">+</button>
                </div>

                <button className="text-slate-500 hover:text-red-400 transition-colors p-2">
                  ✕
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/20">
              <p className="text-slate-400 mb-6">Your cart is currently empty.</p>
              <Link href="/products" className="text-emerald-400 hover:underline">Continue Shopping →</Link>
            </div>
          )}
        </div>

        {/* Summary Sidebar (Advanced UI) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-slate-300 mb-8">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-white">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-white">${shipping.toFixed(2)}</span>
              </div>
              <div className="h-px bg-white/10 my-4"></div>
              <div className="flex justify-between text-xl font-bold text-white">
                <span>Total</span>
                <span className="text-emerald-400">${total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold shadow-lg shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all">
              Proceed to Checkout
            </button>

            <div className="mt-6 flex justify-center gap-4">
               {/* Small trust badges */}
               <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center text-[10px] text-slate-500">SSL</div>
               <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center text-[10px] text-slate-500">VISA</div>
               <div className="w-8 h-8 bg-white/5 rounded-md flex items-center justify-center text-[10px] text-slate-500">MC</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}