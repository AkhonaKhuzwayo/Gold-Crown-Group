import React from 'react';

export function GroupCrestLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img 
      src="/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.52__1__21933cb2.jpeg" 
      alt="Gold Crown Business Group Logo" 
      className={`${className} rounded-xl object-cover border border-[#D4AF37]/50 shadow-md`}
    />
  );
}

export function FXBullLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img 
      src="/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.52_dc2796c0.jpeg" 
      alt="Gold Crown FX Logo" 
      className={`${className} rounded-xl object-cover border border-[#D4AF37]/50 shadow-md`}
    />
  );
}

export function EggHenLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <img 
      src="/assets/aistudio/WhatsApp_Image_2026-11-30_at_11.36.53_71227757.jpeg" 
      alt="Gold Crown Eggs Logo" 
      className={`${className} rounded-xl object-cover border border-[#D4AF37]/50 shadow-md`}
    />
  );
}
