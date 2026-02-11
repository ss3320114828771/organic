// src/components/Navbar.tsx
"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-black/30 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">
          Hafiz Sajid Organic
        </h1>
        
        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 font-medium">
          <Link href="/" className="hover:text-green-400 transition">Home</Link>
          <Link href="/products" className="hover:text-green-400 transition">Products</Link>
          <Link href="/about" className="hover:text-green-400 transition">About</Link>
          <Link href="/contact" className="hover:text-green-400 transition">Contact</Link>
          <Link href="/cart" className="bg-green-600 px-4 py-1 rounded-full hover:bg-green-500 transition">Cart (0)</Link>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white focus:outline-none">
          <span className="text-2xl">{isOpen ? '✕' : '☰'}</span>
        </button>
      </div>

      {/* Mobile Menu - Advanced Slide Down */}
      {isOpen && (
        <div className="md:hidden bg-slate-900/95 p-6 space-y-4 text-center animate-in slide-in-from-top duration-300">
          <Link href="/" onClick={() => setIsOpen(false)} className="block text-xl">Home</Link>
          <Link href="/products" onClick={() => setIsOpen(false)} className="block text-xl">Products</Link>
          <Link href="/cart" onClick={() => setIsOpen(false)} className="block text-xl font-bold text-green-400">Your Cart</Link>
          <Link href="/admin/login" onClick={() => setIsOpen(false)} className="block text-sm opacity-50">Admin Login</Link>
        </div>
      )}
    </nav>
  );
}