'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background-700 to-background-800 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Get In Touch</span>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mt-4 mb-8 leading-tight">
              Contact Us
              <span className="block text-white/90">We&apos;re Here to Help</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              Have questions about our handcrafted collection? Want to collaborate with us? 
              We&apos;d love to hear from you and discuss how we can serve your luxury needs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-24 bg-background-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information */}
            <div>
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Contact Information</span>
              <h2 className="text-4xl font-display font-light text-white mt-4 mb-12">
                Let&apos;s Connect
              </h2>
              
              <div className="space-y-8">
                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">Email Us</h3>
                    <p className="text-white/70 mb-2">Send us an email anytime</p>
                    <a href="mailto:info@vamboowoods.com" className="text-primary hover:text-primary-400 transition-colors duration-300">
                      info@vamboowoods.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">Call Us</h3>
                    <p className="text-white/70 mb-2">Monday to Friday, 9 AM to 6 PM</p>
                    <a href="tel:+919876543210" className="text-primary hover:text-primary-400 transition-colors duration-300">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">Visit Us</h3>
                    <p className="text-white/70 mb-2">Our showroom location</p>
                    <address className="text-white/80 not-italic">
                      123 Heritage Lane<br />
                      New Delhi, India 110001
                    </address>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-1">Business Hours</h3>
                    <p className="text-white/70 mb-2">When you can reach us</p>
                    <div className="text-white/80 space-y-1">
                      <div>Monday - Friday: 9:00 AM - 6:00 PM</div>
                      <div>Saturday: 10:00 AM - 4:00 PM</div>
                      <div>Sunday: Closed</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-12 p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-xl border border-primary/20">
                <h3 className="text-lg font-medium text-white mb-3">For Artisans</h3>
                <p className="text-white/80 leading-relaxed">
                  Are you a master artisan interested in partnering with us? We&apos;re always looking to 
                  collaborate with skilled craftspeople who share our commitment to excellence and 
                  cultural preservation.
                </p>
                <a href="mailto:artisans@vamboowoods.com" className="text-primary hover:text-primary-400 transition-colors duration-300 font-medium">
                  artisans@vamboowoods.com
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Send Message</span>
              <h2 className="text-4xl font-display font-light text-white mt-4 mb-8">
                Get In Touch
              </h2>
              
              {isSubmitted ? (
                <div className="bg-gradient-to-br from-primary/20 to-primary/10 border border-primary/30 rounded-xl p-8 text-center">
                  <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-medium text-white mb-2">Message Sent!</h3>
                  <p className="text-white/80">
                    Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-white mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white placeholder-white/40"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white placeholder-white/40"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-white mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white placeholder-white/40"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-white mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="product">Product Information</option>
                        <option value="custom">Custom Order</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="artisan">Artisan Collaboration</option>
                        <option value="support">Customer Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-primary/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300 bg-background-600 text-white placeholder-white/40 resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-medium transition-all duration-300 ${
                      isSubmitting
                        ? 'bg-white/10 text-white/40 cursor-not-allowed'
                        : 'bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background shadow-lg hover:shadow-xl btn-premium'
                    }`}
                  >
                    <Send size={20} />
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">FAQ</span>
            <h2 className="text-4xl font-display font-light text-white mt-4">Frequently Asked Questions</h2>
          </div>
          
          <div className="space-y-8">
            <div className="bg-background-700 rounded-xl p-8 shadow-sm border border-primary/20">
              <h3 className="text-lg font-medium text-white mb-3">How do I place a custom order?</h3>
              <p className="text-white/80 leading-relaxed">
                Custom orders are our specialty. Contact us with your requirements, and we&apos;ll connect you 
                directly with our master artisans to create a one-of-a-kind piece tailored to your vision.
              </p>
            </div>
            
            <div className="bg-background-700 rounded-xl p-8 shadow-sm border border-primary/20">
              <h3 className="text-lg font-medium text-white mb-3">What is your shipping policy?</h3>
              <p className="text-white/80 leading-relaxed">
                We offer worldwide shipping with premium packaging to ensure your handcrafted pieces arrive 
                safely. All items are carefully wrapped and insured during transit.
              </p>
            </div>
            
            <div className="bg-background-700 rounded-xl p-8 shadow-sm border border-primary/20">
              <h3 className="text-lg font-medium text-white mb-3">How can I verify authenticity?</h3>
              <p className="text-white/80 leading-relaxed">
                Every piece comes with a certificate of authenticity and a story card detailing the artisan 
                and traditional techniques used. We maintain detailed records of all our craftspeople.
              </p>
            </div>
            
            <div className="bg-background-700 rounded-xl p-8 shadow-sm border border-primary/20">
              <h3 className="text-lg font-medium text-white mb-3">Do you offer artisan workshops?</h3>
              <p className="text-white/80 leading-relaxed">
                Yes! We organize exclusive workshops where you can learn traditional techniques directly 
                from master artisans. Contact us for upcoming workshop schedules and availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
