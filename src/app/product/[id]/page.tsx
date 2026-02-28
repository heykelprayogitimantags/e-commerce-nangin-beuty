"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Minus, Plus, ShoppingCart, CreditCard, ChevronRight, ShieldCheck, Heart, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Assuming we fetch data based on ID, using placeholder data for now
const PRODUCT = {
    id: 1,
    name: "Radiance Brightening Serum 30ml",
    price: 185000,
    rating: 4.9,
    reviewsCount: 1240,
    soldCount: 5430,
    category: "Skincare Wajah",
    images: [
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&q=80&w=1000",
        "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=1000",
    ],
    description: "Serum pencerah wajah dengan kandungan Niacinamide 10%, Alpha Arbutin, dan Centella Asiatica. Terbukti secara klinis memudarkan noda hitam, meratakan warna kulit, dan menenangkan kulit yang meradang hanya dalam 14 hari.",
    benefits: [
        "Memudarkan hiperpigmentasi dan bekas jerawat",
        "Mencerahkan kulit kusam secara merata",
        "Memperbaiki skin barrier yang rusak",
        "Menenangkan kemerahan dan iritasi",
    ],
    ingredients: "Water, Niacinamide, Glycerin, Alpha-Arbutin, Centella Asiatica Extract, Sodium Hyaluronate, Panthenol, Allantoin, Phenoxyethanol.",
    howToUse: "Teteskan 2-3 pump serum pada telapak tangan. Usapkan secara merata pada wajah dan leher yang telah dibersihkan. Tepuk perlahan hingga meresap sempurna. Gunakan pagi dan malam hari sebelum pelembap.",
    stock: 45
};

