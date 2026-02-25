import Link from 'next/link';
import { ArrowRight, CheckCircle2, Home, Sparkles } from 'lucide-react';

const EnquirySuccessPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background-700 to-background-800">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="rounded-3xl border border-primary/25 bg-background-700/65 backdrop-blur-xl shadow-earth-lg p-8 md:p-10 text-center">
          <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center bg-primary/15 border border-primary/35 mb-7">
            <CheckCircle2 className="text-primary" size={40} />
          </div>

          <p className="text-xs uppercase tracking-[0.24em] text-primary/80 mb-3">Enquiry Confirmed</p>
          <h1 className="text-4xl md:text-5xl font-display text-white mb-5">Enquiry Submitted</h1>

          <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Thank you for your interest in our handcrafted collection. Your enquiry has been received successfully, and our team will connect within 24 hours with availability and pricing details.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
            <Link
              href="/products"
              className="btn-gold btn-premium w-full py-3.5 px-4 rounded-xl font-semibold inline-flex items-center justify-center gap-2"
            >
              Continue Shopping
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/"
              className="w-full py-3.5 px-4 rounded-xl font-semibold inline-flex items-center justify-center gap-2 border border-primary/35 text-primary hover:bg-primary/10 transition-colors"
            >
              <Home size={17} />
              Back to Home
            </Link>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/10 p-5 text-left">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="text-primary" size={17} />
              <h2 className="text-lg font-semibold text-white">What happens next?</h2>
            </div>
            <ul className="text-sm text-white/80 space-y-2">
              <li>We review your enquiry within 24 hours.</li>
              <li>Our team contacts you with availability and pricing.</li>
              <li>You confirm your order and payment arrangement.</li>
              <li>We prepare secure packaging and dispatch your items.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquirySuccessPage;
