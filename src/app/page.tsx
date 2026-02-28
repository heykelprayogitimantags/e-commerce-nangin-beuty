import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";

// Mock Data
const P_BESTSELLERS = [
  { id: 1, name: "Radiance Brightening Serum", category: "Skincare Wajah", price: 185000, rating: 4.9, isNew: true, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "HydraGlow Moisture Cream", category: "Skincare Wajah", price: 145000, rating: 4.8, image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Silky Smooth Body Lotion", category: "Body Care", price: 120000, rating: 4.7, discountBadge: "15% OFF", image: "https://images.unsplash.com/photo-1615397323759-42b78d227db0?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Purifying Facial Cleanser", category: "Skincare Wajah", price: 95000, rating: 4.9, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800" },
];

const CATEGORIES = [
  { name: "Skincare Wajah", icon: <Sparkles className="w-8 h-8 mb-3" />, desc: "Perawatan kulit harian" },
  { name: "Body Care", icon: <Heart className="w-8 h-8 mb-3" />, desc: "Kelembutan seluruh tubuh" },
  { name: "Makeup Dasar", icon: <Star className="w-8 h-8 mb-3" />, desc: "Tampil cantik natural" },
  { name: "Aksesoris", icon: <ArrowRight className="w-8 h-8 mb-3" />, desc: "Pelengkap kecantikan" },
];

export default function Home() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-primary/5 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-secondary/20 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Text Content */}
            <div className="max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
              <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider">
                100% Bahan Alami & Aman
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.15]">
                Pancarkan Pesona <br />
                <span className="text-primary">Cantik Naluriahmu</span>
              </h1>
              <p className="text-lg text-muted mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Temukan rangkaian produk perawatan kulit premium yang diformulasikan khusus untuk menjaga kelembapan, kecerahan, dan kesehatan kulit Anda setiap hari.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="w-full sm:w-auto shadow-lg shadow-primary/30">
                  <Link href="/shop" className="w-full h-full flex items-center justify-center">
                    Belanja Sekarang
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white" asChild>
                  <Link href="/shop">
                    Lihat Produk
                  </Link>
                </Button>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start space-x-6 text-sm font-medium text-gray-600">
                <div className="flex items-center"><ShieldCheck className="w-5 h-5 text-primary mr-2" /> BPOM Approved</div>
                <div className="flex items-center"><Heart className="w-5 h-5 text-primary mr-2" /> Cruelty Free</div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1596462502278-27bf85033e5a?auto=format&fit=crop&q=80&w=1000"
                  alt="Nangin Beauty Skincare Models"
                  fill
                  className="object-cover object-center"
                  priority
                />
              </div>
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 md:bottom-10 md:-left-12 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 border border-gray-100">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white overflow-hidden relative">
                      <Image src={`https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80`} alt="User" fill className="object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 text-sm mb-1">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                  </div>
                  <p className="text-sm font-semibold text-gray-900">10k+ Ulasan Puas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kategori Produk */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Eksplorasi Kategori</h2>
            <p className="text-muted max-w-2xl mx-auto">Pilih rangkaian perawatan yang paling sesuai dengan kebutuhan kulit Anda.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <Link key={idx} href={`/category/${cat.name.toLowerCase().replace(' ', '-')}`} className="group block h-full">
                <div className="h-full bg-gray-50 rounded-2xl p-8 text-center border border-gray-100 hover:border-primary/30 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 mx-auto bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {cat.icon}
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-gray-900 mb-2">{cat.name}</h3>
                  <p className="text-sm text-muted">{cat.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Produk Terlaris */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Produk Pilihan Terlaris</h2>
              <p className="text-muted">Koleksi favorit pelanggan kami yang telah terbukti khasiatnya.</p>
            </div>
            <Link href="/shop" className="group flex items-center text-primary font-semibold hover:text-primary-hover transition-colors">
              Lihat Semua Produk
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
            {P_BESTSELLERS.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Promo Section */}
      <section className="py-24 bg-white" id="promo">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-white opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

            <div className="grid lg:grid-cols-2">
              <div className="p-10 md:p-16 lg:p-20 flex flex-col justify-center relative z-10">
                <span className="text-white font-bold uppercase tracking-widest text-sm mb-4">Flash Sale Spesial</span>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  Diskon Hingga 40% <br />Untuk Paket Bundling Glow Up
                </h2>
                <p className="text-primary-100 text-lg mb-8 max-w-md opacity-90">
                  Dapatkan perpaduan sempurna dari Cleanser, Toner, dan Serum andalan kami dengan harga super hemat. Promo terbatas!
                </p>
                <div>
                  <Button size="lg" className="bg-white text-primary hover:bg-gray-50 border-none px-8 font-bold">
                    Klaim Promo Sekarang
                  </Button>
                </div>
              </div>
              <div className="relative h-64 lg:h-auto min-h-[300px]">
                <Image
                  src="https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&q=80&w=800"
                  alt="Bundling Promo Skincare"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Testimoni Pelanggan */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-gray-900 mb-4">Suara Mereka yang Puas</h2>
            <p className="text-muted max-w-2xl mx-auto">Kami bangga menjadi bagian dari perjalanan kecantikan dan kesehatan kulit pelanggan kami yang luar biasa.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Amanda Sari", role: "Pelanggan Setia", review: "Sebulan pakai Radiance Serum dari Nangin Beauty, flek hitam mulai memudar dan kulit terasa sangat kenyal. Teksturnya ringan banget!", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150" },
              { name: "Rina Marlina", role: "First-time Buyer", review: "Awalnya ragu, tapi ternyata body lotion-nya beneran bikin kulit keringku lembap seharian tanpa rasa lengket. Wanginya elegan!", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" },
              { name: "Siti Rahma", role: "Pecinta Skincare", review: "Pengemasan sangat rapi dan eksklusif. HydraGlow Cream benar-benar menyelamatkan kulitku yang sering bruntusan. Highly recommended.", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex text-yellow-400 mb-6">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-700 leading-relaxed mb-8 italic">&quot;{testimonial.review}&quot;</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 relative">
                    <Image src={testimonial.img} alt={testimonial.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-xs text-muted font-medium">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
