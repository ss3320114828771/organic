"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 border-t border-white/10 bg-slate-950/50 backdrop-blur-xl overflow-hidden">
      {/* Decorative Gradient Glow behind the footer */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Hafiz Sajid Syed
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Bringing the purest organic treasures from nature's heart directly to your doorstep. Quality you can trust, health you can feel.
            </p>
            <div className="flex gap-4">
              {/* Social Icons - Animated Glass Boxes */}
              {['FB', 'IG', 'TW', 'YT'].map((social) => (
                <div key={social} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold hover:bg-emerald-500 hover:border-emerald-400 hover:-translate-y-1 transition-all cursor-pointer">
                  {social}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6">Quick Shop</h3>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="/products" className="hover:text-emerald-400 transition">All Products</Link></li>
              <li><Link href="/products" className="hover:text-emerald-400 transition">Organic Honey</Link></li>
              <li><Link href="/products" className="hover:text-emerald-400 transition">Dry Fruits</Link></li>
              <li><Link href="/products" className="hover:text-emerald-400 transition">Essential Oils</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-bold mb-6">Support</h3>
            <ul className="space-y-4 text-slate-400 text-sm">
              <li><Link href="/about" className="hover:text-emerald-400 transition">Our Story</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition">Contact Us</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition">Store Directions</Link></li>
              <li><Link href="/admin/login" className="hover:text-emerald-400 transition">Admin Login</Link></li>
            </ul>
          </div>

          {/* Newsletter - Advanced Form */}
          <div className="space-y-6">
            <h3 className="text-white font-bold">Newsletter</h3>
            <p className="text-slate-400 text-sm">Subscribe for organic health tips and exclusive offers.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Enter email"
                className="w-full bg-slate-900 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-emerald-500 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-emerald-500 rounded-xl text-xs font-bold hover:bg-emerald-400 transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} Hafiz Sajid Syed Organic Store. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}