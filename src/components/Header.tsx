import { useState } from 'react';
import { PageType } from '../types';
import { Phone, Mail, MapPin, Menu, X, ShieldCheck, Wrench, ChevronRight } from 'lucide-react';

interface HeaderProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
  onOpenQuote: () => void;
}

export function Header({ currentPage, setCurrentPage, onOpenQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: PageType; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Our Services' },
    { id: 'projects', label: 'Projects / Our Work' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const handleNavClick = (page: PageType) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top Bar */}
      <div className="bg-[#102A43] text-gray-200 text-xs sm:text-sm border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between">
          <div className="flex items-center space-x-6 overflow-x-auto py-1 no-scrollbar">
            <a href="tel:08033305547" className="flex items-center space-x-1.5 hover:text-[#F28C28] transition-colors whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#F28C28]" />
              <span className="font-medium">0803 330 5547</span>
            </a>
            <a href="mailto:endurancesteel@gmail.com" className="hidden sm:flex items-center space-x-1.5 hover:text-[#F28C28] transition-colors whitespace-nowrap">
              <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>endurancesteel@gmail.com</span>
            </a>
            <div className="hidden md:flex items-center space-x-1.5 text-gray-300 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-[#F28C28]" />
              <span>Km 143, Lagos Way, Ojoo Road, Ashi, Ibadan</span>
            </div>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <span className="bg-[#F28C28]/20 text-[#F28C28] border border-[#F28C28]/40 px-2 py-0.5 rounded text-xs font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> RC-644652
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-[#0b1d30] backdrop-blur-md bg-opacity-95 text-white border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              onClick={() => handleNavClick('home')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#F28C28] to-amber-600 flex items-center justify-center shadow-lg transform group-hover:scale-105 transition-transform">
                <Wrench className="w-6 h-6 text-white transform -rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-lg sm:text-xl tracking-tight leading-none text-white font-['Montserrat']">
                  ENDURANCE <span className="text-[#F28C28]">STEEL</span>
                </span>
                <span className="text-[10px] sm:text-xs text-[#8A949E] tracking-widest font-semibold uppercase mt-0.5">
                  Multipurpose Limited
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    currentPage === link.id
                      ? 'bg-[#F28C28] text-white shadow-md shadow-orange-500/20'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Action Button */}
            <div className="hidden sm:flex items-center space-x-4">
              <button
                onClick={onOpenQuote}
                className="bg-gradient-to-r from-[#F28C28] to-amber-600 hover:from-amber-600 hover:to-[#F28C28] text-white px-5 py-2.5 rounded-lg font-bold text-sm shadow-lg shadow-orange-600/30 transform hover:-translate-y-0.5 transition-all flex items-center space-x-2"
              >
                <span>Request a Quote</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center space-x-2">
              <button
                onClick={onOpenQuote}
                className="sm:hidden bg-[#F28C28] text-white px-3 py-1.5 rounded text-xs font-bold"
              >
                Quote
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-800 focus:outline-none"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0d2238] border-b border-gray-800 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-base font-medium transition-colors flex items-center justify-between ${
                  currentPage === link.id
                    ? 'bg-[#F28C28] text-white font-bold'
                    : 'text-gray-200 hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </button>
            ))}
            <div className="pt-3 border-t border-gray-700">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="w-full bg-[#F28C28] text-white py-3 rounded-lg font-bold text-center shadow-md flex items-center justify-center space-x-2"
              >
                <span>Request a Free Quote</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
