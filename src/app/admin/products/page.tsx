"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Search, Filter, Pencil, Trash2, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PRODUCTS = [
    { id: 1, name: "Radiance Brightening Serum", category: "Skincare Wajah", price: 185000, stock: 45, status: "Aktif", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=100" },
    { id: 2, name: "HydraGlow Moisture Cream", category: "Skincare Wajah", price: 145000, stock: 12, status: "Aktif", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=100" },
    { id: 3, name: "Silky Smooth Body Lotion", category: "Body Care", price: 120000, stock: 0, status: "Habis", image: "https://images.unsplash.com/photo-1615397323759-42b78d227db0?auto=format&fit=crop&q=80&w=100" },
    { id: 4, name: "Purifying Facial Cleanser", category: "Skincare Wajah", price: 95000, stock: 85, status: "Aktif", image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=100" },
];

export default function AdminProductsPage() {
    const [searchTerm, setSearchTerm] = useState("");

    const formatPrice = (price: number) => new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="font-heading text-2xl font-bold text-gray-900">Manajemen Produk</h1>
                    <p className="text-gray-500 text-sm mt-1">Kelola daftar produk, stok, dan harga.</p>
                </div>
                <Button className="shadow-lg shadow-primary/20">
                    <Plus className="w-5 h-5 mr-2" /> Tambah Produk
                </Button>
            </div>

            {/* Toolbar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                <div className="relative w-full sm:w-96">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Cari nama produk..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary focus:bg-white focus:border-transparent outline-none transition-all"
                    />
                </div>
                <div className="flex w-full sm:w-auto gap-2">
                    <Button variant="outline" className="flex-1 sm:flex-none h-10 px-4 text-sm bg-gray-50 border-gray-200">
                        <Filter className="w-4 h-4 mr-2" /> Kategori
                    </Button>
                    <Button variant="outline" className="flex-1 sm:flex-none h-10 px-4 text-sm bg-gray-50 border-gray-200">
                        Status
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
                                <th className="p-4">Produk</th>
                                <th className="p-4">Kategori</th>
                                <th className="p-4">Harga</th>
                                <th className="p-4">Stok</th>
                                <th className="p-4">Status</th>
                                <th className="p-4 text-right pr-6">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 text-sm">
                            {PRODUCTS.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="p-4 pl-6 text-center">
                                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 rounded-lg bg-gray-100 overflow-hidden relative border border-gray-200 flex-shrink-0">
                                                <Image src={product.image} alt={product.name} fill className="object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-900 line-clamp-1">{product.name}</p>
                                                <p className="text-xs text-gray-500 mt-0.5">ID: {product.id.toString().padStart(4, '0')}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-4 text-gray-600">{product.category}</td>
                                    <td className="p-4 font-medium text-gray-900">{formatPrice(product.price)}</td>
                                    <td className="p-4">
                                        <span className={`font-semibold ${product.stock < 15 ? (product.stock === 0 ? 'text-red-500' : 'text-orange-500') : 'text-gray-900'}`}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold
                      ${product.status === 'Aktif' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}
                    `}>
                                            {product.status === 'Aktif' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>}
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="p-4 pr-6 text-right">
                                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-1.5 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-md transition-colors" title="Edit">
                                                <Pencil className="w-4 h-4" />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors" title="Hapus">
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                            <button className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination placeholder */}
                <div className="p-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
                    <div>Menampilkan 1-4 dari 4 produk</div>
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
