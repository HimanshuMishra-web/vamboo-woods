import Link from 'next/link';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';

const EnquirySuccessPage = () => {
  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center px-4">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          
          <h1 className="text-2xl font-bold text-amber-900 mb-4">
            Enquiry Submitted Successfully!
          </h1>
          
          <p className="text-amber-700 mb-6">
            Thank you for your interest in our handcrafted products. We have received your enquiry and will contact you within 24 hours with pricing and availability details.
          </p>
          
          <div className="space-y-4">
            <Link
              href="/products"
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <span>Continue Shopping</span>
              <ArrowRight size={18} />
            </Link>
            
            <Link
              href="/"
              className="w-full border border-amber-600 text-amber-600 hover:bg-amber-600 hover:text-white py-3 px-4 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <Home size={18} />
              <span>Back to Home</span>
            </Link>
          </div>
          
          <div className="mt-8 p-4 bg-amber-50 rounded-lg">
            <h3 className="font-semibold text-amber-900 mb-2">What happens next?</h3>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• We&apos;ll review your enquiry within 24 hours</li>
              <li>• We&apos;ll contact you with pricing and availability</li>
              <li>• You can confirm your order and arrange payment</li>
              <li>• We&apos;ll carefully package and ship your items</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquirySuccessPage;
