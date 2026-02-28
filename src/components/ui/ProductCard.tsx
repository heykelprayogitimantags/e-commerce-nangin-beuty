"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./Button";

export interface ProductCardProps {
    id: string | number;
    name: string;
    price: number;
    image: string;
    rating?: number;
    category?: string;
    isNew?: boolean;
    discountBadge?: string;
}

export function ProductCard({
    id,
    name,
    price,
    image,
    rating = 5.0,
    category,
    isNew,
    discountBadge,
}: ProductCardProps) {
    // Format price to IDR
    const formattedPrice = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
    }).format(price);

    return (
        <motion.div
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
        >
            {/* Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                {isNew && (
                    <span className="bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                        Baru
                    </span>
                )}
                {discountBadge && (
                    <span className="bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                        {discountBadge}
                    </span>
                )}
            </div>

            {/* Image Container */}
            <Link href={`/product/${id}`} className="block relative aspect-square overflow-hidden bg-gray-50">
                <Image
                    src={image}
                    alt={name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />

                {/* Quick Add To Cart Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <Button className="w-full gap-2 font-semibold shadow-lg">
                        <ShoppingCart className="w-4 h-4" />
                        Keranjang
                    </Button>
                </div>
            </Link>

            {/* Content */}
            <div className="p-4 md:p-5">
                <div className="flex justify-between items-start mb-1">
                    {category && (
                        <span className="text-xs font-medium text-muted uppercase tracking-wider">
                            {category}
                        </span>
                    )}
                    <div className="flex items-center text-yellow-400 bg-yellow-50 px-1.5 py-0.5 rounded text-xs font-medium">
                        <Star className="w-3 h-3 fill-current mr-1" />
                        <span className="text-gray-700">{rating.toFixed(1)}</span>
                    </div>
                </div>

                <Link href={`/product/${id}`}>
                    <h3 className="font-heading font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-primary transition-colors">
                        {name}
                    </h3>
                </Link>

                <div className="flex items-center justify-between">
                    <p className="font-bold text-lg text-primary">
                        {formattedPrice}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
