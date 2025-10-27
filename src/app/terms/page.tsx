import { FileText, Gavel, ShoppingBag, CreditCard, Truck, RotateCcw } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background-700 to-background-800 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
              <Gavel className="h-8 w-8 text-primary" />
            </div>
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Legal</span>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mt-4 mb-8 leading-tight">
              Terms & Conditions
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Please read these terms carefully before using our website and purchasing our products.
            </p>
            <p className="text-sm text-white/60 mt-4">
              Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-background-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            
            {/* Acceptance of Terms */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Acceptance of Terms</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  By accessing and using the Vamboo Woods website, you accept and agree to be bound by 
                  these Terms and Conditions. If you do not agree with any part of these terms, you must 
                  not use our website or purchase our products.
                </p>
                <p>
                  We reserve the right to modify these terms at any time. Changes will be effective 
                  immediately upon posting on the website. Your continued use of the website after 
                  changes constitutes acceptance of the modified terms.
                </p>
              </div>
            </div>

            {/* Products & Orders */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Products & Orders</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  <strong className="text-white">Product Information:</strong> We strive to provide accurate 
                  product descriptions, images, and pricing. However, we do not warrant that product 
                  descriptions or other content on the website is accurate, complete, reliable, current, 
                  or error-free.
                </p>
                <p>
                  <strong className="text-white">Pricing:</strong> All prices are in Indian Rupees (₹) 
                  unless otherwise stated. We reserve the right to change prices at any time without notice. 
                  Prices are subject to availability and may vary.
                </p>
                <p>
                  <strong className="text-white">Order Acceptance:</strong> Your order is an offer to purchase 
                  products from us. We reserve the right to accept or reject your order for any reason, 
                  including product availability, errors in pricing or product information, or suspicion 
                  of fraudulent activity.
                </p>
                <p>
                  <strong className="text-white">Custom Orders:</strong> Custom and made-to-order items 
                  are non-refundable and non-returnable unless otherwise specified. Production times 
                  and delivery estimates will be provided at the time of order.
                </p>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <CreditCard className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Payment Terms</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  <strong className="text-white">Payment Methods:</strong> We accept various payment methods 
                  including credit cards, debit cards, bank transfers, and other payment options as displayed 
                  during checkout.
                </p>
                <p>
                  <strong className="text-white">Payment Processing:</strong> All payments are processed 
                  securely through our payment gateway partners. We do not store your complete payment 
                  card information on our servers.
                </p>
                <p>
                  <strong className="text-white">Payment Confirmation:</strong> Your order will be confirmed 
                  once payment is authorized and received. For custom orders, a deposit may be required, 
                  with the balance due before shipment.
                </p>
                <p>
                  <strong className="text-white">Currency:</strong> All transactions are processed in 
                  Indian Rupees (₹). International customers may see prices converted to their local 
                  currency for reference, but the final charge will be in INR.
                </p>
              </div>
            </div>

            {/* Shipping & Delivery */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <Truck className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Shipping & Delivery</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  <strong className="text-white">Shipping Methods:</strong> We offer various shipping 
                  options with different delivery timeframes. Shipping costs and estimated delivery dates 
                  will be displayed during checkout.
                </p>
                <p>
                  <strong className="text-white">Delivery Times:</strong> Estimated delivery times are 
                  provided for reference only and are not guaranteed. Delivery may be delayed due to 
                  factors beyond our control, including weather, customs, or carrier delays.
                </p>
                <p>
                  <strong className="text-white">Risk of Loss:</strong> Title and risk of loss pass to 
                  you upon delivery of the products to the carrier. We are not responsible for any 
                  loss or damage that occurs during shipping.
                </p>
                <p>
                  <strong className="text-white">International Shipping:</strong> International orders 
                  may be subject to customs duties, taxes, and fees imposed by the destination country. 
                  These charges are the customer&apos;s responsibility.
                </p>
              </div>
            </div>

            {/* Returns & Refunds */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <RotateCcw className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Returns & Refunds</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  <strong className="text-white">Return Policy:</strong> We accept returns within 14 days 
                  of delivery for unused items in their original packaging. Custom and personalized items 
                  are non-returnable.
                </p>
                <p>
                  <strong className="text-white">Return Process:</strong> To initiate a return, please 
                  contact our customer service team. Returns must be authorized before sending items back. 
                  Return shipping costs are the customer&apos;s responsibility unless the item is defective or 
                  incorrect.
                </p>
                <p>
                  <strong className="text-white">Refunds:</strong> Refunds will be processed to the 
                  original payment method within 10-14 business days after we receive and inspect the 
                  returned items. Shipping costs are non-refundable unless the return is due to our error.
                </p>
                <p>
                  <strong className="text-white">Damaged or Defective Items:</strong> If you receive 
                  a damaged or defective item, please contact us immediately. We will arrange for 
                  replacement or full refund, including return shipping costs.
                </p>
              </div>
            </div>

            {/* Intellectual Property */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Intellectual Property</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  All content on this website, including text, graphics, logos, images, audio clips, 
                  digital downloads, and software, is the property of Vamboo Woods or its content 
                  suppliers and is protected by Indian and international copyright and trademark laws.
                </p>
                <p>
                  You may not reproduce, distribute, modify, create derivative works, publicly display, 
                  publicly perform, republish, download, store, or transmit any material from our website 
                  without our prior written consent.
                </p>
              </div>
            </div>

            {/* Limitation of Liability */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Limitation of Liability</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  To the fullest extent permitted by law, Vamboo Woods shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, or any loss of 
                  profits or revenues, whether incurred directly or indirectly, or any loss of data, 
                  use, goodwill, or other intangible losses.
                </p>
                <p>
                  Our total liability to you for all claims arising from or related to the use of our 
                  website or products shall not exceed the amount you paid to us in the 12 months 
                  preceding the claim.
                </p>
              </div>
            </div>

            {/* Governing Law */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Governing Law</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  These Terms and Conditions shall be governed by and construed in accordance with the 
                  laws of India, without regard to its conflict of law provisions. Any disputes arising 
                  from these terms or your use of our website shall be subject to the exclusive 
                  jurisdiction of the courts in New Delhi, India.
                </p>
              </div>
            </div>

            {/* Contact Us */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Questions or Concerns</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  If you have any questions about these Terms and Conditions, please contact us:
                </p>
                <div className="space-y-2">
                  <p>
                    <strong className="text-white">Email:</strong>{' '}
                    <a href="mailto:legal@vamboowoods.com" className="text-primary hover:text-primary-400 underline">
                      legal@vamboowoods.com
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Phone:</strong>{' '}
                    <a href="tel:+919876543210" className="text-primary hover:text-primary-400 underline">
                      +91 98765 43210
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Address:</strong> 123 Heritage Lane, New Delhi, India 110001
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

