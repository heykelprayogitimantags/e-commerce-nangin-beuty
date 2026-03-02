"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 pt-24 pb-24">
            <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">

                <div className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                        <UserPlus className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-heading font-extrabold text-gray-900">
                        Daftar Akun Baru
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Bergabunglah dengan Nangin Beauty dan nikmati berbagai promo menarik.
                    </p>
                </div>

                <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
                    <Input
                        label="Nama Lengkap"
                        type="text"
                        placeholder="Ketik nama lengkap Anda"
                        required
                    />

                    <Input
                        label="Emaiel"
                        type="email"
                        placeholder="nama@email.com"
                        required
                    />

                    <Input
                        label="Nomor WhatsApp"
                        type="tel"
                        placeholder="081234567890"
                        required
                    />

                    <div className="relative">
                        <Input
                            label="Kata Sandi"
                            type={showPassword ? "text" : "password"}
                            placeholder="Minimal 8 karakter"
                            required
                        />
                        <button
                            type="button"
                            className="absolute right-3 top-[34px] text-gray-400 hover:text-gray-600 transition-colors"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                    </div>

                    <div className="flex items-start mt-4">
                        <div className="flex items-center h-5">
                            <input
                                id="terms"
                                name="terms"
                                type="checkbox"
                                required
                                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                            />
                        </div>
                        <div className="ml-3 text-sm">
                            <label htmlFor="terms" className="text-gray-600">
                                Saya setuju dengan{' '}
                                <a href="#" className="font-medium text-primary hover:underline">Syarat & Ketentuan</a>
                                {' '}serta{' '}
                                <a href="#" className="font-medium text-primary hover:underline">Kebijakan Privasi</a>.
                            </label>
                        </div>
                    </div>

                    <div className="pt-2">
                        <Button type="submit" className="w-full h-12 text-base shadow-md">
                            Buat Akun
                        </Button>
                    </div>
                </form>

                <p className="mt-8 text-center text-sm text-gray-600">
                    Sudah punya akun?{' '}
                    <Link href="/login" className="font-semibold text-primary hover:text-primary-hover transition-colors">
                        Masuk di sini
                    </Link>
                </p>

            </div>
        </div>
    );
}
