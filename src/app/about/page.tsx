import Link from 'next/link';
import { Award, Users, Heart, Star } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-background via-background-700 to-background-800 py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-4xl mx-auto">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-display font-light text-white mt-4 mb-8 leading-tight">
              Crafting Excellence
              <span className="block text-white/90">Through Heritage</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
              For generations, we have been the custodians of India&apos;s most exquisite handcrafted traditions, 
              bringing together master artisans and discerning collectors in a celebration of timeless artistry.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-background-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Mission</span>
              <h2 className="text-4xl font-display font-light text-white mt-4 mb-8">
                Preserving Heritage, Creating Legacy
              </h2>
              <div className="space-y-6 text-white/80 leading-relaxed">
                <p>
                  At Vamboo Woods, we believe that every handcrafted piece tells a story of tradition, 
                  skill, and cultural heritage. Our mission is to preserve these ancient art forms while 
                  making them accessible to the modern world.
                </p>
                <p>
                  We work directly with master artisans across India, ensuring fair compensation and 
                  sustainable practices. Each piece in our collection represents hours of meticulous 
                  craftsmanship and generations of knowledge passed down through families.
                </p>
                <p>
                  Our commitment extends beyond commerce – we are passionate advocates for cultural 
                  preservation and economic empowerment of artisan communities.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/20 to-primary/10 rounded-3xl p-8 shadow-2xl border border-primary/30">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-primary/20">
                    <div className="w-full h-32 bg-gradient-to-br from-primary-200 to-primary-300 rounded-lg mb-4"></div>
                    <h3 className="font-medium text-gray-900 text-sm">Traditional Techniques</h3>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Ancient Methods</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-primary/20 mt-8">
                    <div className="w-full h-32 bg-gradient-to-br from-primary-300 to-primary-400 rounded-lg mb-4"></div>
                    <h3 className="font-medium text-gray-900 text-sm">Master Artisans</h3>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Skilled Craftsmen</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-primary/20">
                    <div className="w-full h-32 bg-gradient-to-br from-primary-400 to-primary-500 rounded-lg mb-4"></div>
                    <h3 className="font-medium text-gray-900 text-sm">Premium Materials</h3>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Finest Quality</p>
                  </div>
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-primary/20 mt-8">
                    <div className="w-full h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg mb-4"></div>
                    <h3 className="font-medium text-gray-900 text-sm">Cultural Heritage</h3>
                    <p className="text-xs text-gray-600 uppercase tracking-wide">Timeless Stories</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Our Values</span>
            <h2 className="text-4xl font-display font-light text-white mt-4">What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Heart className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Authenticity</h3>
              <p className="text-white/80 leading-relaxed">
                Every piece is genuinely handcrafted using traditional techniques, ensuring authentic 
                craftsmanship that honors centuries of artistic heritage.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Users className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Community</h3>
              <p className="text-white/80 leading-relaxed">
                We support artisan communities by providing fair wages and sustainable opportunities, 
                helping preserve traditional livelihoods for future generations.
              </p>
            </div>
            <div className="text-center group">
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg transition-all duration-300">
                <Award className="text-primary" size={28} />
              </div>
              <h3 className="text-xl font-medium text-white mb-4">Excellence</h3>
              <p className="text-white/80 leading-relaxed">
                We maintain the highest standards of quality, ensuring each piece meets our exacting 
                criteria for craftsmanship, durability, and aesthetic beauty.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artisan Stories Section */}
      <section className="py-24 bg-background-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-sm font-medium text-primary tracking-wider uppercase">Artisan Stories</span>
            <h2 className="text-4xl font-display font-light text-white mt-4">Meet Our Master Craftsmen</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Artisan 1 */}
            <div className="bg-background-600 rounded-2xl p-8 shadow-lg border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-background font-bold text-xl">R</span>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white">Rajesh Kumar</h3>
                  <p className="text-white/70">Master Potter, Rajasthan</p>
                </div>
              </div>
              <blockquote className="text-white/80 leading-relaxed italic">
                &quot;My family has been creating pottery for seven generations. Each piece I create carries 
                the wisdom of my ancestors and the hope for my children&apos;s future.&quot;
              </blockquote>
              <div className="flex items-center mt-4">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-white/60">25+ years experience</span>
              </div>
            </div>

            {/* Artisan 2 */}
            <div className="bg-background-600 rounded-2xl p-8 shadow-lg border border-primary/20">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4">
                  <span className="text-background font-bold text-xl">P</span>
                </div>
                <div>
                  <h3 className="text-xl font-medium text-white">Priya Sharma</h3>
                  <p className="text-white/70">Textile Weaver, Varanasi</p>
                </div>
              </div>
              <blockquote className="text-white/80 leading-relaxed italic">
                &quot;Weaving is not just my profession, it&apos;s my meditation. Every thread I weave tells a story 
                of patience, precision, and passion for the craft.&quot;
              </blockquote>
              <div className="flex items-center mt-4">
                <div className="flex text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="ml-2 text-sm text-white/60">18+ years experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 bg-gradient-to-r from-background-700 to-background-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-light text-white mb-6">Our Impact</h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              Through our commitment to authentic craftsmanship, we&apos;re making a meaningful difference 
              in the lives of artisans and the preservation of cultural heritage.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-display font-light text-white mb-2">500+</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">Artisans Supported</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-light text-white mb-2">50+</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">Communities</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-light text-white mb-2">1000+</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">Pieces Created</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-display font-light text-white mb-2">15+</div>
              <div className="text-white/70 text-sm uppercase tracking-wide">Traditional Arts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-background">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-display font-light text-white mb-6">
            Join Our Journey
          </h2>
          <p className="text-xl text-white/80 mb-12 leading-relaxed">
            Be part of our mission to preserve traditional craftsmanship and support artisan communities. 
            Each purchase helps sustain these precious art forms for future generations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              href="/products"
              className="bg-gradient-to-r from-primary to-primary-600 hover:from-primary-600 hover:to-primary-700 text-background px-12 py-4 rounded-lg font-medium transition-all duration-300 inline-flex items-center shadow-lg hover:shadow-xl btn-premium"
            >
              Explore Our Collection
            </Link>
            <Link
              href="/contact"
              className="border-2 border-primary text-white hover:bg-primary/10 hover:border-primary-400 px-12 py-4 rounded-lg font-medium transition-all duration-300"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
