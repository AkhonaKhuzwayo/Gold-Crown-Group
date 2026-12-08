import React from 'react';
import { ArrowRight, TrendingUp, Egg, Sparkles } from 'lucide-react';

interface HeroProps {
  onExploreFX: () => void;
  onOrderEggs: () => void;
}

export function Hero({ onExploreFX, onOrderEggs }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A] text-white">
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
        {/* Luxury gradient vignette overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/80 to-[#0A0A0A]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,10,10,0.9)_100%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        
        {/* Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#141414]/90 border border-[#D4AF37]/40 mb-8 backdrop-blur-sm shadow-[0_0_20px_rgba(212,175,55,0.15)]">
          <Sparkles className="w-4 h-4 text-[#F5D061]" />
          <span className="text-xs uppercase tracking-[0.2em] text-[#F5D061] font-semibold">
            Diversified South African Holding Company
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F5D061] to-[#D4AF37]">
            Gold Crown Business Group
          </span>
          <span className="block text-2xl sm:text-3xl lg:text-4xl font-light text-neutral-400 mt-2 font-sans tracking-normal">
            (Pty) Ltd
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-neutral-300 font-light mb-10 leading-relaxed">
          Operating at the intersection of financial markets and enterprise growth — building sustainable ventures and unlocking new opportunities.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <button
            onClick={onExploreFX}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#B8860B] text-[#0A0A0A] font-bold text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:shadow-[0_0_35px_rgba(212,175,55,0.7)] hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 group"
          >
            <TrendingUp className="w-5 h-5 text-[#0A0A0A]" />
            <span>Explore Gold Crown FX</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>

          <button
            onClick={onOrderEggs}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#141414]/80 backdrop-blur-md border-2 border-[#D4AF37] text-[#F5D061] font-bold text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg"
          >
            <Egg className="w-5 h-5 text-[#D4AF37] group-hover:text-[#0A0A0A]" />
            <span>Order Gold Crown Eggs</span>
          </button>
        </div>

        {/* Division Highlights Banner */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          <div 
            onClick={onExploreFX}
            className="cursor-pointer bg-[#141414]/60 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] p-6 rounded-2xl text-left transition-all duration-300 group hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs tracking-widest text-[#D4AF37] uppercase font-bold">Division 01</span>
              <span className="p-2 rounded-lg bg-[#0A0A0A] text-[#F5D061] group-hover:scale-110 transition-transform">
                <TrendingUp className="w-5 h-5" />
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-1">Gold Crown FX</h3>
            <p className="text-sm text-neutral-400">Downloading Coins • Forex Trading & Education • Exness Partner</p>
          </div>

          <div 
            onClick={onOrderEggs}
            className="cursor-pointer bg-[#141414]/60 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] p-6 rounded-2xl text-left transition-all duration-300 group hover:shadow-[0_10px_30px_rgba(212,175,55,0.1)]"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs tracking-widest text-[#D4AF37] uppercase font-bold">Division 02</span>
              <span className="p-2 rounded-lg bg-[#0A0A0A] text-[#F5D061] group-hover:scale-110 transition-transform">
                <Egg className="w-5 h-5" />
              </span>
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-1">Gold Crown Eggs</h3>
            <p className="text-sm text-neutral-400">ESTD 2025 • Premium Poultry & Fresh Farm Egg Production</p>
          </div>
        </div>

      </div>
    </section>
  );
}
