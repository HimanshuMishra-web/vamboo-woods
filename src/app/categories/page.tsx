'use client';

import Link from 'next/link';
import Image from 'next/image';
import { categories } from '@/data';

const CategoriesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="text-sm font-medium text-primary tracking-wider uppercase">Browse by Category</span>
          <h1 className="text-4xl md:text-6xl font-display font-light text-white mt-4 mb-6">
            Our Collections
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Explore our curated collections of handcrafted masterpieces, each representing the finest in traditional Indian craftsmanship
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/products?category=${encodeURIComponent(category.name)}`}
              className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={category.image || "https://image.made-in-china.com/365f3j00eLcoPGJBACzH/Tiffany-Style-Art-Decor-Handcrafted-Stained-Glass-Light-Luxury-Decorative-Table-Lamp-for-Living-Room.webp"}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-white font-display text-2xl font-medium mb-2">
                        {category.name}
                      </h3>
                      <p className="text-white/90 text-sm leading-relaxed">
                        {category.description}
                      </p>
                    </div>
                    <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                      <span className="text-white text-sm font-medium">
                        {category.count} items
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm font-medium">
                    View Collection
                  </span>
                  <svg
                    className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors duration-300 group-hover:translate-x-1 transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="bg-background-700 rounded-2xl shadow-sm border border-primary/20 p-12">
            <h2 className="text-3xl font-display font-light text-white mb-4">
              Can&apos;t Find What You&apos;re Looking For?
            </h2>
            <p className="text-white/80 mb-8 max-w-2xl mx-auto">
              Browse our complete collection of handcrafted products or contact us for custom orders
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/products"
                className="bg-primary hover:bg-primary-600 text-background px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View All Products
              </Link>
              <Link
                href="/contact"
                className="border border-primary/30 hover:border-primary text-white hover:text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 bg-transparent hover:bg-white/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;