// src/app/admin/dashboard/page.tsx
export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-slate-900 p-6 hidden md:block border-r border-white/5">
        <h2 className="text-xl font-bold mb-8 text-emerald-500">Admin Panel</h2>
        <ul className="space-y-4">
          <li className="text-white font-medium cursor-pointer">📦 Inventory</li>
          <li className="text-slate-400 hover:text-white cursor-pointer transition">💰 Orders</li>
          <li className="text-slate-400 hover:text-white cursor-pointer transition">👥 Users</li>
        </ul>
      </aside>
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Store Overview</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           {/* Multicolored Stat Boxes */}
           <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-xl">Total Sales: $12,450</div>
           <div className="p-6 rounded-2xl bg-gradient-to-br from-orange-600 to-red-600 shadow-xl">New Orders: 14</div>
           <div className="p-6 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 shadow-xl">Active Users: 890</div>
        </div>
      </main>
    </div>
  );
}