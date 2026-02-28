"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Mock Cart Items
const INITIAL_CART = [
    {
        id: 1,
        name: "Radiance Brightening Serum 30ml",
        price: 185000,
        quantity: 2,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=200"
    },
    {
        id: 3,
        name: "Silky Smooth Body Lotion",
        price: 120000,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1615397323759-42b78d227db0?auto=format&fit=crop&q=80&w=200"
    },
];

export default function CartPage() {
    const [cartItems, setCartItems] = useState(INITIAL_CART);

    const updateQuantity = (id: number, delta: number) => {
        setCartItems(items =>
            items.map(item => {
                if (item.id === id) {
                    const newQ = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQ };
                }
                return item;
            })
        );
    };

    const removeItem = (id: number) => {
        setCartItems(items => items.filter(item => item.id !== id));
    };

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 0 ? 15000 : 0; // Mock shipping
    const total = subtotal + shipping;

    const formatPrice = (price: number) => new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);

    return (
        <div className="bg-gray-50 min-h-screen pb-24 pt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="font-heading text-3xl font-bold text-gray-900 mb-8">Keranjang Belanja</h1>

                {cartItems.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center">
                        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                            <span className="text-4xl">🛍️</span>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Keranjang Anda masih kosong</h2>
                        <p className="text-gray-500 mb-8 max-w-md">Perjalanan kulit sehat dan bercahaya dimulai dari sini. Mari lengkapi koleksi skincare Anda!</p>
                        <Button asChild size="lg">
                            <Link href="/shop">Belanja Sekarang</Link>
                        </Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Cart Items List */}
                        <div className="lg:col-span-2 space-y-4">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                {/* Header */}
                                <div className="hidden sm:grid grid-cols-12 gap-4 p-4 border-b border-gray-100 text-sm font-semibold text-gray-500 uppercase tracking-wider bg-gray-50/50">
                                    <div className="col-span-6">Produk</div>
                                    <div className="col-span-3 text-center">Kuantitas</div>
                                    <div className="col-span-3 text-right">Subtotal</div>
                                </div>

                                {/* Items */}
                                <div className="divide-y divide-gray-100">
                                    {cartItems.map((item) => (
                                        <div key={item.id} className="p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-4 items-center group">
                                            {/* Product Info */}
                                            <div className="col-span-1 sm:col-span-6 flex gap-4">
                                                <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 relative">
                                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                                </div>
                                                <div className="flex flex-col justify-center">
                                                    <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1 group-hover:text-primary transition-colors">
                                                        <Link href={`/product/${item.id}`}>{item.name}</Link>
                                                    </h3>
                                                    <p className="text-primary font-bold mb-2">{formatPrice(item.price)}</p>
                                                    <button
                                                        onClick={() => removeItem(item.id)}
                                                        className="text-xs text-red-500 hover:text-red-700 hover:underline flex items-center w-fit transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5 mr-1" /> Hapus
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Quantity */}
                                            <div className="col-span-1 sm:col-span-3 flex sm:justify-center">
                                                <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden h-10 w-fit">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors"
                                                    >
                                                        <Minus className="w-3.5 h-3.5" />
                                                    </button>
                                                    <span className="w-10 text-center font-semibold text-sm text-gray-900">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="w-10 h-full flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-primary transition-colors"
                                                    >
                                                        <Plus className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </div>

                                            {/* Item Total */}
                                            <div className="col-span-1 sm:col-span-3 text-left sm:text-right hidden sm:block">
                                                <span className="font-bold text-gray-900">{formatPrice(item.price * item.quantity)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 lg:sticky top-28">
                                <h3 className="font-heading font-bold text-lg text-gray-900 mb-6">Ringkasan Belanja</h3>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Total Harga ({cartItems.length} barang)</span>
                                        <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Estimasi Ongkos Kirim</span>
                                        <span className="font-medium text-gray-900">{formatPrice(shipping)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Total Diskon</span>
                                        <span className="font-medium text-green-500">- {formatPrice(0)}</span>
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 pt-4 mb-6">
                                    <div className="flex justify-between items-center text-lg">
                                        <span className="font-bold text-gray-900">Total Tagihan</span>
                                        <span className="font-bold text-primary text-xl">{formatPrice(total)}</span>
                                    </div>
                                </div>

                                <Button asChild size="lg" className="w-full shadow-lg shadow-primary/20 mb-4">
                                    <Link href="/checkout">
                                        Lanjut ke Pembayaran <ArrowRight className="w-4 h-4 ml-2" />
                                    </Link>
                                </Button>

                                <div className="flex items-center justify-center text-xs text-gray-500">
                                    <ShieldCheck className="w-4 h-4 mr-1.5 text-green-500" />
                                    Transaksi dijamin aman & terenkripsi
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
