"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CreditCard, Wallet, Building, CheckCircle2, ChevronLeft, MapPin } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const CART_ITEMS = [
    { id: 1, name: "Radiance Brightening Serum 30ml", price: 185000, quantity: 2, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=200" },
    { id: 3, name: "Silky Smooth Body Lotion", price: 120000, quantity: 1, image: "https://images.unsplash.com/photo-1615397323759-42b78d227db0?auto=format&fit=crop&q=80&w=200" },
];

export default function CheckoutPage() {
    const [success, setSuccess] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState("qris");

    const subtotal = CART_ITEMS.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 15000;
    const total = subtotal + shipping;

    const formatPrice = (price: number) => new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);

    if (success) {
        return (
            <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4 py-20">
                <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-xl border border-gray-100 animate-in zoom-in-95 duration-500">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                        <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="font-heading text-2xl font-bold text-gray-900 mb-2">Checkout Berhasil!</h2>
                    <p className="text-gray-600 mb-8">Terima kasih atas pesanan Anda. Kami akan segera memproses dan mengirimkan produk ke alamat Anda.</p>
                    <div className="bg-gray-50 p-4 rounded-xl text-left mb-8 shadow-inner">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-500">Nomor Pesanan</span>
                            <span className="font-medium text-gray-900">#NB-847291</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Total Pembayaran</span>
                            <span className="font-bold text-primary">{formatPrice(total)}</span>
                        </div>
                    </div>
                    <Button asChild size="lg" className="w-full">
                        <Link href="/">Kembali ke Beranda</Link>
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pb-24 pt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <Link href="/cart" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary transition-colors">
                        <ChevronLeft className="w-4 h-4 mr-1" /> Kembali ke Keranjang
                    </Link>
                    <h1 className="font-heading text-3xl font-bold text-gray-900 mt-4">Checkout</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Form Section */}
                    <div className="lg:col-span-7 space-y-8">

                        {/* Shipping Address */}
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                            <h2 className="font-heading text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <MapPin className="w-5 h-5 text-primary mr-2" /> Informasi Pengiriman
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <Input label="Nama Lengkap" placeholder="Masukkan nama Anda" />
                                <Input label="Nomor Telepon" placeholder="Contoh: 08123456789" type="tel" />
                                <div className="md:col-span-2">
                                    <Input label="Alamat Lengkap" placeholder="Jalan, RT/RW, Kelurahan, Kecamatan" />
                                </div>
                                <Input label="Kota/Kabupaten" placeholder="Pilih kota" />
                                <Input label="Kode Pos" placeholder="Contoh: 12345" />
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Catatan untuk Kurir (Opsional)</label>
                                    <textarea
                                        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[100px]"
                                        placeholder="Contoh: Titip di pos satpam"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
                            <h2 className="font-heading text-xl font-bold text-gray-900 mb-6 flex items-center">
                                <Wallet className="w-5 h-5 text-primary mr-2" /> Metode Pembayaran
                            </h2>
                            <div className="space-y-4">
                                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'qris' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                                    <div className="flex items-center">
                                        <input type="radio" value="qris" checked={paymentMethod === 'qris'} onChange={() => setPaymentMethod('qris')} className="w-5 h-5 text-primary focus:ring-primary border-gray-300" />
                                        <span className="ml-3 font-medium text-gray-900">QRIS / E-Wallet</span>
                                    </div>
                                    <div className="flex space-x-2">
                                        <div className="px-2 py-1 bg-white rounded border border-gray-200 text-xs font-bold text-blue-600">BCA</div>
                                        <div className="px-2 py-1 bg-white rounded border border-gray-200 text-xs font-bold text-green-500">GoPay</div>
                                    </div>
                                </label>

                                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'transfer' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                                    <div className="flex items-center">
                                        <input type="radio" value="transfer" checked={paymentMethod === 'transfer'} onChange={() => setPaymentMethod('transfer')} className="w-5 h-5 text-primary focus:ring-primary border-gray-300" />
                                        <span className="ml-3 font-medium text-gray-900">Transfer Bank (Virtual Account)</span>
                                    </div>
                                    <Building className="w-5 h-5 text-gray-400" />
                                </label>

                                <label className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-primary/50'}`}>
                                    <div className="flex items-center">
                                        <input type="radio" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} className="w-5 h-5 text-primary focus:ring-primary border-gray-300" />
                                        <span className="ml-3 font-medium text-gray-900">Kartu Kredit / Debit</span>
                                    </div>
                                    <CreditCard className="w-5 h-5 text-gray-400" />
                                </label>
                            </div>
                        </div>

                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-5">
                        <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 lg:sticky top-28">
                            <h3 className="font-heading font-bold text-xl text-gray-900 mb-6">Ringkasan Pesanan</h3>

                            <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 hide-scrollbar">
                                {CART_ITEMS.map((item) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100 relative">
                                            <Image src={item.image} alt={item.name} fill className="object-cover" />
                                        </div>
                                        <div className="flex flex-col flex-1 justify-center">
                                            <h4 className="font-medium text-gray-900 text-sm line-clamp-1">{item.name}</h4>
                                            <p className="text-gray-500 text-xs mb-1">Qty: {item.quantity}</p>
                                            <p className="text-primary font-bold text-sm">{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <hr className="border-gray-100 mb-6" />

                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600 text-sm">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-gray-900">{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 text-sm">
                                    <span>Ongkos Kirim</span>
                                    <span className="font-medium text-gray-900">{formatPrice(shipping)}</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-4 mb-8">
                                <div className="flex justify-between items-center">
                                    <span className="font-bold text-gray-900 text-lg">Total Pembayaran</span>
                                    <span className="font-bold text-primary text-2xl">{formatPrice(total)}</span>
                                </div>
                            </div>

                            <Button
                                onClick={() => setSuccess(true)}
                                size="lg"
                                className="w-full shadow-lg shadow-primary/20 h-14 text-lg"
                            >
                                Bayar Sekarang
                            </Button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
