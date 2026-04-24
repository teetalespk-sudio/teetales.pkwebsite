
import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Truck, Palette, ShoppingBag, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DESIGNS } from '../constants';
import { GradientText } from '../components/ui/gradient-text';
import { FeatureCarousel, type ImageSet } from '../components/ui/animated-feature-carousel';
import { Testimonials } from '../components/ui/testimonials-columns-1';
import GradientMenu from '../components/ui/gradient-menu';
import { ModalPricing } from '../components/ui/modal-pricing';

export const Home = () => {
  const carouselImages: ImageSet = {
    alt: "Customization Process",
    step1img1: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800",
    step1img2: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800",
    step2img1: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800",
    step2img2: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=800",
    step3img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800",
    step4img: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000",
  };

  return (
    <div className="pt-28 bg-white">
      {/* Section 1: Hero Section */}
      <section className="relative w-full overflow-hidden bg-gray-100">
        <div className="relative w-full aspect-[21/9] md:aspect-[25/10]">
          <img 
            src="/hero-banner.png" 
            className="w-full h-full object-cover"
            alt="Teetales.pk Hero Banner"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // Fallback if image is not yet uploaded or named differently
              const target = e.target as HTMLImageElement;
              target.src = "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000";
            }}
          />
          <div className="absolute inset-0 bg-black/5 flex flex-col items-center justify-end pb-12 md:pb-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <Link to="/library" className="px-12 py-4 bg-black text-white hover:bg-white hover:text-black border border-black text-xs font-bold uppercase tracking-widest transition-all duration-300 shadow-xl">
                Shop Collection
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Fit & Categories */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16">
          {/* Left Column: Teetales Fit */}
          <div className="space-y-8">
            <div className="inline-block px-3 py-1 bg-black text-white text-[10px] font-bold uppercase tracking-widest mb-4">The Fit Guide</div>
            <h2 className="text-4xl font-bold uppercase tracking-tighter leading-none">The Teetales Fit</h2>
            <p className="text-text-secondary text-lg leading-relaxed max-w-md">
              Our signature <strong>extra slim</strong> fit features a tapered line, a more comfortable chest and a narrow hem. 
              Engineered for the modern man who values both style and comfort.
            </p>
            <div className="aspect-[3/4] bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 group relative">
              <img 
                src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt="Teetales Fit"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Link to="/customize" className="px-8 py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest">
                  Discover the Model
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Categories */}
          <div className="grid grid-cols-1 gap-12">
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-6 flex items-center gap-3">
                <Zap className="w-5 h-5 text-sky-500" /> T-Shirts
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {['Drop Shoulder', 'Full Sleeves', 'Regular', 'V-Neck', 'Cuban Collar', 'Polos'].map((cat) => (
                  <Link key={cat} to={`/library?category=${cat}`} className="px-6 py-4 border border-gray-200 text-[11px] font-bold uppercase tracking-widest text-center hover:border-black hover:bg-black hover:text-white transition-all">
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold uppercase tracking-tighter mb-6 flex items-center gap-3">
                <Palette className="w-5 h-5 text-sky-500" /> Others
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {['Hoodies', 'Jackets', 'Trousers', 'Track Suits', 'Jeans', 'Shorts'].map((cat) => (
                  <Link key={cat} to={`/library?category=${cat}`} className="px-6 py-4 border border-gray-200 text-[11px] font-bold uppercase tracking-widest text-center hover:border-black hover:bg-black hover:text-white transition-all">
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: How We Craft Your Tales */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-4">Our Process</h2>
            <h3 className="text-4xl font-bold uppercase tracking-tighter">How We Craft Your Tales</h3>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">From selection to mockups and ordering through WhatsApp, we ensure every detail is perfect.</p>
          </div>
          <FeatureCarousel image={carouselImages} />
        </div>
      </section>

      {/* Section 4: Editorial Shoots */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-sky-600 mb-4">Editorial Shoot</h2>
              <h3 className="text-4xl font-bold uppercase tracking-tighter">The 2026 Lookbook</h3>
            </div>
            <Link to="/library" className="text-[10px] font-bold uppercase tracking-widest border-b border-black pb-1 hover:text-sky-600 hover:border-sky-600 transition-colors">
              View All Shoots
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Shirts', price: 'Premium Combed Cotton', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=800' },
              { title: 'Hoodies', price: 'Heavy-weight Fleece', img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800' },
              { title: 'Jackets', price: 'Artisanal Craftsmanship', img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=800' },
            ].map((item, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden mb-6 rounded-xl shadow-xl shadow-black/5">
                  <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={item.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">Explore {item.title}</p>
                  </div>
                </div>
                <h3 className="text-lg font-bold uppercase tracking-tighter">{item.title}</h3>
                <p className="text-[11px] text-gray-400 uppercase tracking-widest mt-1">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Testimonials */}
      <Testimonials />

      {/* Section 6: Discover New Collection */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-16">
            <h2 className="text-3xl font-bold uppercase tracking-tighter">Discover New Collection of Tees</h2>
            <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest">
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
              <button className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-black hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: 'Black T-shirt DTF Prints', img: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=800' },
              { name: 'White T-shirt DTF Prints', img: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=800' },
              { name: 'Grey T-shirt DTF Prints', img: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=800' },
              { name: 'Cotton Trousers', img: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&q=80&w=800' },
            ].map((item, idx) => (
              <Link key={idx} to="/library" className="group">
                <div className="aspect-[3/4] bg-white overflow-hidden mb-6 border border-gray-100 group-hover:border-black transition-all duration-500 rounded-2xl p-8">
                  <img src={item.img} alt={item.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="text-[11px] font-bold uppercase tracking-widest text-center">{item.name}</h3>
                <p className="text-[10px] text-gray-400 mt-2 text-center">Premium DTF Series</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Personal Shopper */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              alt="Personal Shopper"
            />
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur px-4 py-2 rounded-full flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Live from Outlet</span>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-4xl font-bold uppercase tracking-tighter">Personal Shopper</h2>
            <p className="text-text-secondary text-lg leading-relaxed">
              With our Personal Shopper service, you can discover the collection through a dedicated video call. 
              Receive tailored advice to help you choose the perfect pieces and optimize your time.
            </p>
            <p className="text-text-secondary text-lg leading-relaxed">
              Also customize anything you like - from XXXL sizes to custom fits for Polos and Trousers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a 
                href="https://wa.me/923431659033" 
                className="flex items-center justify-center gap-3 px-10 py-4 bg-green-600 text-white text-[11px] font-bold uppercase tracking-widest hover:bg-green-700 transition-all rounded-full shadow-lg shadow-green-600/20"
              >
                Book on WhatsApp Video
              </a>
              <ModalPricing />
            </div>
            <p className="text-[10px] text-gray-400 italic">* Custom fit upgrade requires a one-time subscription of Rs 3000 for 2 years.</p>
          </div>
        </div>
      </section>

      {/* Section 8: Founder's Story */}
      <section className="py-24 bg-black text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sky-500/10 blur-[120px] -z-0" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-sky-400">Our Heritage</h2>
              <h3 className="text-5xl font-bold uppercase tracking-tighter leading-none">The Teetales Story</h3>
              <div className="space-y-6 text-gray-400 text-base leading-relaxed">
                <p>
                  In 2023, while working in pharmaceuticals, our founder noticed a gap in the market: 
                  well-known outlets offered ordinary T-shirts with poor fits and weak stitching. 
                  In Peshawar, Gen-Z was embracing tees, but only low-quality polyester options existed.
                </p>
                <p>
                  Teetales.pk was born to raise standards. We believe clothing shouldn't just fit your body—it should represent your story. 
                  Built from scratch with the first local DTF setup, we stand on four principles: 
                  <strong> Premium Cotton</strong>, <strong>Clean Stitching</strong>, <strong>Affordability</strong>, and <strong>Customization</strong>.
                </p>
                <p>
                  For us, business is a mission to uplift people, create employment, and contribute to the community. 
                  The name says it all: <strong>Tee (T-shirt) + Tales (Stories)</strong>. 
                  Our vision is to lead Pakistan's apparel industry and take our vibe to the international stage.
                </p>
                <p className="italic text-white font-serif text-lg">"Wear Your Story. Wear Your Vibe."</p>
              </div>
            </div>
            <div className="aspect-[4/5] bg-gray-900 rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=1000" 
                className="w-full h-full object-cover opacity-80" 
                alt="Founder Story"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Quality Commitment */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-tighter">Premium Quality</h4>
              <p className="text-sm text-gray-500">We use only the finest combed cotton and high-grade DTF materials for maximum durability.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
                <Truck className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-tighter">Fast Delivery</h4>
              <p className="text-sm text-gray-500">Our streamlined process ensures your custom orders are printed and shipped within 48 hours.</p>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold uppercase tracking-tighter">Ethical Production</h4>
              <p className="text-sm text-gray-500">Every Teetales garment is produced under fair labor conditions in our local workshops.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Menu */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40 hidden md:block">
        <GradientMenu />
      </div>
    </div>
  );
};
