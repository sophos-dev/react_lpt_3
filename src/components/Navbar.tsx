import React, { useState } from 'react';
import { Page } from '../types';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
  kikoCount?: number;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, kikoCount = 10 }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: Page }[] = [
    { label: "Challenge", page: 'index' },
    { label: "Accueil", page: 'accueil' },
    { label: "A Propos", page: 'propos' },
    { label: "Nos Projets", page: 'projet' },
    { label: "Mission", page: 'mission' },
    { label: "Contact", page: 'contact' },
    { label: "Jeux", page: 'jeux' },
  ];

  const handleNavClick = (page: Page) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 w-full z-50 bg-[#161308]/90 backdrop-blur-md border-b border-[#4d4732]/30 shadow-md">
      <nav className="flex justify-between items-center px-4 md:px-8 py-3.5 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => handleNavClick('index')}
          data-purpose="brand-logo"
        >
          <div className="w-10 h-10 flex items-center justify-center transition-transform group-hover:scale-105">
            <svg className="w-full h-full fill-[#FFD700]" viewBox="0 0 100 100">
              <path d="M50 0 L100 50 L50 100 L0 50 Z" fill="none" stroke="#FFD700" strokeWidth="8"></path>
              <path d="M50 20 L80 50 L50 80 L20 50 Z" fill="#FFD700"></path>
            </svg>
          </div>
          <div className="flex flex-col leading-none font-bold text-lg md:text-xl uppercase tracking-tight">
            <span className="text-[#FFD700]">LES PROS</span>
            <span className="text-white">de la Tech</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 active:scale-95 ${
                  isActive
                    ? 'text-[#FFD700] font-bold border-b-2 border-[#FFD700] pb-1'
                    : 'text-[#d0c6ab] hover:text-[#FFD700]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Right Header Controls (Kiko Badge & External CTA) */}
        <div className="hidden sm:flex items-center gap-4">
          <div className="bg-[#FFB800] text-black px-3.5 py-1.5 rounded-full flex items-center gap-2 font-bold text-xs md:text-sm shadow-sm">
            <span>{kikoCount} KIKO</span>
            <div className="bg-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] font-black text-black">
              K
            </div>
          </div>
          <a
            href="https://os.rudore.co/lpt/challenges/public"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#ffd700] text-[#221b00] font-bold px-5 py-2 rounded-lg hover:shadow-[0_0_15px_rgba(255,215,0,0.35)] transition-all active:scale-95 text-sm flex items-center gap-1.5"
          >
            <span>Commencer</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#d0c6ab] hover:text-[#FFD700] focus:outline-none"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1f1b10] border-b border-[#4d4732]/40 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`text-left text-base py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-[#FFD700]/10 text-[#FFD700] font-bold border-l-4 border-[#FFD700]'
                      : 'text-[#d0c6ab] hover:bg-[#393528]/50 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#4d4732]/30 flex flex-col sm:hidden gap-3">
            <div className="bg-[#FFB800] text-black px-4 py-2 rounded-lg flex items-center justify-between font-bold text-sm">
              <span>Solde de Kikos</span>
              <span className="bg-white text-black px-2 py-0.5 rounded-full text-xs font-black">{kikoCount} KIKO</span>
            </div>
            <a
              href="https://os.rudore.co/lpt/challenges/public"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#ffd700] text-[#221b00] font-bold text-center py-2.5 rounded-lg text-sm flex items-center justify-center gap-2"
            >
              <span>Commencer le Challenge</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
