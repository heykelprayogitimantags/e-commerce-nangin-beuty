import Link from "next/link";
import { ProductCard } from "@/components/ui/ProductCard";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Filter, ChevronDown, Search } from "lucide-react";

// Mock Data
const PRODUCTS = [
    { id: 1, name: "Radiance Brightening Serum", category: "Skincare Wajah", price: 185000, rating: 4.9, isNew: true, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "HydraGlow Moisture Cream", category: "Skincare Wajah", price: 145000, rating: 4.8, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Silky Smooth Body Lotion", category: "Body Care", price: 120000, rating: 4.7, discountBadge: "15% OFF", image: "https://images.unsplash.com/photo-1615397323759-42b78d227db0?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Purifying Facial Cleanser", category: "Skincare Wajah", price: 95000, rating: 4.9, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Rose Water Toner", category: "Skincare Wajah", price: 85000, rating: 4.6, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Avocado Sleep Mask", category: "Skincare Wajah", price: 160000, rating: 4.8, isNew: true, image: "https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&q=80&w=800" },
];

const CATEGORIES = ["Semua", "Skincare Wajah", "Body Care", "Makeup Dasar", "Aksesoris", "Bundling"];

export default function ShopPage() {
    return (
        <div className="bg-gray-50 min-h-screen pb-24">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">Koleksi Produk Kami</h1>
                    <div className="flex items-center justify-center text-sm text-muted mb-8">
                        <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900 font-medium">Belanja</span>
                    </div>

                    <div className="max-w-2xl mx-auto relative">
                        <Input
                            type="text"
                            placeholder="Cari produk impianmu..."
                            className="pl-12 h-14 rounded-full shadow-sm border-gray-200 text-lg"
                        />
                        <Search className="absolute left-5 top-4 w-6 h-6 text-gray-400" />
                        <Button className="absolute right-1.5 top-1.5 bottom-1.5 rounded-full px-6">
                            Cari
                        </Button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Sidebar Filters */}
                    <div className="w-full lg:w-64 flex-shrink-0">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-8 md:sticky top-28">

                            {/* Category Filter */}
                            <div>
                                <h3 className="font-heading font-semibold text-lg mb-4 flex items-center">
                                    <Filter className="w-5 h-5 mr-2 text-primary" /> Kategori
                                </h3>
                                <div className="space-y-3">
                                    {CATEGORIES.map((cat, idx) => (
                                        <label key={idx} className="flex items-center cursor-pointer group">
                                            <input type="radio" name="category" className="w-4 h-4 text-primary bg-gray-100 border-gray-300 focus:ring-primary" defaultChecked={idx === 0} />
                                            <span className="ml-3 text-gray-600 group-hover:text-primary transition-colors text-sm font-medium">{cat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <hr className="border-gray-100" />

                            {/* Price Filter */}
                            <div>
                                <h3 className="font-heading font-semibold text-lg mb-4">Rentang Harga</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <Input type="number" placeholder="Min" className="text-sm h-10" />
                                    <Input type="number" placeholder="Max" className="text-sm h-10" />
                                </div>
                                <Button variant="outline" className="w-full mt-4 h-10 text-sm">Terapkan Filter</Button>
                            </div>

                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="flex-1">
                        {/* Toolbar */}
                        <div className="flex flex-col sm:flex-row justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6 gap-4">
                            <p className="text-sm text-gray-600">Menampilkan <span className="font-bold text-gray-900">1 - {PRODUCTS.length}</span> dari {PRODUCTS.length} produk</p>
                            <div className="flex items-center space-x-2">
                                <span className="text-sm text-gray-600">Urutkan:</span>
                                <button className="flex items-center bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                                    Terpopuler <ChevronDown className="w-4 h-4 ml-2" />
                                </button>
                            </div>
                        </div>

                        {/* Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                            {PRODUCTS.map((prod) => (
                                <ProductCard key={prod.id} {...prod} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        <div className="mt-12 flex justify-center">
                            <div className="flex space-x-2">
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-400 bg-white cursor-not-allowed">
                                    &lt;
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-medium shadow-sm">
                                    1
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors font-medium">
                                    2
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors font-medium">
                                    3
                                </button>
                                <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 bg-white hover:bg-gray-50 transition-colors">
                                    &gt;
                                </button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
