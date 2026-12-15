import { servicesData } from '../data/servicesData';
import { CheckCircle2, ShieldCheck, ArrowRight, Truck, Building2, Wrench, Compass, Factory, Layers } from 'lucide-react';

interface ServicesPageProps {
  onOpenQuote: (serviceTitle?: string) => void;
}

export function ServicesPage({ onOpenQuote }: ServicesPageProps) {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck': return <Truck className="w-8 h-8 text-[#F28C28]" />;
      case 'Building2': return <Building2 className="w-8 h-8 text-[#F28C28]" />;
      case 'Wrench': return <Wrench className="w-8 h-8 text-[#F28C28]" />;
      case 'Compass': return <Compass className="w-8 h-8 text-[#F28C28]" />;
      case 'Factory': return <Factory className="w-8 h-8 text-[#F28C28]" />;
      default: return <Layers className="w-8 h-8 text-[#F28C28]" />;
    }
  };

  return (
    <div className="bg-white text-gray-900 py-16">
      {/* Page Header */}
      <section className="bg-[#0b1d30] text-white py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F28C28_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>Professional Industrial Capabilities</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-['Montserrat'] uppercase tracking-tight">
            OUR ENGINEERING & FABRICATION SERVICES
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            From heavy-duty petroleum storage tanks and fuel tankers to structural steel warehouses and custom vehicle bodies.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 mb-20">
        {servicesData.map((service, idx) => (
          <div
            key={service.id}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
              idx % 2 === 1 ? 'lg:grid-flow-dense' : ''
            }`}
          >
            <div className={`space-y-6 ${idx % 2 === 1 ? 'lg:col-start-2' : ''}`}>
              <div className="flex items-center space-x-3">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center shadow-md">
                  {getServiceIcon(service.iconName)}
                </div>
                <div>
                  <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                    {service.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#102A43] font-['Montserrat'] mt-1">
                    {service.title}
                  </h2>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                {service.fullDesc}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#102A43]">Key Capabilities & Specifications:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <CheckCircle2 className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
                      <span className="text-xs font-semibold text-gray-800">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onOpenQuote(service.title)}
                  className="bg-gradient-to-r from-[#F28C28] to-amber-600 hover:from-amber-600 hover:to-[#F28C28] text-white font-bold px-8 py-3.5 rounded-xl shadow-lg shadow-orange-600/20 transition-all inline-flex items-center space-x-2 text-sm"
                >
                  <span>REQUEST A QUOTE FOR THIS SERVICE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className={`${idx % 2 === 1 ? 'lg:col-start-1' : ''}`}>
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100 group bg-slate-200">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
