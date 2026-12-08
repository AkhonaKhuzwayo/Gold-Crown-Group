import React from 'react';
import { FXBullLogo } from './Logos';
import { FXPackage } from '../types';
import { Check, TrendingUp, ShieldCheck, Zap, ArrowRight, UserPlus } from 'lucide-react';

interface GoldCrownFXProps {
  packages: FXPackage[];
  pricing: Record<string, number>;
  onSelectPackage: (pkg: FXPackage) => void;
  openFXPortalModal: () => void;
}

export function GoldCrownFX({ packages, pricing, onSelectPackage, openFXPortalModal }: GoldCrownFXProps) {
  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header with FX Bull Logo */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16 bg-[#141414] p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center space-x-6 z-10">
            <FXBullLogo className="w-24 h-24 shrink-0 shadow-lg" />
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#0A0A0A] border border-[#D4AF37]/30 text-xs text-[#F5D061] mb-2">
                <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Downloading Coins • Forex Trading & Education</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Gold Crown FX
              </h1>
              <p className="text-sm text-[#D4AF37] font-semibold tracking-wider mt-1">
                Official Exness Partner & Elite Trading Academy
              </p>
            </div>
          </div>

          <div className="max-w-xl z-10 text-neutral-300 text-sm sm:text-base leading-relaxed border-t lg:border-t-0 lg:border-l border-[#D4AF37]/20 pt-6 lg:pt-0 lg:pl-8">
            A division of Gold Crown Business Group (Pty) Ltd offering forex trading services and education. Partnered with Exness, we empower individuals with the skills and tools to succeed in the forex market through a robust trading environment, expert insights, and tailored support.
          </div>
        </div>

        {/* Portal Access Banner */}
        <div className="mb-12 bg-gradient-to-r from-[#141414] via-[#1A1A1A] to-[#141414] border border-[#D4AF37]/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/30 text-[#F5D061]">
              <UserPlus className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white">Already registered as an FX Client?</h3>
              <p className="text-xs text-neutral-400">Log into your FX Client Portal to view mentorship status, past invoices, and CEO session schedules.</p>
            </div>
          </div>
          <button
            onClick={openFXPortalModal}
            className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-wider hover:bg-[#F5D061] transition-all whitespace-nowrap shadow-md"
          >
            FX Client Portal Login
          </button>
        </div>

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-2">
            Professional Mentorship & Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">
            One-Time Session & Service Packages
          </h2>
          <p className="text-neutral-400 text-sm">
            Select a package below to create your client profile, customize your mentorship preferences, and complete checkout.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => {
            const currentPrice = pricing[pkg.id] !== undefined ? pricing[pkg.id] : pkg.price;
            
            return (
              <div 
                key={pkg.id}
                className={`relative bg-[#141414] rounded-3xl p-8 border flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 ${
                  pkg.popular 
                    ? 'border-[#D4AF37] shadow-[0_10px_30px_rgba(212,175,55,0.15)] bg-gradient-to-b from-[#1A1A1A] to-[#141414]' 
                    : 'border-[#D4AF37]/20 hover:border-[#D4AF37]/60'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-md">
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{pkg.duration}</span>
                    <TrendingUp className="w-5 h-5 text-[#F5D061]" />
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                  <p className="text-sm text-neutral-400 mb-6 leading-relaxed">{pkg.description}</p>

                  <div className="mb-6 pb-6 border-b border-[#D4AF37]/20">
                    <span className="text-xs uppercase tracking-widest text-neutral-400 block mb-1">One-Time Fee</span>
                    <div className="flex items-baseline space-x-1">
                      <span className="font-serif text-3xl sm:text-4xl font-bold text-[#F5D061]">R {currentPrice.toLocaleString()}</span>
                      <span className="text-xs text-neutral-400">ZAR</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm text-neutral-300">
                        <Check className="w-4 h-4 text-[#F5D061] shrink-0 mt-1" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectPackage({ ...pkg, price: currentPrice })}
                  className={`w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]'
                      : 'bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] hover:bg-[#D4AF37] hover:text-[#0A0A0A]'
                  }`}
                >
                  <span>Get Started / Select Package</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            );
          })}
        </div>

        {/* Exness Partnership Banner */}
        <div className="mt-16 bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061] shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white">Trusted Exness Brokerage Partner</h4>
              <p className="text-xs text-neutral-400 mt-0.5">Experience lightning-fast execution, ultra-tight spreads, and secure trading infrastructure.</p>
            </div>
          </div>
          <a
            href="https://www.exness.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] hover:bg-[#D4AF37] hover:text-[#0A0A0A] font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
          >
            Open Exness Account
          </a>
        </div>

      </div>
    </div>
  );
}
