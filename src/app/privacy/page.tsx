import { Shield, Lock, Eye, FileText } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background-700 to-background-800 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-6">
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Privacy & Security</span>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mt-4 mb-8 leading-tight">
              Privacy Policy
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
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
            
            {/* Information We Collect */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Information We Collect</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  We collect information that you provide directly to us when you:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Create an account or profile on our website</li>
                  <li>Place an order or make a purchase</li>
                  <li>Subscribe to our newsletter or marketing communications</li>
                  <li>Contact us with questions or customer service requests</li>
                  <li>Participate in surveys, contests, or promotions</li>
                </ul>
                <p className="mt-4">
                  The types of information we may collect include your name, email address, phone number, 
                  billing and shipping addresses, payment information, and any other information you choose to provide.
                </p>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <Eye className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">How We Use Your Information</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>We use the information we collect to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Process and fulfill your orders and transactions</li>
                  <li>Send you order confirmations and updates</li>
                  <li>Respond to your comments, questions, and requests</li>
                  <li>Provide customer service and support</li>
                  <li>Send you marketing communications (with your consent)</li>
                  <li>Improve our website, products, and services</li>
                  <li>Detect, prevent, and address technical issues and fraud</li>
                  <li>Comply with legal obligations and enforce our terms</li>
                </ul>
              </div>
            </div>

            {/* Information Sharing */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <Lock className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Information Sharing & Disclosure</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may share 
                  your information only in the following circumstances:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-white">Service Providers:</strong> We may share information with 
                  trusted third-party service providers who assist us in operating our website, conducting 
                  business, or serving our customers.</li>
                  <li><strong className="text-white">Legal Requirements:</strong> We may disclose information 
                  if required by law or in response to valid requests by public authorities.</li>
                  <li><strong className="text-white">Business Transfers:</strong> In the event of a merger, 
                  acquisition, or sale of assets, your information may be transferred as part of that transaction.</li>
                  <li><strong className="text-white">With Your Consent:</strong> We may share your information 
                  with your explicit consent or at your direction.</li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mr-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-3xl font-display font-light text-white">Data Security</h2>
              </div>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  We implement appropriate technical and organizational security measures to protect your 
                  personal information against unauthorized access, alteration, disclosure, or destruction. 
                  However, no method of transmission over the Internet or electronic storage is 100% secure, 
                  and we cannot guarantee absolute security.
                </p>
                <p>
                  We use industry-standard encryption technologies (SSL/TLS) to protect sensitive information 
                  during transmission and store your data on secure servers with restricted access.
                </p>
              </div>
            </div>

            {/* Your Rights */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Your Rights</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access and receive a copy of your personal information</li>
                  <li>Rectify inaccurate or incomplete information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Object to or restrict processing of your information</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                  <li>Lodge a complaint with a supervisory authority</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us at{' '}
                  <a href="mailto:privacy@vamboowoods.com" className="text-primary hover:text-primary-400 underline">
                    privacy@vamboowoods.com
                  </a>
                </p>
              </div>
            </div>

            {/* Cookies */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Cookies & Tracking Technologies</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  We use cookies and similar tracking technologies to enhance your browsing experience, 
                  analyze website traffic, and understand user preferences. You can control cookie settings 
                  through your browser preferences.
                </p>
                <p>
                  Types of cookies we use:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong className="text-white">Essential Cookies:</strong> Required for the website to function properly</li>
                  <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how visitors interact with our website</li>
                  <li><strong className="text-white">Functional Cookies:</strong> Remember your preferences and settings</li>
                  <li><strong className="text-white">Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
                </ul>
              </div>
            </div>

            {/* Changes to This Policy */}
            <div className="bg-background-600 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Changes to This Privacy Policy</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices 
                  or for other operational, legal, or regulatory reasons. We will notify you of any material 
                  changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                </p>
                <p>
                  We encourage you to review this Privacy Policy periodically to stay informed about how 
                  we protect your information.
                </p>
              </div>
            </div>

            {/* Contact Us */}
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl p-8 border border-primary/20">
              <h2 className="text-3xl font-display font-light text-white mb-6">Contact Us</h2>
              <div className="space-y-4 text-white/80 leading-relaxed">
                <p>
                  If you have any questions, concerns, or requests regarding this Privacy Policy or our 
                  data practices, please contact us:
                </p>
                <div className="space-y-2">
                  <p>
                    <strong className="text-white">Email:</strong>{' '}
                    <a href="mailto:privacy@vamboowoods.com" className="text-primary hover:text-primary-400 underline">
                      privacy@vamboowoods.com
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

