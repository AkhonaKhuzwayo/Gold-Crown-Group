import React from 'react';
import { FXBullLogo, EggHenLogo } from './Logos';
import { AboutCEO } from './AboutCEO';
import { TrendingUp, Egg, ArrowRight, Sparkles, Building2, ShieldCheck } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="bg-[#0A0A0A] text-white">
      
      {/* Hero Section */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A] text-white">
        {/* Background Video Loop with Dark Overlay */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-35 scale-105"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-stock-market-graphic-animation-41584-large.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/85 to-[#0A0A0A]/40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.95)_100%)]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#141414]/90 border border-[#D4AF37]/40 mb-8 backdrop-blur-sm shadow-[0_0_20px_rgba(212,175,55,0.15)]">
            <Sparkles className="w-4 h-4 text-[#F5D061]" />
            <span className="text-xs uppercase tracking-[0.2em] text-[#F5D061] font-semibold">
              Diversified South African Holding Company
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5D061] to-[#D4AF37]">
              Gold Crown Business Group
            </span>
            <span className="block text-2xl sm:text-3xl lg:text-4xl font-light text-neutral-400 mt-2 font-sans tracking-normal">
              (Pty) Ltd
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-lg sm:text-xl text-neutral-300 font-light mb-10 leading-relaxed">
            Operating at the intersection of financial markets and enterprise growth — building sustainable ventures and unlocking new opportunities.
          </p>

          {/* Two Primary Navigation Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={() => {
                onNavigate('fx');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.7)] hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 group"
            >
              <TrendingUp className="w-4 h-4 text-[#0A0A0A]" />
              <span>Explore Gold Crown FX</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => {
                onNavigate('eggs');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border-2 border-[#D4AF37] text-[#F5D061] font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg group"
            >
              <Egg className="w-4 h-4 text-[#D4AF37] group-hover:text-[#0A0A0A]" />
              <span>Explore Gold Crown Eggs</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

        </div>
      </section>

      {/* About the Group & Founder/CEO Section */}
      <AboutCEO />

      {/* Portfolio Divisions Showcase (Overview Cards Only - NO Pricing Displayed Here) */}
      <section className="py-24 bg-[#0A0A0A] border-t border-[#D4AF37]/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-3">
              Corporate Portfolio
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
              Our Operating Divisions
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              Driving excellence across financial markets and agricultural production in South Africa.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mt-6" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Division 1: Gold Crown FX */}
            <div className="bg-[#141414] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 shadow-xl group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <FXBullLogo className="w-16 h-16 shadow-lg group-hover:scale-105 transition-transform" />
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30">
                    Division 01
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                  Gold Crown FX
                </h3>

                <p className="text-sm text-[#D4AF37] font-semibold tracking-wider mb-4">
                  Downloading Coins • Forex Trading & Education • Exness Partner
                </p>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-8">
                  Offering specialized forex trading education, private market analysis sessions, and professional account management. Partnered with Exness, we empower traders with robust risk strategies, expert mentorship, and institutional insights.
                </p>
              </div>
            </div>

            {/* Division 2: Gold Crown Eggs */}
            <div className="bg-[#141414] border border-[#D4AF37]/30 hover:border-[#D4AF37] rounded-3xl p-8 sm:p-10 flex flex-col justify-between transition-all duration-300 shadow-xl group">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <EggHenLogo className="w-16 h-16 shadow-lg group-hover:scale-105 transition-transform" />
                  <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-bold px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30">
                    Division 02
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-3">
                  Gold Crown Eggs
                </h3>

                <p className="text-sm text-[#D4AF37] font-semibold tracking-wider mb-4">
                  ESTD 2025 • Poultry Farming & Fresh Egg Production
                </p>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light mb-8">
                  Specializing in high-quality chicken egg production and farming. We supply fresh, nutritious grade-A eggs to households, local retailers, and catering businesses across South Africa with unwavering standards of food safety and customer satisfaction.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
