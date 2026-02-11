// src/app/page.tsx
export default function Home() {
  const images = ['/n1.jpeg', '/n2.jpeg', '/n3.jpeg', '/n4.jpeg', '/n5.jpeg'];
  
  return (
    <div className="px-6 py-12 max-w-7xl mx-auto">
      {/* 3D Animated Hero */}
      <section className="text-center py-20 animate-fade-in">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">
          Pure <span className="text-emerald-400">Organic</span> <br />
          Lifestyles.
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
          Sourced from nature, delivered with care. Experience the elite standard of organic products.
        </p>
        <button className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full font-bold shadow-lg shadow-emerald-500/20 hover:scale-110 transition-transform">
          Shop Now
        </button>
      </section>

      {/* Product Grid with Advanced Gradient Motion */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, i) => (
          <div key={i} className="group relative overflow-hidden rounded-3xl bg-slate-900 border border-white/10 hover:border-emerald-500/50 transition-all duration-500">
            <img src={img} alt="Product" className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="p-6">
              <h3 className="text-xl font-bold mb-2">Organic Premium {i + 1}</h3>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold text-emerald-400">$24.99</span>
                <button className="bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 p-[2px] rounded-lg">
                  <span className="block px-4 py-2 bg-slate-900 rounded-[6px] hover:bg-transparent transition duration-300">
                    Add to Cart
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}