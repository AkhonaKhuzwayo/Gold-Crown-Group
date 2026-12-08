import React from 'react';
import { GroupCrestLogo, FXBullLogo, EggHenLogo } from './Logos';
import { Mail, Phone, MessageSquare, Globe, MapPin, ArrowUpRight } from 'lucide-react';

interface ContactFooterProps {
  onNavigate: (page: string) => void;
}

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  const whatsappUrl = "https://wa.me/27659593022?text=Hello%20Gold%20Crown%20Business%20Group,%20I%20would%20like%20to%20inquire%20about...";

  const handleNav = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#D4AF37]/30 pt-20 pb-12 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Contact Card Banner */}
        <div className="bg-gradient-to-r from-[#141414] via-[#1A1A1A] to-[#141414] border border-[#D4AF37]/40 rounded-3xl p-8 sm:p-12 mb-16 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-bold block mb-2">
              Connect With Us
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
              Ready to Partner or Inquire?
            </h3>
            <p className="text-neutral-300 text-sm sm:text-base max-w-xl font-light">
              Reach out directly for corporate inquiries, Gold Crown FX mentorship, or bulk agricultural egg orders across South Africa.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#16A34A] text-white font-bold text-xs uppercase tracking-wider hover:scale-105 transition-all shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center justify-center space-x-3 whitespace-nowrap"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp: 065 959 3022</span>
            </a>

            <a
              href="mailto:anelemthembu30@gmail.com"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#0A0A0A] border border-[#D4AF37] text-[#F5D061] font-bold text-xs uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#0A0A0A] hover:scale-105 transition-all flex items-center justify-center space-x-3 whitespace-nowrap"
            >
              <Mail className="w-5 h-5" />
              <span>Email Us</span>
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-[#D4AF37]/20">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <GroupCrestLogo className="w-12 h-12" />
              <div>
                <span className="font-serif text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#F5D061] to-[#D4AF37]">
                  GOLD CROWN
                </span>
                <span className="block text-[10px] tracking-[0.25em] text-[#D4AF37]/80 uppercase font-medium">
                  Business Group (Pty) Ltd
                </span>
              </div>
            </div>

            <p className="text-sm text-neutral-400 leading-relaxed font-light pr-4">
              A diversified South African holding company operating at the intersection of financial markets and agricultural enterprise, founded by Anele Mthembu.
            </p>

            <div className="flex items-center space-x-3 text-sm text-neutral-300">
              <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Johannesburg & Pretoria, South Africa</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="text-neutral-400 hover:text-[#F5D061] transition-colors">Home</button>
              </li>
              <li>
                <button onClick={() => handleNav('home')} className="text-neutral-400 hover:text-[#F5D061] transition-colors">About CEO (Anele Mthembu)</button>
              </li>
              <li>
                <button onClick={() => handleNav('fx')} className="text-neutral-400 hover:text-[#F5D061] transition-colors">Gold Crown FX</button>
              </li>
              <li>
                <button onClick={() => handleNav('eggs')} className="text-neutral-400 hover:text-[#F5D061] transition-colors">Gold Crown Eggs</button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="text-neutral-400 hover:text-[#F5D061] transition-colors">Contact Support</button>
              </li>
            </ul>
          </div>

          {/* Divisions */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Our Divisions</h4>
            <div className="space-y-4">
              <div 
                onClick={() => handleNav('fx')}
                className="cursor-pointer p-3 rounded-xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all group"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <FXBullLogo className="w-6 h-6" />
                  <span className="font-bold text-white text-xs group-hover:text-[#F5D061]">Gold Crown FX</span>
                </div>
                <p className="text-[11px] text-neutral-400">Forex Trading & Exness Partner</p>
              </div>

              <div 
                onClick={() => handleNav('eggs')}
                className="cursor-pointer p-3 rounded-xl bg-[#141414] border border-[#D4AF37]/20 hover:border-[#D4AF37] transition-all group"
              >
                <div className="flex items-center space-x-2 mb-1">
                  <EggHenLogo className="w-6 h-6" />
                  <span className="font-bold text-white text-xs group-hover:text-[#F5D061]">Gold Crown Eggs</span>
                </div>
                <p className="text-[11px] text-neutral-400">ESTD 2025 • Fresh Farm Eggs</p>
              </div>
            </div>
          </div>

          {/* Official Contact & Socials */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4AF37]">Contact & Social</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:anelemthembu30@gmail.com" className="text-neutral-400 hover:text-[#F5D061] transition-colors flex items-center space-x-2 text-xs">
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                  <span>anelemthembu30@gmail.com</span>
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-[#F5D061] transition-colors flex items-center space-x-2 text-xs">
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>065 959 3022</span>
                </a>
              </li>
              <li>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-[#F5D061] transition-colors flex items-center space-x-2 text-xs">
                  <Globe className="w-4 h-4 text-[#D4AF37]" />
                  <span>Gold Crown Business Group Pty Ltd</span>
                </a>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-[#F5D061] transition-colors flex items-center space-x-2 text-xs">
                  <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
                  <span>@gold_crown_business_group</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© {new Date().getFullYear()} Gold Crown Business Group (Pty) Ltd. All rights reserved.</p>
          <div className="flex items-center space-x-6">
            <span>Registered South African Holding Company</span>
            <span>•</span>
            <span>Founder: Anele Mthembu</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
