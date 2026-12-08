import React from 'react';
import { EggHenLogo } from './Logos';
import { EggBatch } from '../types';
import { Egg, ShoppingCart, ShieldCheck, Truck, Sparkles } from 'lucide-react';

interface GoldCrownEggsProps {
  batches: EggBatch[];
  pricing: Record<string, number>;
  onOrderBatch: (batch: EggBatch) => void;
}

export function GoldCrownEggs({ batches, pricing, onOrderBatch }: GoldCrownEggsProps) {
  // Image mapping for each batch card (using official Gold Crown Eggs artwork asset)
  const batchImages: Record<string, string> = {
    tray_30: "/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.53_71227757.jpeg",
    pack_60: "/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.53_71227757.jpeg",
    bulk_90: "/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.53_71227757.jpeg"
  };

  return (
    <div className="bg-[#0A0A0A] text-white min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header with Egg Hen Logo */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16 bg-[#141414] p-8 sm:p-10 rounded-sm border border-[#D4AF37]/30 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="flex items-center space-x-6 z-10">
            <EggHenLogo className="w-24 h-24 shrink-0 shadow-lg" />
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-sm bg-[#0A0A0A] border border-[#D4AF37]/30 text-xs text-[#F5D061] mb-2">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>ESTD 2025 • Poultry Farming & Egg Production</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white">
                Gold Crown Eggs
              </h1>
              <p className="text-sm text-[#D4AF37] font-semibold tracking-wider mt-1">
                Farm Fresh Grade-A Eggs Distributed Across South Africa
              </p>
            </div>
          </div>

          <div className="max-w-xl z-10 text-neutral-300 text-sm sm:text-base leading-relaxed border-t lg:border-t-0 lg:border-l border-[#D4AF37]/20 pt-6 lg:pt-0 lg:pl-8">
            A division of Gold Crown Business Group (Pty) Ltd specializing in high-quality chicken egg production and farming. We deliver fresh, nutritious eggs to households and businesses across South Africa with a focus on quality, safety, and customer satisfaction.
          </div>
        </div>

        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-2">
            Agricultural E-Commerce
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold mb-3">
            Fresh Farm Egg Batches & Wholesale
          </h2>
          <p className="text-neutral-400 text-sm">
            Grade-A farm fresh eggs packaged securely for homes, retailers, and caterers. Select your batch below.
          </p>
        </div>

        {/* Batches Grid with Sharp Edges and Attached Image Above Each Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {batches.map((batch) => {
            const currentPrice = pricing[batch.id] !== undefined ? pricing[batch.id] : batch.price;
            const imgSrc = batchImages[batch.id] || "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80";

            return (
              <div 
                key={batch.id}
                className={`relative bg-[#141414] rounded-sm border flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 overflow-hidden ${
                  batch.popular 
                    ? 'border-[#D4AF37] shadow-[0_10px_30px_rgba(212,175,55,0.2)]' 
                    : 'border-[#D4AF37]/30 hover:border-[#D4AF37]/70'
                }`}
              >
                {/* Image attached above card content with sharp edges */}
                <div className="relative w-full h-56 overflow-hidden border-b border-[#D4AF37]/20">
                  <img
                    src={imgSrc}
                    alt={batch.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80" />
                  {batch.popular && (
                    <div className="absolute top-4 right-4 px-3 py-1 rounded-sm bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] font-bold text-xs uppercase tracking-widest shadow-md">
                      Best Value Pack
                    </div>
                  )}
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">{batch.eggCount} Eggs ({batch.trays} {batch.trays === 1 ? 'Tray' : 'Trays'})</span>
                      <Egg className="w-5 h-5 text-[#F5D061]" />
                    </div>

                    <h3 className="font-serif text-2xl font-bold text-white mb-2">{batch.name}</h3>
                    <p className="text-sm text-neutral-400 mb-6 leading-relaxed">{batch.description}</p>

                    <div className="mb-8 pb-6 border-b border-[#D4AF37]/20">
                      <span className="text-xs uppercase tracking-widest text-neutral-400 block mb-1">Price per Pack</span>
                      <div className="flex items-baseline space-x-1">
                        <span className="font-serif text-3xl sm:text-4xl font-bold text-[#F5D061]">R {currentPrice.toLocaleString()}</span>
                        <span className="text-xs text-neutral-400">ZAR</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onOrderBatch({ ...batch, price: currentPrice })}
                    className={`w-full py-4 rounded-sm font-bold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 ${
                      batch.popular
                        ? 'bg-gradient-to-r from-[#F5D061] to-[#D4AF37] text-[#0A0A0A] hover:shadow-[0_0_20px_rgba(212,175,55,0.5)]'
                        : 'bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] hover:bg-[#D4AF37] hover:text-[#0A0A0A]'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Order Batch Now</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Quality & Delivery Highlights */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-sm p-6 flex items-start space-x-4">
            <div className="p-3 rounded-sm bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white mb-1">Strict Quality Assurance</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">Our hens are raised under optimal biosecurity and nutritional standards, producing consistently clean, rich-yolked, grade-A eggs.</p>
            </div>
          </div>

          <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-sm p-6 flex items-start space-x-4">
            <div className="p-3 rounded-sm bg-[#0A0A0A] border border-[#D4AF37]/40 text-[#F5D061] shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-white mb-1">Reliable Delivery & Collection</h4>
              <p className="text-xs text-neutral-400 leading-relaxed">Choose doorstep delivery or quick farm depot collection across our service regions with secure shock-proof packaging.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
