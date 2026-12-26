import { Link } from 'react-router-dom';
import { ArrowRight, Upload, Layers, Sparkles, Calendar, Sliders } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#242424]">
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3 py-1 bg-white border border-[#E9E8E4] rounded-full text-xs font-medium text-[#66745B] tracking-wide uppercase">
              AI-Powered Personal Wardrobe
            </span>
            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.1]">
              Your Closet. <br />
              <span className="italic font-normal text-[#66745B]">Endless Fits.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#858585] max-w-xl leading-relaxed">
              Stop staring at a full closet with nothing to wear. WattaFit digitizes the clothes you already own and curates tailored, occasion-ready outfits every day.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#242424] hover:bg-[#3a3a3a] text-white text-sm font-medium rounded-md transition-colors"
              >
                Build My Wardrobe
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-[#E9E8E4] hover:border-[#242424]/40 text-[#242424] text-sm font-medium rounded-md transition-colors"
              >
                See How It Works
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E9E8E4] rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#E9E8E4]">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#858585]">Today&apos;s Curated Look</p>
                  <p className="font-editorial text-lg font-medium text-[#242424]">Smart Casual · Office</p>
                </div>
                <span className="px-2.5 py-1 bg-[#66745B]/10 text-[#66745B] text-xs font-medium rounded">
                  96% Match
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#F8F7F4] border border-[#E9E8E4] rounded-lg p-4 flex flex-col justify-between aspect-[3/4]">
                  <span className="text-[11px] text-[#858585] uppercase">Top</span>
                  <div>
                    <p className="text-sm font-medium text-[#242424]">Navy Oxford Shirt</p>
                    <p className="text-xs text-[#858585]">Solid · Smart Casual</p>
                  </div>
                </div>
                <div className="bg-[#F8F7F4] border border-[#E9E8E4] rounded-lg p-4 flex flex-col justify-between aspect-[3/4]">
                  <span className="text-[11px] text-[#858585] uppercase">Bottom</span>
                  <div>
                    <p className="text-sm font-medium text-[#242424]">Beige Chinos</p>
                    <p className="text-xs text-[#858585]">Solid · Minimalist</p>
                  </div>
                </div>
                <div className="bg-[#F8F7F4] border border-[#E9E8E4] rounded-lg p-4 flex flex-col justify-between aspect-[3/4]">
                  <span className="text-[11px] text-[#858585] uppercase">Footwear</span>
                  <div>
                    <p className="text-sm font-medium text-[#242424]">Brown Loafers</p>
                    <p className="text-xs text-[#858585]">Leather · Old Money</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="bg-white border-y border-[#E9E8E4] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mb-3">
              How WattaFit Works
            </h2>
            <p className="text-[#858585]">
              Three simple steps to turn your existing closet into a personal styling studio.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: Upload,
                title: 'Upload Your Clothes',
                desc: 'Snap or upload photos of your tops, bottoms, outerwear, footwear, and accessories.',
              },
              {
                step: '02',
                icon: Layers,
                title: 'Build Your Digital Wardrobe',
                desc: 'AI helps categorize colors, patterns, and styles—with full manual control before saving.',
              },
              {
                step: '03',
                icon: Sparkles,
                title: 'Get AI Outfit Recommendations',
                desc: 'Choose your occasion and style. WattaFit pairs items you already own with styling notes.',
              },
            ].map((item) => (
              <div key={item.step} className="p-6 bg-[#F8F7F4] border border-[#E9E8E4] rounded-lg">
                <div className="flex items-center justify-between mb-6">
                  <item.icon className="w-5 h-5 text-[#66745B]" />
                  <span className="text-xs font-medium text-[#858585]">{item.step}</span>
                </div>
                <h3 className="text-lg font-medium mb-2">{item.title}</h3>
                <p className="text-sm text-[#858585] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold mb-3">
            Designed for Effortless Dressing
          </h2>
          <p className="text-[#858585]">
            Every feature is built around your real wardrobe—never pushing random products you don&apos;t own.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: Layers,
              title: 'Digital Wardrobe',
              desc: 'Search, filter by category, color, or style, and manage every piece in one clean space.',
            },
            {
              icon: Sparkles,
              title: 'AI Outfit Generator',
              desc: 'Color harmony, pattern balance, and style scoring combined with natural-language styling.',
            },
            {
              icon: Sliders,
              title: 'Occasion-Based Styling',
              desc: 'From University and Office to Date Night and Weddings—get fits tailored to the moment.',
            },
            {
              icon: Calendar,
              title: 'Outfit Calendar',
              desc: 'Plan your weekly or monthly looks ahead of time so mornings stay calm and decisive.',
            },
            {
              icon: Sliders,
              title: 'Personalized Preferences',
              desc: 'Set favorite colors, avoided shades, and preferred aesthetics to guide every recommendation.',
            },
          ].map((feat) => (
            <div key={feat.title} className="p-6 bg-white border border-[#E9E8E4] rounded-lg">
              <feat.icon className="w-5 h-5 text-[#66745B] mb-4" />
              <h3 className="text-base font-medium mb-2">{feat.title}</h3>
              <p className="text-sm text-[#858585] leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-[#242424] text-white">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
            Ready to rediscover your wardrobe?
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-xl mx-auto">
            Create your free WattaFit account and start generating outfits from the clothes you already own.
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#66745B] hover:bg-[#55614B] text-white text-sm font-medium rounded-md transition-colors"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#F8F7F4] border-t border-[#E9E8E4] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#858585]">
          <span className="font-editorial text-lg font-semibold text-[#242424]">WattaFit</span>
          <p>© {new Date().getFullYear()} WattaFit. Your Closet. Endless Fits.</p>
          <div className="flex gap-6">
            <Link to="/login" className="hover:text-[#242424]">Login</Link>
            <Link to="/register" className="hover:text-[#242424]">Register</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
