'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  media?: Array<{ url: string; publicId: string }>;
  categories: string[];
  inStock: boolean;
  stock?: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

interface ProductGridProps {
  limit?: number;
  featured?: boolean;
  category?: string;
  searchTerm?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  minPrice?: number;
  maxPrice?: number;
}

const ProductGrid = ({ 
  limit, 
  featured, 
  category, 
  searchTerm, 
  sortBy = 'createdAt', 
  sortOrder = 'desc',
  minPrice,
  maxPrice
}: ProductGridProps) => {
  const [displayProducts, setDisplayProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { addItem } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Build query parameters
        const params = new URLSearchParams();
        
        if (limit) {
          params.append('limit', limit.toString());
        }
        
        if (featured) {
          params.append('featured', 'true');
        }
        
        if (category) {
          params.append('category', category);
        }
        
        if (searchTerm) {
          params.append('search', searchTerm);
        }
        
        if (sortBy) {
          params.append('sort', sortBy);
        }
        
        if (sortOrder) {
          params.append('order', sortOrder);
        }
        
        if (minPrice !== undefined) {
          params.append('minPrice', minPrice.toString());
        }
        
        if (maxPrice !== undefined) {
          params.append('maxPrice', maxPrice.toString());
        }

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        if (data.success && data.products) {
          setDisplayProducts(data.products);
        } else {
          setError(data.error || 'Failed to fetch products');
          setDisplayProducts([]);
        }
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Failed to load products. Please try again later.');
        setDisplayProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [limit, featured, category, searchTerm, sortBy, sortOrder, minPrice, maxPrice]);

  const handleAddToCart = (product: Product) => {
    addItem({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.images[0] || '/placeholder-image.jpg',
    });
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {[...Array(8)].map((_, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-pulse">
            <div className="w-full h-56 bg-gray-200"></div>
            <div className="p-6">
              <div className="h-4 bg-gray-200 rounded mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-6"></div>
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-16">
        <p className="text-red-400 text-lg mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-primary hover:bg-primary-600 text-background px-6 py-2 rounded-lg font-medium transition-all duration-300"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!loading && displayProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-white/80 text-lg">No products found.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {displayProducts.map((product, index) => (
        <div
          key={product._id}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4 relative"
          style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'both' }}
        >
          {/* Accent border on hover */}
          <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-500 pointer-events-none"></div>
          
          <Link href={`/products/${product._id}`}>
            <div className="relative w-full h-64 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
              {product.images && product.images.length > 0 ? (
                <>
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center">
                  <span className="text-gray-400 font-medium">No Image</span>
                </div>
              )}
              
              {/* Badges */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start z-10">
                {product.originalPrice && product.originalPrice > product.price && (
                  <div className="bg-gradient-to-r from-primary to-primary-600 text-background px-4 py-1.5 rounded-full text-xs font-bold shadow-lg uppercase tracking-wide">
                    Sale
                  </div>
                )}
                {!product.inStock && (
                  <div className="bg-red-500 text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg ml-auto">
                    Out of Stock
                  </div>
                )}
              </div>
            </div>
          </Link>
          
          <div className="p-6 bg-white">
            <div className="flex items-start justify-between mb-3">
              <Link href={`/products/${product._id}`} className="flex-1">
                <h3 className="font-semibold text-gray-900 hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight text-lg group-hover:underline">
                  {product.name}
                </h3>
              </Link>
              <button className="text-gray-300 hover:text-red-500 transition-all duration-300 ml-3 flex-shrink-0 p-1 hover:scale-110">
                <Heart size={20} className="fill-current" />
              </button>
            </div>
            
            <p className="text-gray-500 text-sm mb-5 line-clamp-2 leading-relaxed min-h-[2.5rem]">
              {product.description}
            </p>
            
            <div className="flex items-center justify-between mb-5 pb-5 border-b border-gray-100">
              <div className="flex items-baseline space-x-3">
                <span className="text-2xl font-bold text-gray-900">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through font-medium">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
            </div>
            
            <button
              onClick={() => handleAddToCart(product)}
              disabled={!product.inStock}
              className={`w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl font-semibold transition-all duration-300 transform ${
                product.inStock
                  ? 'bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background shadow-lg hover:shadow-xl hover:scale-[1.02] btn-premium'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <ShoppingCart size={18} />
              <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductGrid;
