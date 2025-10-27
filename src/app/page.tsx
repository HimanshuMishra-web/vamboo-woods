import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Heart, Shield, Truck } from 'lucide-react';
import ProductGrid from '@/components/ProductGrid';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background-700 to-background-800 py-24 lg:py-32 animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
            <div className="text-center lg:text-left">
              <div className="mb-6">
                <span className="text-sm font-medium text-primary tracking-wider uppercase">Luxury Handcrafted</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-light text-white mb-8 leading-tight">
                Exquisite
                <span className="block text-white/90">Indian Artisans</span>
              </h1>
              <p className="text-xl text-white/80 mb-12 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover exceptional handcrafted masterpieces that celebrate the rich heritage of Indian craftsmanship. 
                Each piece is meticulously created by master artisans using time-honored techniques.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <Link
                  href="/products"
                  className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background px-10 py-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center shadow-lg hover:shadow-xl btn-premium"
                >
                  Explore Collection
                  <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link
                  href="/about"
                  className="border-2 border-primary text-white hover:bg-primary/10 hover:border-primary-400 px-10 py-4 rounded-lg font-medium transition-all duration-300"
                >
                  Our Heritage
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl p-8 shadow-2xl border border-primary/30">
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-all duration-500 hover:shadow-3xl border-2 border-primary/30 group">
                    <Image
                      src="/products/1.webp"
                      alt="Traditional Lamp"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-semibold text-lg mb-1">Traditional Lamp</h3>
                      <p className="text-sm text-white/90">Handcrafted Clay</p>
                    </div>
                  </div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl transform -rotate-2 hover:rotate-0 transition-all duration-500 hover:shadow-3xl border-2 border-primary/30 mt-8 group">
                    <Image
                      src="/products/2.webp"
                      alt="Designer Lamp"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-semibold text-lg mb-1">Designer Lamp</h3>
                      <p className="text-sm text-white/90">Modern Artisan</p>
                    </div>
                  </div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl transform -rotate-1 hover:rotate-0 transition-all duration-500 hover:shadow-3xl border-2 border-primary/30 group">
                    <Image
                      src="/products/3.webp"
                      alt="Classic Lamp"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-semibold text-lg mb-1">Classic Lamp</h3>
                      <p className="text-sm text-white/90">Vintage Style</p>
                    </div>
                  </div>
                  <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl transform rotate-1 hover:rotate-0 transition-all duration-500 hover:shadow-3xl border-2 border-primary/30 mt-8 group">
                    <Image
                      src="/products/4.webp"
                      alt="Artisan Lamp"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="font-semibold text-lg mb-1">Artisan Lamp</h3>
                      <p className="text-sm text-white/90">Unique Design</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background-700 animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Promise</span>
            <h2 className="text-4xl font-display font-light text-white mt-4">Excellence in Every Detail</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Heart className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Handcrafted with Love</h3>
              <p className="text-white/80 leading-relaxed">
                Every product is meticulously crafted by master artisans using traditional techniques passed down through generations.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Shield className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Authentic Quality</h3>
              <p className="text-white/80 leading-relaxed">
                We ensure every piece meets our exacting standards of quality and authenticity, supporting master artisans and their communities.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Truck className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Luxury Delivery</h3>
              <p className="text-white/80 leading-relaxed">
                Your precious handcrafted masterpieces are carefully packaged and delivered with the utmost care to preserve their beauty and integrity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-background animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: '400ms', animationFillMode: 'both' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Curated Collection</span>
            <h2 className="text-4xl md:text-5xl font-display font-light text-white mt-4 mb-6">
              Featured Masterpieces
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Discover our carefully curated collection of exceptional handcrafted masterpieces, each telling a unique story of tradition, artistry, and timeless elegance.
            </p>
          </div>
          <ProductGrid limit={8} featured={true} />
          <div className="text-center mt-16">
            <Link
              href="/products"
              className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background px-12 py-4 rounded-lg font-medium transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl btn-premium"
            >
              View Complete Collection
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-background-700 to-background-800 animate-in fade-in slide-in-from-bottom-4 duration-1000" style={{ animationDelay: '600ms', animationFillMode: 'both' }}>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-display font-light text-white mb-6">
            Ready to Discover Excellence?
          </h2>
          <p className="text-xl text-white/80 mb-12 leading-relaxed max-w-2xl mx-auto">
            Browse through our extensive collection of exceptional handcrafted masterpieces and find the perfect piece that speaks to your refined taste.
          </p>
          <Link
            href="/products"
            className="bg-primary hover:bg-primary-600 text-background px-12 py-4 rounded-lg font-medium transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl"
          >
            Begin Your Journey
            <ArrowRight className="ml-2" size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}