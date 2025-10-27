'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart, Share2 } from 'lucide-react';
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
  weight?: string;
  dimensions?: string;
  materials?: string[];
  colors?: string[];
  tags?: string[];
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

const ProductDetailPage = () => {
  const params = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        if (params.id) {
          const response = await fetch(`/api/products/${params.id}`);
          const data = await response.json();

          if (data.success && data.product) {
            setProduct(data.product);
          } else {
            setError(data.error || 'Product not found');
          }
        }
      } catch (err) {
        console.error('Error loading product:', err);
        setError('Failed to load product. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      addItem({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images[0] || '/placeholder-image.jpg',
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium text-white mb-4">
            {error || 'Product not found'}
          </h1>
          <Link
            href="/products"
            className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background px-8 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl btn-premium"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-white/60 mb-8">
          <Link href="/products" className="hover:text-white transition-colors duration-300 text-sm">
            Products
          </Link>
          <span className="text-white/40">/</span>
          <span className="text-white font-medium text-sm">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Product Images */}
          <div>
            <div className="relative w-full h-[500px] mb-6 rounded-xl overflow-hidden shadow-lg border border-primary/20">
              {product.images && product.images.length > 0 ? (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
                  <span className="text-white/60 font-medium">No Image Available</span>
                </div>
              )}
            </div>
            
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-full h-24 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === index ? 'border-primary shadow-lg' : 'border-primary/20 hover:border-primary/40'
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="bg-background-700 rounded-xl p-8 shadow-sm border border-primary/20">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                {product.categories.map((category) => (
                  <span
                    key={category}
                    className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {category}
                  </span>
                ))}
              </div>
              {!product.inStock && (
                <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-sm font-medium">
                  Out of Stock
                </span>
              )}
            </div>

            <h1 className="text-4xl font-display font-light text-white mb-6 leading-tight">{product.name}</h1>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center space-x-3">
                <span className="text-4xl font-semibold text-white">
                  ₹{product.price.toLocaleString()}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xl text-white/60 line-through">
                    ₹{product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-3 py-1 rounded-full text-sm font-medium shadow-lg">
                  Save ₹{(product.originalPrice - product.price).toLocaleString()}
                </span>
              )}
            </div>

            <p className="text-white/80 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Product Specifications */}
            {(product.weight || product.dimensions || product.materials || product.colors) && (
              <div className="mb-8">
                <h3 className="text-xl font-medium text-white mb-6">Specifications</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {product.weight && (
                    <div className="bg-background-600 rounded-lg p-4">
                      <span className="font-medium text-white/80">Weight:</span>
                      <span className="ml-2 text-white">{product.weight}</span>
                    </div>
                  )}
                  {product.dimensions && (
                    <div className="bg-background-600 rounded-lg p-4">
                      <span className="font-medium text-white/80">Dimensions:</span>
                      <span className="ml-2 text-white">{product.dimensions}</span>
                    </div>
                  )}
                  {product.materials && product.materials.length > 0 && (
                    <div className="bg-background-600 rounded-lg p-4">
                      <span className="font-medium text-white/80">Materials:</span>
                      <span className="ml-2 text-white">{product.materials.join(', ')}</span>
                    </div>
                  )}
                  {product.colors && product.colors.length > 0 && (
                    <div className="bg-background-600 rounded-lg p-4">
                      <span className="font-medium text-white/80">Colors:</span>
                      <span className="ml-2 text-white">{product.colors.join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Quantity and Add to Cart */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <span className="font-medium text-white">Quantity:</span>
                <div className="flex items-center border border-primary/20 rounded-lg bg-background-600">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:bg-background-500 transition-colors duration-300 rounded-l-lg text-white"
                  >
                    -
                  </button>
                  <span className="px-6 py-3 text-white font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:bg-background-500 transition-colors duration-300 rounded-r-lg text-white"
                  >
                    +
                  </button>
                </div>
                {product.stock && (
                  <span className="text-sm text-white/60">
                    {product.stock} available
                  </span>
                )}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className={`flex-1 flex items-center justify-center space-x-2 py-4 px-6 rounded-lg font-medium transition-all duration-300 ${
                    product.inStock
                      ? 'bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background shadow-lg hover:shadow-xl btn-premium'
                      : 'bg-white/10 text-white/40 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart size={20} />
                  <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                </button>
                
                <button className="p-4 border border-primary/20 text-white/80 hover:bg-primary/10 hover:border-primary/40 rounded-lg transition-all duration-300">
                  <Heart size={20} />
                </button>
                
                <button className="p-4 border border-primary/20 text-white/80 hover:bg-primary/10 hover:border-primary/40 rounded-lg transition-all duration-300">
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div>
                <h3 className="text-lg font-medium text-white mb-4">Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
