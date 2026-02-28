import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {/* Brand & Info */}
                    <div className="space-y-4">
                        <Link href="/" className="font-heading font-bold text-2xl text-primary tracking-tight">
                            Nangin<span className="text-foreground">Beauty</span>
                        </Link>
                        <p className="text-muted text-sm leading-relaxed max-w-xs">
                            Menghadirkan rangkaian skincare premium untuk memancarkan kecantikan alami Anda. Aman, modern, dan diformulasikan untuk semua jenis kulit.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-heading font-semibold text-lg mb-6">Tautan Cepat</h3>
                        <ul className="space-y-4">
                            {['Tentang Kami', 'Syarat & Ketentuan', 'Kebijakan Privasi', 'Kemitraan', 'FAQ'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-muted text-sm hover:text-primary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="font-heading font-semibold text-lg mb-6">Kategori Belanja</h3>
                        <ul className="space-y-4">
                            {['Skincare Wajah', 'Body Care', 'Bundling Promo', 'Best Seller', 'Aksesoris'].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="text-muted text-sm hover:text-primary transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading font-semibold text-lg mb-6">Hubungi Kami</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                                <span className="text-muted text-sm">Jl. Kecantikan Alami No. 12, Jakarta Selatan, 12345</span>
                            </li>
                            <li className="flex items-center">
                                <Phone className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                <span className="text-muted text-sm">+62 812 3456 7890</span>
                            </li>
                            <li className="flex items-center">
                                <Mail className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                                <span className="text-muted text-sm">hello@nanginbeauty.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-muted">
                    <p>&copy; {new Date().getFullYear()} Nangin Beauty. Hak Cipta Dilindungi.</p>
                    <div className="flex items-center space-x-2">
                        <span>Metode Pembayaran:</span>
                        <div className="font-semibold text-gray-800">Midtrans</div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