export default function ProductDetailPage() {
    const [activeImage, setActiveImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState("description"); // description, ingredients, howToUse

    const incrementQty = () => {
        if (quantity < PRODUCT.stock) setQuantity(q => q + 1);
    };

    const decrementQty = () => {
        if (quantity > 1) setQuantity(q => q - 1);
    };

    const formattedPrice = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(PRODUCT.price);

    return (
        <div className="bg-white min-h-screen pb-24">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b border-gray-100 py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center text-sm text-gray-500">
                    <Link href="/" className="hover:text-primary transition-colors">Beranda</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <Link href="/shop" className="hover:text-primary transition-colors">Belanja</Link>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span className="text-gray-900 font-medium truncate">{PRODUCT.name}</span>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

                    {/* Images Section */}
                    <div className="flex flex-col-reverse md:flex-row gap-4 lg:sticky top-28 h-fit">
                        {/* Thumbnails */}
                        <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24 flex-shrink-0 hide-scrollbar py-1">
                            {PRODUCT.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`relative w-20 md:w-full aspect-square rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${activeImage === idx ? "border-primary shadow-md" : "border-transparent opacity-70 hover:opacity-100 bg-gray-50"
                                        }`}
                                >
                                    <Image src={img} alt={`Thumbnail ${idx + 1}`} fill className="object-cover" />
                                </button>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] bg-gray-50 rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                            <Image
                                src={PRODUCT.images[activeImage]}
                                alt={PRODUCT.name}
                                fill
                                className="object-cover object-center"
                                priority
                            />
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="flex flex-col">
                        <span className="text-primary font-bold tracking-widest text-xs uppercase mb-2">
                            {PRODUCT.category}
                        </span>
                        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                            {PRODUCT.name}
                        </h1>

                        {/* Rates & Stats */}
                        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-600">
                            <div className="flex items-center text-yellow-400">
                                <Star className="w-5 h-5 fill-current mr-1" />
                                <span className="font-bold text-gray-900 text-base">{PRODUCT.rating}</span>
                            </div>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <a href="#reviews" className="hover:text-primary transition-colors underline underline-offset-4 decoration-gray-300">
                                {PRODUCT.reviewsCount} Ulasan
                            </a>
                            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                            <span>Terjual {PRODUCT.soldCount}+</span>
                        </div>

                        {/* Price */}
                        <div className="mb-8">
                            <span className="text-3xl font-bold text-primary">{formattedPrice}</span>
                        </div>

                        {/* Excerpt */}
                        <p className="text-gray-600 mb-8 leading-relaxed">
                            {PRODUCT.description.substring(0, 150)}...
                        </p>

                        {/* Action Area */}
                        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 mb-8">
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-medium text-gray-900">Kuantitas</span>
                                <span className="text-sm text-gray-500">Sisa stok: <strong className="text-gray-900">{PRODUCT.stock}</strong></span>
                            </div>

                            <div className="flex items-center space-x-6">
                                {/* Qty Counter */}
                                <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm h-12">
                                    <button
                                        onClick={decrementQty}
                                        disabled={quantity <= 1}
                                        className="w-12 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary disabled:opacity-50 transition-colors"
                                    >
                                        <Minus className="w-4 h-4" />
                                    </button>
                                    <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                                    <button
                                        onClick={incrementQty}
                                        disabled={quantity >= PRODUCT.stock}
                                        className="w-12 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary disabled:opacity-50 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="text-lg font-bold text-gray-900">
                                    Total: {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(PRODUCT.price * quantity)}
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4 mt-8">
                                <Button size="lg" className="flex-1 shadow-lg shadow-primary/20">
                                    <ShoppingCart className="w-5 h-5 mr-no-gap mr-2" />
                                    Masuk Keranjang
                                </Button>
                                <Button size="lg" variant="outline" className="flex-1 bg-white hover:bg-gray-50 border-gray-200">
                                    <CreditCard className="w-5 h-5 mr-no-gap mr-2" />
                                    Beli Langsung
                                </Button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-3 gap-4 mb-12">
                            <div className="flex flex-col items-center text-center p-4 bg-blue-50/50 rounded-xl text-primary">
                                <ShieldCheck className="w-6 h-6 mb-2" />
                                <span className="text-xs font-semibold">100% Original</span>
                            </div>
                            <div className="flex flex-col items-center text-center p-4 bg-green-50/50 rounded-xl text-green-600">
                                <Heart className="w-6 h-6 mb-2" />
                                <span className="text-xs font-semibold">Aman di Kulit</span>
                            </div>
                            <div className="flex flex-col items-center text-center p-4 bg-purple-50/50 rounded-xl text-purple-600">
                                <Truck className="w-6 h-6 mb-2" />
                                <span className="text-xs font-semibold">Gratis Ongkir</span>
                            </div>
                        </div>

                        {/* Info Tabs */}
                        <div className="border-t border-gray-200 pt-8 mt-auto">
                            <div className="flex space-x-8 border-b border-gray-200 mb-6 overflow-x-auto hide-scrollbar">
                                {[
                                    { id: "description", label: "Deskripsi Produk" },
                                    { id: "ingredients", label: "Kandungan" },
                                    { id: "howToUse", label: "Cara Pakai" },
                                ].map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`pb-4 text-sm font-semibold transition-colors whitespace-nowrap relative ${activeTab === tab.id ? "text-primary" : "text-gray-500 hover:text-gray-900"
                                            }`}
                                    >
                                        {tab.label}
                                        {activeTab === tab.id && (
                                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-t-full"></span>
                                        )}
                                    </button>
                                ))}
                            </div>

                            <div className="text-gray-600 leading-relaxed text-sm">
                                {activeTab === "description" && (
                                    <div className="animate-in fade-in duration-300">
                                        <p className="mb-4">{PRODUCT.description}</p>
                                        <h4 className="font-semibold text-gray-900 mb-2 mt-4">Manfaat Utama:</h4>
                                        <ul className="list-disc pl-5 space-y-1">
                                            {PRODUCT.benefits.map((b, i) => <li key={i}>{b}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {activeTab === "ingredients" && (
                                    <div className="animate-in fade-in duration-300">
                                        <p>{PRODUCT.ingredients}</p>
                                    </div>
                                )}
                                {activeTab === "howToUse" && (
                                    <div className="animate-in fade-in duration-300">
                                        <p>{PRODUCT.howToUse}</p>
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
