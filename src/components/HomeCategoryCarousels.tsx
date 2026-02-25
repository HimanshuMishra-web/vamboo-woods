'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  categories: string[];
  inStock: boolean;
  featured: boolean;
}

interface CategoryRow {
  category: string;
  products: Product[];
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

const HomeCategoryCarousels = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();
  const carouselRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch('/api/products?limit=80&sort=createdAt&order=desc');
        const data = await response.json();

        if (data.success && data.products) {
          setProducts(data.products);
        } else {
          setError(data.error || 'Failed to fetch products');
          setProducts([]);
        }
      } catch (fetchError) {
        console.error('Error loading home carousels:', fetchError);
        setError('Unable to load products right now.');
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    void fetchProducts();
  }, []);

  const categoryRows = useMemo<CategoryRow[]>(() => {
    const grouped = new Map<string, Product[]>();

    products.forEach((product) => {
      product.categories?.forEach((category) => {
        if (!grouped.has(category)) {
          grouped.set(category, []);
        }
        const rowItems = grouped.get(category)!;
        if (!rowItems.some((item) => item._id === product._id)) {
          rowItems.push(product);
        }
      });
    });

    return [...grouped.entries()]
      .map(([category, items]) => ({ category, products: items.slice(0, 12) }))
      .filter((row) => row.products.length > 0)
      .sort((a, b) => b.products.length - a.products.length)
      .slice(0, 6);
  }, [products]);

  const handleScroll = (category: string, direction: 'left' | 'right') => {
    const el = carouselRefs.current[category];
    if (!el) {
      return;
    }
    const distance = Math.round(el.clientWidth * 0.8);
    el.scrollBy({ left: direction === 'left' ? -distance : distance, behavior: 'smooth' });
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images?.[0] || '/products/1.webp',
    });
  };

  if (loading) {
    return (
      <div className="space-y-8">
        {[...Array(3)].map((_, idx) => (
          <div key={idx} className="rounded-2xl border border-primary/20 bg-background-700/70 p-5">
            <div className="h-5 w-52 bg-white/10 rounded mb-4 animate-pulse" />
            <div className="flex gap-4 overflow-hidden">
              {[...Array(4)].map((__, cardIdx) => (
                <div key={cardIdx} className="min-w-[240px] h-[320px] rounded-xl bg-white/10 animate-pulse" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <p className="text-center text-red-300">{error}</p>;
  }

  if (categoryRows.length === 0) {
    return <p className="text-center text-white/70">No products available yet.</p>;
  }

  return (
    <div className="space-y-8">
      {categoryRows.map((row) => (
        <div
          key={row.category}
          className="rounded-2xl border border-primary/20 bg-gradient-to-r from-background-700/85 via-background-700/70 to-background-800/80 p-4 md:p-6 shadow-earth"
        >
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-primary/80">Category Spotlight</p>
              <h3 className="text-2xl font-display text-white">{row.category}</h3>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/products"
                className="hidden sm:inline-flex text-sm text-primary hover:text-primary-200 transition-colors"
              >
                View all
              </Link>
              <button
                type="button"
                onClick={() => handleScroll(row.category, 'left')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-primary/30 bg-background-800/60 text-primary hover:bg-primary/10"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => handleScroll(row.category, 'right')}
                className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-primary/30 bg-background-800/60 text-primary hover:bg-primary/10"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div
            ref={(el) => {
              carouselRefs.current[row.category] = el;
            }}
            className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {row.products.map((product) => (
              <article
                key={`${row.category}-${product._id}`}
                className="snap-start shrink-0 w-[240px] sm:w-[260px] rounded-xl border border-primary/20 bg-background-800/75 backdrop-blur-sm overflow-hidden hover:border-primary/45 transition-colors"
              >
                <Link href={`/products/${product._id}`} className="block">
                  <div className="relative h-44 bg-background-700">
                    {product.images?.[0] ? (
                      <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-background-700 to-background-600" />
                    )}
                    {product.originalPrice && product.originalPrice > product.price && (
                      <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-background">
                        Sale
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-4">
                  <Link href={`/products/${product._id}`}>
                    <h4 className="font-semibold text-white line-clamp-2 min-h-[3rem] leading-6 hover:text-primary transition-colors">
                      {product.name}
                    </h4>
                  </Link>
                  <p className="text-sm text-white/65 line-clamp-2 mt-1 min-h-[2.5rem]">{product.description}</p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <p className="text-2xl font-semibold text-primary">{currency.format(product.price)}</p>
                    {product.originalPrice && product.originalPrice > product.price && (
                      <p className="text-sm text-white/40 line-through">{currency.format(product.originalPrice)}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddToCart(product)}
                    disabled={!product.inStock}
                    className={`mt-4 w-full rounded-lg py-2.5 text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 ${
                      product.inStock
                        ? 'btn-gold'
                        : 'bg-white/10 text-white/40 cursor-not-allowed'
                    }`}
                  >
                    <ShoppingCart size={16} />
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default HomeCategoryCarousels;
