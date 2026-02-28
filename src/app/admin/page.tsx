import { ArrowUpRight, ArrowDownRight, Package, ShoppingCart, Users, DollarSign } from "lucide-react";

const STATS = [
    { name: "Total Pendapatan", value: "Rp 45.231.000", change: "+12.5%", trend: "up", icon: <DollarSign className="w-6 h-6 text-white" />, color: "bg-blue-500" },
    { name: "Total Pesanan", value: "156", change: "+8.2%", trend: "up", icon: <ShoppingCart className="w-6 h-6 text-white" />, color: "bg-primary" },
    { name: "Total Pelanggan", value: "2,420", change: "+5.1%", trend: "up", icon: <Users className="w-6 h-6 text-white" />, color: "bg-purple-500" },
    { name: "Produk Terjual", value: "842", change: "-2.4%", trend: "down", icon: <Package className="w-6 h-6 text-white" />, color: "bg-orange-500" },
];

const RECENT_ORDERS = [
    { id: "#NB-847291", customer: "Amanda Sari", date: "Hari ini, 10:24", total: "Rp 355.000", status: "Dibayar" },
    { id: "#NB-847290", customer: "Budi Santoso", date: "Hari ini, 09:15", total: "Rp 120.000", status: "Diproses" },
    { id: "#NB-847289", customer: "Siti Rahma", date: "Kemarin, 16:40", total: "Rp 450.000", status: "Dikirim" },
    { id: "#NB-847288", customer: "Diana Putri", date: "Kemarin, 14:20", total: "Rp 185.000", status: "Selesai" },
];

export default function AdminDashboardPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-gray-900">Ikhtisar Penjualan</h1>
                    <p className="text-gray-500 text-sm mt-1">Pantau performa toko Anda hari ini.</p>
                </div>
                <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Hari ini</option>
                    <option>7 Hari Terakhir</option>
                    <option>30 Hari Terakhir</option>
                    <option>Tahun ini</option>
                </select>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {STATS.map((stat, i) => (
                    <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${stat.color} mr-4 flex-shrink-0`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm font-medium mb-1">{stat.name}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                            <div className={`flex items-center text-xs font-semibold ${stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                                {stat.trend === 'up' ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
                                {stat.change} vs bulan lalu
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts & Tables */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Placeholder Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-heading font-bold text-lg text-gray-900 mb-6">Grafik Penjualan</h3>
                    <div className="h-64 w-full bg-gray-50 rounded-xl flex items-center justify-center border border-dashed border-gray-200">
                        <p className="text-gray-400 font-medium">Area Grafik Penjualan (Membutuhkan Recharts/Chart.js)</p>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-heading font-bold text-lg text-gray-900">Pesanan Baru</h3>
                        <a href="/admin/orders" className="text-sm font-semibold text-primary hover:text-primary-hover">Lihat Semua</a>
                    </div>

                    <div className="space-y-4">
                        {RECENT_ORDERS.map((order, i) => (
                            <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                <div>
                                    <p className="font-semibold text-gray-900 text-sm">{order.customer}</p>
                                    <p className="text-xs text-gray-500">{order.id} • {order.date}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-gray-900 text-sm mb-1">{order.total}</p>
                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider
                    ${order.status === 'Dibayar' ? 'bg-blue-100 text-blue-600'
                                            : order.status === 'Diproses' ? 'bg-orange-100 text-orange-600'
                                                : order.status === 'Dikirim' ? 'bg-purple-100 text-purple-600'
                                                    : 'bg-green-100 text-green-600'}
                  `}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
