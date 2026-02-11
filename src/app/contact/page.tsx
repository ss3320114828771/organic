"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Message Sent Successfully!");
    setTimeout(() => setStatus(""), 3000);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-12 px-6">
      {/* Background poly-colored glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-4xl h-96 bg-gradient-to-b from-emerald-500/10 to-transparent blur-[100px]"></div>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-green-300 via-emerald-500 to-teal-200 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-slate-400 text-lg">Have questions? We're here to help you live naturally.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Contact Form - Glassmorphic Box */}
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl animate-in slide-in-from-left duration-700">
            <h2 className="text-2xl font-bold mb-6 text-emerald-400">Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-900/50 border border-white/10 focus:border-emerald-500 outline-none transition-all"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-slate-900/50 border border-white/10 focus:border-emerald-500 outline-none transition-all"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-5 py-4 rounded-2xl bg-slate-900/50 border border-white/10 focus:border-emerald-500 outline-none transition-all"
              />
              <textarea
                placeholder="How can we help?"
                rows={4}
                className="w-full px-5 py-4 rounded-2xl bg-slate-900/50 border border-white/10 focus:border-emerald-500 outline-none transition-all resize-none"
              ></textarea>
              
              <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-blue-600 font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-emerald-500/20">
                Send Message
              </button>
              {status && <p className="text-center text-emerald-400 animate-pulse">{status}</p>}
            </form>
          </div>

          {/* Directions & Info Section */}
          <div className="space-y-8 animate-in slide-in-from-right duration-700">
            <div className="p-8 rounded-3xl bg-slate-900/40 border border-white/5">
              <h2 className="text-2xl font-bold mb-6">Our Location</h2>
              <div className="space-y-4 text-slate-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">📍</div>
                  <p>123 Organic Lane, Nature City, PK 54000</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">📞</div>
                  <p>+92 300 1234567</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">✉️</div>
                  <p>hello@hafizorganic.com</p>
                </div>
              </div>
            </div>

            {/* Directions Map Placeholder (3D Look) */}
            <div className="relative h-64 rounded-3xl overflow-hidden border border-white/10 group">
              <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                {/* Replace the src with a real Google Maps Embed Link if available */}
                <iframe
                  title="Store Location"
                  className="w-full h-full grayscale contrast-125 opacity-60 group-hover:opacity-100 group-hover:grayscale-0 transition-all duration-700"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.5657351184315!2d74.3004391!3d31.4805335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDI4JzUwLjAiTiA3NMKwMTgnMDEuNiJF!5e0!3m2!1sen!2s!4v1625000000000!5m2!1sen!2s"
                  loading="lazy"
                ></iframe>
              </div>
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10">
                <p className="text-xs text-white/70 font-medium">Click map for live directions</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}