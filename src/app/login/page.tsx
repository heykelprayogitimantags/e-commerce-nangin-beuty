"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">

                <div className="text-center">
                    <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                        <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-3xl font-heading font-extrabold text-gray-900">
                        Selamat Datang
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Masuk ke akun Nangin Beauty Anda untuk pengalaman belanja terbaik.
                    </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-5">
                        <Input
                            label="Email"
                            type="email"
                            placeholder="nama@email.com"
                            required
                        />

                        <div className="relative">
                            <Input
                                label="Kata Sandi"
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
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
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                id="remember-me"
                                name="remember-me"
                                type="checkbox"
                                className="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
                            />
                            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
                                Ingat saya
                            </label>
                        </div>

                        <div className="text-sm">
                            <a href="#" className="font-medium text-primary hover:text-primary-hover transition-colors">
                                Lupa sandi?
                            </a>
                        </div>
                    </div>

                    <div>
                        <Button type="submit" className="w-full h-12 text-base shadow-md">
                            Masuk
                        </Button>
                    </div>
                </form>

                <p className="mt-8 text-center text-sm text-gray-600">
                    Belum punya akun?{' '}
                    <Link href="/register" className="font-semibold text-primary hover:text-primary-hover transition-colors">
                        Daftar Sekarang
                    </Link>
                </p>

            </div>
        </div>
    );
}
