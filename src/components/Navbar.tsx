import React, { useState } from 'react';
import { GroupCrestLogo } from './Logos';
import { Shield, Menu, X, User, Lock, TrendingUp, Egg, Home, Mail } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  openAdminModal: () => void;
  openFXPortalModal: () => void;
}

export function Navbar({ currentPage, setCurrentPage, openAdminModal, openFXPortalModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'fx', label: 'Gold Crown FX', icon: TrendingUp },
    { id: 'eggs', label: 'Gold Crown Eggs', icon: Egg },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <GroupCrestLogo className="w-12 h-12 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-[#F5D061] via-[#D4AF37] to-[#AA7C11]">
              GOLD CROWN
            </span>
            <span className="text-[10px] tracking-[0.25em] text-[#D4AF37]/80 uppercase font-medium">
              Business Group (Pty) Ltd
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-xs uppercase tracking-widest font-semibold transition-colors duration-200 py-1 ${
                currentPage === link.id
                  ? 'text-[#F5D061] border-b-2 border-[#D4AF37]'
                  : 'text-neutral-300 hover:text-[#F5D061]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons: FX Client Portal & Admin Portal */}
        <div className="hidden md:flex items-center space-x-3">
          <button
            onClick={openFXPortalModal}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-[#141414] border border-[#D4AF37]/40 text-[#F5D061] hover:bg-[#D4AF37] hover:text-[#0A0A0A] transition-all duration-300 text-xs uppercase tracking-wider font-semibold shadow-sm"
          >
            <User className="w-4 h-4" />
            <span>FX Client Portal</span>
          </button>

          <button
            onClick={openAdminModal}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#141414] to-[#1F1F1F] border border-[#D4AF37]/40 text-[#F5D061] hover:border-[#D4AF37] hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300 text-xs uppercase tracking-wider font-semibold"
          >
            <Shield className="w-4 h-4 text-[#D4AF37]" />
            <span>Admin Portal</span>
          </button>
        </div>

        {/* Mobile menu buttons */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={openFXPortalModal}
            className="p-2 rounded-lg bg-[#141414] border border-[#D4AF37]/30 text-[#F5D061]"
            title="FX Client Portal"
          >
            <User className="w-4 h-4" />
          </button>
          <button
            onClick={openAdminModal}
            className="p-2 rounded-lg bg-[#141414] border border-[#D4AF37]/30 text-[#F5D061]"
            title="Admin Portal"
          >
            <Lock className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-neutral-300 hover:text-[#F5D061] focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-[#D4AF37]/20 px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`flex items-center space-x-3 w-full text-left px-3 py-2.5 rounded-md text-xs uppercase tracking-wider font-semibold ${
                currentPage === link.id
                  ? 'bg-[#141414] text-[#F5D061] border-l-4 border-[#D4AF37]'
                  : 'text-neutral-300 hover:bg-[#141414]/50 hover:text-[#F5D061]'
              }`}
            >
              <link.icon className="w-4 h-4 text-[#D4AF37]" />
              <span>{link.label}</span>
            </button>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#D4AF37]/20">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openFXPortalModal();
              }}
              className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg bg-[#141414] border border-[#D4AF37]/40 text-[#F5D061] font-bold text-[11px] uppercase tracking-wider"
            >
              <User className="w-3.5 h-3.5" />
              <span>FX Portal</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openAdminModal();
              }}
              className="flex items-center justify-center space-x-2 px-3 py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#AA7C11] text-[#0A0A0A] font-bold text-[11px] uppercase tracking-wider"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
