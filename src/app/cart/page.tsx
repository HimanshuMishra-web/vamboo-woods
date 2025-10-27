'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

const CartPage = () => {
  const { items, totalAmount, totalItems, updateQuantity, removeItem, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleProceedToEnquiry = () => {
    setIsSubmitting(true);
    // Redirect to enquiry form with cart data
    const cartData = encodeURIComponent(JSON.stringify(items));
    window.location.href = `/enquiry?cart=${cartData}`;
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-6">
          <div className="w-24 h-24 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-8">
            <ShoppingBag className="text-primary" size={32} />
          </div>
          <h1 className="text-3xl font-display font-light text-white mb-4">Your cart is empty</h1>
          <p className="text-white/80 mb-8 leading-relaxed">
            Discover our exquisite collection of handcrafted masterpieces and add them to your cart to begin your luxury shopping experience.
          </p>
          <Link
            href="/products"
            className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background px-10 py-4 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl btn-premium"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 
Header */}
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center space-x-4">
            <Link
              href="/products"
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors duration-300 px-4 py-2 hover:bg-white/10 rounded-lg"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Continue Shopping</span>
            </Link>
          </div>
          <div className="text-center">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Shopping Cart</span>
            <h1 className="text-4xl font-display font-light text-white mt-2">Your Selection</h1>
          </div>
          <button
            onClick={clearCart}
            className="text-red-400 hover:text-red-300 font-medium transition-colors duration-300 px-4 py-2 hover:bg-red-500/10 rounded-lg"
          >
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-background-700 rounded-xl shadow-sm border border-primary/20 overflow-hidden">
              <div className="px-8 py-6 border-b border-primary/20">
                <h2 className="text-2xl font-medium text-white">
                  Cart Items ({totalItems} {totalItems === 1 ? 'item' : 'items'})
                </h2>
              </div>
              
              <div className="divide-y divide-primary/20">
                {items.map((item) => (
                  <div key={item.productId} className="p-8">
                    <div className="flex items-center space-x-6">
                      <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden shadow-sm border border-primary/20">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex-grow">
                        <Link
                          href={`/products/${item.productId}`}
                          className="text-xl font-medium text-white hover:text-white/80 transition-colors duration-300 mb-2 block"
                        >
                          {item.name}
                        </Link>
                        <p className="text-white/70">₹{item.price.toLocaleString()} each</p>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center border border-primary/20 rounded-lg bg-background-600">
                          <button
                            onClick={() => handleQuantityChange(item.productId, item.quantity - 1)}
                            className="p-3 hover:bg-primary/20 transition-colors duration-300 rounded-l-lg text-white"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="px-6 py-3 text-white font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.productId, item.quantity + 1)}
                            className="p-3 hover:bg-primary/20 transition-colors duration-300 rounded-r-lg text-white"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="p-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors duration-300"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-xl font-semibold text-white">
                          ₹{(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-background-700 rounded-xl shadow-sm border border-primary/20 p-8 sticky top-8">
              <h2 className="text-2xl font-medium text-white mb-8">Order Summary</h2>
              
              <div className="space-y-6 mb-8">
                <div className="flex justify-between text-white/80">
                  <span className="font-medium">Subtotal ({totalItems} {totalItems === 1 ? 'item' : 'items'})</span>
                  <span className="font-semibold">₹{totalAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-white/80">
                  <span className="font-medium">Shipping</span>
                  <span className="text-primary font-semibold">Free</span>
                </div>
                <div className="border-t border-primary/20 pt-6">
                  <div className="flex justify-between text-2xl font-semibold text-white">
                    <span>Total</span>
                    <span>₹{totalAmount.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleProceedToEnquiry}
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
                  isSubmitting
                    ? 'bg-white/10 text-white/40 cursor-not-allowed'
                    : 'bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background shadow-lg hover:shadow-xl btn-premium'
                }`}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Proceed to Enquiry</span>
                    <ShoppingBag size={18} />
                  </>
                )}
              </button>

              <div className="mt-8 p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <h3 className="text-sm font-medium text-white mb-2">Premium Service</h3>
                <p className="text-sm text-white/70 leading-relaxed">
                  Our dedicated team will contact you within 24 hours to confirm your order details and arrange secure payment processing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
