'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { Minus, Plus, Trash2, Send } from 'lucide-react';

const enquirySchema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerEmail: z.string().email('Please enter a valid email address'),
  customerPhone: z.string().optional(),
  message: z.string().max(1000, 'Message cannot exceed 1000 characters').optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

const EnquiryPage = () => {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [totalAmount, setTotalAmount] = useState(0);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  useEffect(() => {
    // Get cart data from URL parameters or localStorage
    const urlParams = new URLSearchParams(window.location.search);
    const cartParam = urlParams.get('cart');
    
    if (cartParam) {
      try {
        const items = JSON.parse(decodeURIComponent(cartParam));
        setCartItems(items);
        setTotalAmount(items.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0));
      } catch (error) {
        console.error('Error parsing cart data:', error);
      }
    } else {
      // Fallback to localStorage
      const savedCart = localStorage.getItem('vamboo-woods-cart');
      if (savedCart) {
        try {
          const items = JSON.parse(savedCart);
          setCartItems(items);
          setTotalAmount(items.reduce((sum: number, item: CartItem) => sum + (item.price * item.quantity), 0));
        } catch (error) {
          console.error('Error loading cart from localStorage:', error);
        }
      }
    }
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(items => items.filter(item => item.productId !== productId));
    } else {
      setCartItems(items =>
        items.map(item =>
          item.productId === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
    
    // Recalculate total
    const updatedItems = newQuantity <= 0 
      ? cartItems.filter(item => item.productId !== productId)
      : cartItems.map(item => item.productId === productId ? { ...item, quantity: newQuantity } : item);
    
    setTotalAmount(updatedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0));
  };

  const removeItem = (productId: string) => {
    setCartItems(items => items.filter(item => item.productId !== productId));
    setTotalAmount(cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0));
  };

  const onSubmit = async (data: EnquiryFormData) => {
    setIsSubmitting(true);
    
    try {
      const enquiryData = {
        ...data,
        items: cartItems,
        totalAmount,
      };

      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enquiryData),
      });

      if (response.ok) {
        // Clear cart
        localStorage.removeItem('vamboo-woods-cart');
        // Redirect to success page
        router.push('/enquiry/success');
      } else {
        throw new Error('Failed to submit enquiry');
      }
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      alert('There was an error submitting your enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">No items in cart</h1>
          <p className="text-slate-600 mb-6">Please add some products to your cart first.</p>
          <button
            onClick={() => router.push('/products')}
            className="bg-gradient-to-r from-earth-900 to-earth-800 hover:from-earth-800 hover:to-earth-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg hover:shadow-xl btn-premium"
          >
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Purchase Enquiry</h1>
          <p className="text-slate-700 text-lg">
            Please provide your details and we&#39;ll contact you to complete your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Enquiry Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Your Details</h2>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name *
                </label>
                <input
                  {...register('customerName')}
                  type="text"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                  placeholder="Enter your full name"
                />
                {errors.customerName && (
                  <p className="text-red-600 text-sm mt-1">{errors.customerName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Email Address *
                </label>
                <input
                  {...register('customerEmail')}
                  type="email"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                  placeholder="Enter your email address"
                />
                {errors.customerEmail && (
                  <p className="text-red-600 text-sm mt-1">{errors.customerEmail.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Phone Number (Optional)
                </label>
                <input
                  {...register('customerPhone')}
                  type="tel"
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Additional Message (Optional)
                </label>
                <textarea
                  {...register('message')}
                  rows={4}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-400 focus:border-transparent"
                  placeholder="Any special requests or questions..."
                />
                {errors.message && (
                  <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-earth-900 to-earth-800 hover:from-earth-800 hover:to-earth-700 disabled:bg-earth-400 text-white py-3 px-4 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl btn-premium"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex items-center space-x-4 p-4 border border-slate-200 rounded-lg">
                  <div className="relative w-16 h-16 flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="font-medium text-slate-900">{item.name}</h3>
                    <p className="text-slate-600">₹{item.price.toLocaleString()} each</p>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center border border-slate-300 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="p-1 hover:bg-slate-100 transition-colors duration-200"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 py-1 text-slate-900 font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="p-1 hover:bg-slate-100 transition-colors duration-200"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    
                    <button
                      onClick={() => removeItem(item.productId)}
                      className="p-1 text-red-600 hover:text-red-700 transition-colors duration-200"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4">
              <div className="flex justify-between text-lg font-semibold text-slate-900">
                <span>Total Amount</span>
                <span>₹{totalAmount.toLocaleString()}</span>
              </div>
              <p className="text-sm text-slate-600 mt-2">
                We&#39;ll contact you within 24 hours to confirm your order and arrange payment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryPage;
