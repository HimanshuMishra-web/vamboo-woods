'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { ChevronRight, Minus, Plus, Send, ShieldCheck, Trash2 } from 'lucide-react';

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

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);

const EnquiryPage = () => {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const cartParam = urlParams.get('cart');

    if (cartParam) {
      try {
        const items = JSON.parse(decodeURIComponent(cartParam));
        setCartItems(items);
        return;
      } catch (error) {
        console.error('Error parsing cart data:', error);
      }
    }

    const savedCart = localStorage.getItem('vamboo-woods-cart');
    if (savedCart) {
      try {
        const items = JSON.parse(savedCart);
        setCartItems(items);
      } catch (error) {
        console.error('Error loading cart from localStorage:', error);
      }
    }
  }, []);

  const totalAmount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const updateQuantity = (productId: string, nextQuantity: number) => {
    setCartItems((prev) =>
      nextQuantity <= 0
        ? prev.filter((item) => item.productId !== productId)
        : prev.map((item) =>
            item.productId === productId ? { ...item, quantity: nextQuantity } : item
          )
    );
  };

  const removeItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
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
        localStorage.removeItem('vamboo-woods-cart');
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
      <div className="min-h-screen bg-gradient-to-b from-background via-background-700 to-background-800 flex items-center justify-center px-4">
        <div className="max-w-lg w-full rounded-2xl border border-primary/25 bg-background-700/60 backdrop-blur-xl p-8 text-center shadow-earth-lg">
          <h1 className="text-3xl font-display text-white mb-3">Your cart is empty</h1>
          <p className="text-white/70 mb-8">
            Add handcrafted pieces to your cart and continue with a purchase enquiry.
          </p>
          <button
            onClick={() => router.push('/products')}
            className="btn-gold px-7 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center gap-2"
          >
            Browse Collection
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background-700 to-background-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="text-center mb-10 md:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-primary/80 mb-3">Secure Checkout Enquiry</p>
          <h1 className="text-4xl md:text-5xl font-display text-white mb-4">Purchase Enquiry</h1>
          <p className="text-white/75 text-lg max-w-2xl mx-auto">
            Share your details and our team will connect with you to confirm availability, finalize pricing, and arrange payment.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr] gap-6 md:gap-8">
          <section className="rounded-2xl border border-primary/20 bg-background-700/65 backdrop-blur-xl p-6 md:p-8 shadow-earth-lg">
            <h2 className="text-2xl font-display text-white mb-6">Your Details</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-white/85 mb-2">Full Name *</label>
                <input
                  {...register('customerName')}
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-xl border border-primary/25 bg-background-800/75 text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-primary/60"
                />
                {errors.customerName && <p className="text-red-300 text-sm mt-2">{errors.customerName.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/85 mb-2">Email Address *</label>
                <input
                  {...register('customerEmail')}
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-xl border border-primary/25 bg-background-800/75 text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-primary/60"
                />
                {errors.customerEmail && <p className="text-red-300 text-sm mt-2">{errors.customerEmail.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-white/85 mb-2">Phone Number (Optional)</label>
                <input
                  {...register('customerPhone')}
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 rounded-xl border border-primary/25 bg-background-800/75 text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-primary/60"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white/85 mb-2">Additional Message (Optional)</label>
                <textarea
                  {...register('message')}
                  rows={5}
                  placeholder="Any customization requests, delivery notes, or questions..."
                  className="w-full px-4 py-3 rounded-xl border border-primary/25 bg-background-800/75 text-white placeholder-white/35 focus:outline-none focus:ring-2 focus:ring-primary/60"
                />
                {errors.message && <p className="text-red-300 text-sm mt-2">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 btn-gold py-3.5 px-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Enquiry</span>
                  </>
                )}
              </button>
            </form>
          </section>

          <aside className="rounded-2xl border border-primary/20 bg-background-700/65 backdrop-blur-xl p-6 md:p-7 shadow-earth-lg h-fit xl:sticky xl:top-24">
            <h2 className="text-2xl font-display text-white mb-6">Order Summary</h2>

            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="rounded-xl border border-primary/20 bg-background-800/70 p-3.5 flex gap-3"
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-primary/25 shrink-0">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-white line-clamp-2">{item.name}</p>
                    <p className="text-sm text-primary/90 mt-0.5">{formatCurrency(item.price)} each</p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-lg border border-primary/25 bg-background-700/60">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-l-lg"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-9 text-center text-sm font-medium text-white">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="h-8 w-8 inline-flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 rounded-r-lg"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId)}
                        className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-red-300 hover:text-red-200 hover:bg-red-500/10"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-white">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-primary/20">
              <div className="flex items-center justify-between text-xl font-semibold text-white mb-2">
                <span>Total Amount</span>
                <span className="text-primary">{formatCurrency(totalAmount)}</span>
              </div>
              <div className="rounded-lg border border-primary/20 bg-primary/10 p-3 mt-4">
                <p className="text-sm text-white/85 flex items-start gap-2">
                  <ShieldCheck size={16} className="text-primary mt-0.5 shrink-0" />
                  We&apos;ll contact you within 24 hours to confirm your order and payment details.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default EnquiryPage;
