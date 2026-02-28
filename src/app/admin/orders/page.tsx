"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Eye, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const ORDERS = [
    { id: "NB-847291", customer: "Amanda Sari", date: "28 Feb 2026, 10:24", total: 355000, items: 3, payment: "QRIS", status: "Dibayar" },
    { id: "NB-847290", customer: "Budi Santoso", date: "28 Feb 2026, 09:15", total: 120000, items: 1, payment: "Transfer BCA", status: "Menunggu" },
    { id: "NB-847289", customer: "Siti Rahma", date: "27 Feb 2026, 16:40", total: 450000, items: 4, payment: "Kartu Kredit", status: "Dikirim" },
    { id: "NB-847288", customer: "Diana Putri", date: "27 Feb 2026, 14:20", total: 185000, items: 1, payment: "QRIS", status: "Selesai" },
    { id: "NB-847287", customer: "Joko Anwar", date: "26 Feb 2026, 11:10", total: 295000, items: 2, payment: "Transfer Mandiri", status: "Selesai" },
];

export default function AdminOrdersPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const formatPrice = (price: number) => new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Menunggu': return 'bg-yellow-100 text-yellow-700';
            case 'Dibayar': return 'bg-blue-100 text-blue-700';
            case 'Diproses': return 'bg-orange-100 text-orange-700';
            case 'Dikirim': return 'bg-purple-100 text-purple-700';
            case 'Selesai': return 'bg-green-100 text-green-700';
            case 'Dibatalkan': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-gray-900">Pesanan Masuk</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola dan update status pesanan pelanggan.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="bg-white">Ekspor Data</Button>
                </div>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-96">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari ID Pesanan atau Nama Pelanggan..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:bg-white focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="flex w-full sm:w-auto gap-2 overflow-x-auto hide-scrollbar">
                    {['Semua', 'Menunggu', 'Dibayar', 'Dikirim', 'Selesai'].map(tab => (
                        <button key={tab} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap ${tab === 'Semua' ? 'bg-gray-100 text-gray-900' : 'text-gray-500 hover:bg-gray-50'}`}>
                            {tab}
                        </button>
                    ))}
                    <Button variant="outline" className="ml-2 flex-shrink-0 h-10 px-4 text-sm bg-gray-50 border-gray-200">
                        <Filter className="w-4 h-4 mr-2" /> Filter Lanjutan
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50/50 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-semibold">
                                <th className="p-4 pl-6 text-center w-12">
                                    <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                </th>
                                <th className="p-4">Order ID & Waktu</th>
                                <th className="p-4">Pelanggan</th>
                                <th className="p-4">Total & Info</th>
                                <th className="p-4">Pembayaran</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right pr-6">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {ORDERS.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="p-4 pl-6 text-center">
                                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    </td>
                                    <td className="p-4">
                                        <p className="font-bold text-gray-900">{order.id}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{order.date}</p>
                                    </td>
                                    <td className="p-4">
                                        <p className="font-semibold text-gray-900 line-clamp-1">{order.customer}</p>
                                        <Link href="#" className="text-xs text-primary hover:underline">Lihat riwayat</Link>
                                    </td>
                                    <td className="p-4">
                                        <p className="font-bold text-gray-900">{formatPrice(order.total)}</p>
                                        <p className="text-xs text-gray-500 mt-0.5">{order.items} produk</p>
                                    </td>
                                    <td className="p-4 text-gray-600 font-medium">
                                        {order.payment}
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4 pr-6 text-right">
                                        <div className="flex justify-end gap-2 text-gray-400">
                                            <button className="p-1.5 hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="Lihat Detail">
                                                <Eye className="w-4 h-4" />
                                            </button>
                                            {order.status === 'Menunggu' && (
                                                <button className="p-1.5 hover:text-green-500 hover:bg-green-50 rounded-md transition-colors" title="Konfirmasi Pembayaran">
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <div>Menampilkan 1-5 dari 5 pesanan</div>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Sebelumnnya</button>
                        <button className="px-3 py-1 border border-primary bg-primary text-white rounded">1</button>
                        <button className="px-3 py-1 border border-gray-200 rounded hover:bg-gray-50 disabled:opacity-50" disabled>Selanjutnya</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
