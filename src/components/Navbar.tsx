"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, User, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Beranda", href: "/" },
        { name: "Skincare", href: "/category/skincare" },
        { name: "Body Care", href: "/category/body-care" },
        { name: "Promo", href: "/#promo" },
    ];

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-white"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="font-heading font-bold text-2xl text-primary tracking-tight">
                            Nangin<span className="text-foreground">Beauty</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-foreground/80 hover:text-primary transition-colors duration-200 font-medium text-sm uppercase tracking-wide"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Icons */}
                    <div className="hidden md:flex items-center space-x-6 text-foreground/80">
                        <button className="hover:text-primary transition-colors">
                            <Search className="h-5 w-5" />
                        </button>
                        <Link href="/cart" className="hover:text-primary transition-colors relative">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </Link>
                        <Link href="/login" className="hover:text-primary transition-colors">
                            <User className="h-5 w-5" />
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden space-x-4">
                        <Link href="/cart" className="text-foreground/80 hover:text-primary relative">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-foreground hover:text-primary focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100 overflow-hidden"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="block px-3 py-3 rounded-md text-base font-medium text-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="px-3 py-3 mt-4 flex items-center space-x-4 border-t border-gray-100">
                                <button className="flex items-center text-foreground hover:text-primary">
                                    <Search className="h-5 w-5 mr-3" />
                                    Pencarian
                                </button>
                            </div>
                            <Link
                                href="/login"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center px-3 py-3 text-foreground hover:text-primary"
                            >
                                <User className="h-5 w-5 mr-3" />
                                Login / Register
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
