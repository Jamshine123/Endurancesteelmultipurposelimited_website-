import { PageType } from '../types';
import { Phone, Mail, MapPin, ShieldCheck, Wrench, ChevronRight } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: PageType) => void;
  onOpenQuote: () => void;
}

export function Footer({ setCurrentPage, onOpenQuote }: FooterProps) {
  const handleNav = (page: PageType) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#091524] text-gray-300 pt-16 pb-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-[#F28C28] flex items-center justify-center shadow-lg">
                <Wrench className="w-5 h-5 text-white transform -rotate-45" />
              </div>
              <div>
                <span className="font-black text-lg text-white font-['Montserrat'] tracking-tight">
                  ENDURANCE <span className="text-[#F28C28]">STEEL</span>
                </span>
                <span className="block text-[10px] text-[#8A949E] uppercase tracking-widest font-semibold">
                  Multipurpose Limited
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Your dependable partner in high-precision steel fabrication, petroleum storage solutions, fuel tankers, and structural engineering across Nigeria.
            </p>
            <div className="inline-flex items-center space-x-2 bg-blue-950/80 border border-blue-800/50 px-3 py-1.5 rounded-lg text-xs text-blue-200">
              <ShieldCheck className="w-4 h-4 text-[#F28C28]" />
              <span className="font-semibold">RC Number: RC-644652</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 font-['Montserrat'] uppercase tracking-wider border-l-4 border-[#F28C28] pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Our Services' },
                { id: 'projects', label: 'Projects / Our Work' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id as PageType)}
                    className="hover:text-[#F28C28] transition-colors flex items-center space-x-1.5 group"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-[#F28C28] transform group-hover:translate-x-1 transition-transform" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-white font-bold text-base mb-4 font-['Montserrat'] uppercase tracking-wider border-l-4 border-[#F28C28] pl-3">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-gray-400">
              {[
                'Tank & Tanker Construction',
                'Structural Steel Fabrication',
                'Petroleum Storage Solutions',
                'Vehicle Bodies & Lorry Construction',
                'Petroleum Engineering Consultancy',
                'Industrial Warehouse Structures',
              ].map((service, idx) => (
                <li key={idx} className="hover:text-white transition-colors flex items-center space-x-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28]" />
                  <span className="line-clamp-1">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-base mb-4 font-['Montserrat'] uppercase tracking-wider border-l-4 border-[#F28C28] pl-3">
              Contact Info
            </h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                <span>Km 143, Lagos Way, Ojoo Road, Opposite S.A.O Filling Station, Ashi, Ibadan, close to Agidigbo FM Radio Station, Ibadan, Oyo State, Nigeria.</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#F28C28] shrink-0" />
                <a href="tel:08033305547" className="hover:text-white font-medium">0803 330 5547</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#F28C28] shrink-0" />
                <a href="mailto:endurancesteel@gmail.com" className="hover:text-white font-medium">endurancesteel@gmail.com</a>
              </li>
            </ul>
            <div className="pt-2">
              <button
                onClick={onOpenQuote}
                className="w-full bg-[#F28C28] hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded-lg text-sm shadow-md transition-all text-center block"
              >
                Request a Quote Today
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-gray-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 Endurance Steel Multipurpose Limited (RC-644652). All Rights Reserved.</p>
          <p className="mt-2 sm:mt-0 text-gray-400">
            Engineering Strength. Building Endurance across Nigeria.
          </p>
        </div>
      </div>
    </footer>
  );
}
