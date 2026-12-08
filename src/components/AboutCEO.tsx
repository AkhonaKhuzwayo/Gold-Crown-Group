import React from 'react';
import { Award, Target, CheckCircle2 } from 'lucide-react';

export function AboutCEO() {
  return (
    <section id="about" className="py-24 bg-[#141414] text-white border-t border-b border-[#D4AF37]/20 relative">
      {/* Subtle gold glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-3">
            Leadership & Vision
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-4">
            Founder & Chief Executive Officer
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* CEO Portrait Photo Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              {/* Outer Luxury Frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#D4AF37] via-[#F5D061] to-[#997A15] rounded-3xl opacity-60 blur-sm" />
              
              <div className="relative bg-[#0A0A0A] border-2 border-[#D4AF37] rounded-2xl p-6 text-center shadow-2xl overflow-hidden group">
                
                {/* Portrait Photo */}
                <div className="relative w-full aspect-[4/5] bg-gradient-to-b from-[#1F1F1F] to-[#0A0A0A] rounded-xl border border-[#D4AF37]/30 flex flex-col items-center justify-center overflow-hidden mb-6 shadow-inner">
                  <img
                    src="/assets/aistudio/image_a6743d4a.png"
                    alt="Anele Mthembu - Founder & CEO"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/90 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <h3 className="font-serif text-xl font-bold text-white tracking-wide">Anele Mthembu</h3>
                    <p className="text-xs text-[#F5D061] uppercase tracking-wider font-semibold mt-0.5">Founder & CEO</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-left border-t border-[#D4AF37]/20 pt-4">
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-neutral-400">Holding</span>
                    <span className="text-sm font-bold text-[#F5D061]">Gold Crown Group</span>
                  </div>
                  <div>
                    <span className="block text-[10px] uppercase tracking-widest text-neutral-400">Primary Focus</span>
                    <span className="text-sm font-bold text-[#F5D061]">Markets & Agriculture</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Executive Bio & Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-md bg-[#0A0A0A] border border-[#D4AF37]/30 text-xs text-[#F5D061]">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Visionary Leadership in South Africa</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Anele Mthembu
            </h3>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
              Anele Mthembu is a financial market analyst, trader, and founder of Gold Crown Business Group (Pty) Ltd. Driven by passion and precision, Anele operates at the intersection of financial markets and enterprise growth.
            </p>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed font-light">
              As founder of Gold Crown Business Group, he oversees a diversified portfolio of companies, with a focus on building sustainable ventures and unlocking new opportunities. With a commitment to expansion and impact, Anele's work is rooted in strategy, foresight, and creating value that extends beyond profit — building platforms that create opportunities for others.
            </p>

            {/* Core Values / Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/20">
                <Target className="w-5 h-5 text-[#F5D061] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white text-sm">Strategic Precision</h4>
                  <p className="text-xs text-neutral-400 mt-1">Disciplined risk management and sustainable business models.</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 p-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/20">
                <CheckCircle2 className="w-5 h-5 text-[#F5D061] shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-white text-sm">Sustainable Impact</h4>
                  <p className="text-xs text-neutral-400 mt-1">Creating value and opportunities for communities across South Africa.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
