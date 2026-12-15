import { PageType } from '../types';
import { servicesData } from '../data/servicesData';
import { initialProjectsData } from '../data/projectsData';
import { 
  ShieldCheck, 
  ChevronRight, 
  Truck, 
  Building2, 
  Wrench, 
  Compass, 
  Factory, 
  Layers, 
  Award, 
  CheckCircle2, 
  Phone, 
  Star,
  ArrowRight
} from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: PageType) => void;
  onOpenQuote: (service?: string) => void;
}

export function HomePage({ setCurrentPage, onOpenQuote }: HomePageProps) {
  // Map icon names to components
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Truck': return <Truck className="w-7 h-7 text-[#F28C28]" />;
      case 'Building2': return <Building2 className="w-7 h-7 text-[#F28C28]" />;
      case 'Wrench': return <Wrench className="w-7 h-7 text-[#F28C28]" />;
      case 'Compass': return <Compass className="w-7 h-7 text-[#F28C28]" />;
      case 'Factory': return <Factory className="w-7 h-7 text-[#F28C28]" />;
      default: return <Layers className="w-7 h-7 text-[#F28C28]" />;
    }
  };

  const whyChooseUs = [
    { title: 'Quality Craftsmanship', desc: 'Precision engineering and superior welding standards on every fabrication project.' },
    { title: 'Experienced Technical Expertise', desc: 'Over 15 years of industry experience led by certified master welders and engineers.' },
    { title: 'Durable & Reliable Products', desc: 'Heavy-duty certified steel built to withstand rigorous Nigerian industrial conditions.' },
    { title: 'Customized Engineering Solutions', desc: 'Tailored tank and truck body fabrication built exactly to your required dimensions.' },
    { title: 'Customer-Focused Service', desc: 'Dedicated client support from initial consultation through final site delivery.' },
    { title: 'Commitment to Safety & Standards', desc: 'Strict compliance with NMDPRA, DPR, and global industrial safety regulations.' },
    { title: 'Professional Project Execution', desc: 'On-time delivery and structured milestone tracking for zero operational delays.' },
    { title: 'Competitive & Transparent Pricing', desc: 'Exceptional industrial value without compromising on material grade or strength.' },
  ];

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center bg-[#091524] text-white overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-slate-900">
          <img
            src="/public/assets/aistudio/IMG-20261215-WA0013_14b86b07.jpg"
            alt="Endurance Steel Industrial Operations"
            loading="eager"
            fetchPriority="high"
            className="w-full h-full object-cover object-center opacity-30 transform scale-105 duration-10000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d30] via-[#0b1d30]/90 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d30] via-transparent to-black/60"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Trust badge */}
            <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase backdrop-blur-md">
              <ShieldCheck className="w-4 h-4" />
              <span>RC-644652 • Nigeria&apos;s Premier Steel Fabrication & Engineering Partner</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-['Montserrat'] tracking-tight leading-none uppercase">
              ENGINEERING STRENGTH. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F28C28] via-amber-500 to-yellow-400">
                BUILDING ENDURANCE.
              </span>
            </h1>

            <p className="text-lg sm:text-xl font-bold text-gray-200 font-['Montserrat']">
              Your Trusted Partner in Steel Fabrication, Petroleum Storage Solutions & Industrial Engineering.
            </p>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              At Endurance Steel Multipurpose Limited, we transform engineering ideas into durable, reliable, and high-performance industrial solutions. From custom petroleum storage tanks to structural steel fabrication and specialized vehicle bodies, we deliver quality craftsmanship built to stand the test of time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => {
                  setCurrentPage('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-[#F28C28] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-orange-600/30 transition-all flex items-center justify-center space-x-2 text-base group"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={() => onOpenQuote()}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-md font-bold px-8 py-4 rounded-xl transition-all flex items-center justify-center space-x-2 text-base"
              >
                <span>REQUEST A QUOTE</span>
              </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 pt-10 border-t border-gray-800/80 mt-12">
              <div>
                <p className="text-2xl sm:text-3xl font-black text-[#F28C28] font-['Montserrat']">15+</p>
                <p className="text-xs sm:text-sm text-gray-400">Years Experience</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-[#F28C28] font-['Montserrat']">500+</p>
                <p className="text-xs sm:text-sm text-gray-400">Projects Completed</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-[#F28C28] font-['Montserrat']">100%</p>
                <p className="text-xs sm:text-sm text-gray-400">Safety Compliance</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-blue-100 text-[#102A43] px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider">
                <span>About Endurance Steel</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-[#102A43] font-['Montserrat'] leading-tight">
                Building Strength Through Engineering Excellence.
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Endurance Steel Multipurpose Limited is a premier Nigerian engineering and fabrication company committed to delivering dependable industrial solutions through quality craftsmanship, technical knowledge, and relentless innovation.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Headquartered in Ibadan, Oyo State, our operations focus on the design, fabrication, and construction of petroleum storage tanks, fuel tankers, structural steel components, industrial warehouses, and customized vehicle bodies.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  'Certified Welders & Engineers',
                  'State-of-the-Art Fabrication Yard',
                  'Strict Quality Control & Testing',
                  'Nationwide Project Delivery'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 bg-white p-3.5 rounded-xl border border-gray-200 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-[#F28C28] shrink-0" />
                    <span className="font-semibold text-sm text-[#102A43]">{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={() => {
                    setCurrentPage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center space-x-2 text-[#102A43] font-bold hover:text-[#F28C28] transition-colors group"
                >
                  <span className="text-base uppercase tracking-wider">Read Full Company Profile</span>
                  <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-200">
                <img
                  src="/public/assets/aistudio/IMG-20261215-WA0015_a3fa8d79.jpg"
                  alt="Industrial Steel Cutting & Fabrication in Ibadan"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[450px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                  <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest">Ojoo Road, Ibadan Workshop</span>
                  <p className="text-lg font-bold font-['Montserrat']">Precision Beam Fabrication & Cutting</p>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-[#102A43] text-white p-6 rounded-2xl shadow-2xl border-2 border-[#F28C28] hidden sm:block">
                <p className="text-3xl font-black text-[#F28C28] font-['Montserrat']">RC-644652</p>
                <p className="text-xs text-gray-300 font-medium">Registered Corporate Entity</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Our Capabilities
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-[#102A43] font-['Montserrat']">
              OUR CORE SERVICES & PRODUCTS
            </h2>
            <p className="text-gray-600 text-base">
              Providing robust, high-performance industrial engineering and fabrication solutions tailored for petroleum marketers, construction firms, and corporate enterprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200/80 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative h-56 overflow-hidden bg-slate-200">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="bg-[#F28C28] text-white text-xs font-bold px-3 py-1 rounded-full">
                      {service.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 flex items-center justify-center">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <h3 className="text-xl font-bold text-[#102A43] font-['Montserrat']">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {service.shortDesc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => {
                        setCurrentPage('services');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#102A43] hover:text-[#F28C28] font-bold text-sm flex items-center space-x-1 transition-colors"
                    >
                      <span>Learn More</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenQuote(service.title)}
                      className="bg-gray-100 hover:bg-[#F28C28] hover:text-white text-[#102A43] text-xs font-bold px-3 py-2 rounded-lg transition-colors"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-[#102A43] hover:bg-blue-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all inline-flex items-center space-x-2"
            >
              <span>View All Services & Specifications</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#0b1d30] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">
              Excellence & Reliability
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-['Montserrat']">
              WHY CHOOSE US?
            </h2>
            <p className="text-gray-300 text-base">
              We combine engineering mastery, rigorous safety standards, and unmatched dedication to deliver exceptional industrial results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-[#F28C28] transition-colors group space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F28C28]/20 border border-[#F28C28]/40 flex items-center justify-center text-[#F28C28] font-black font-['Montserrat']">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold font-['Montserrat'] group-hover:text-[#F28C28] transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="space-y-3">
              <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Our Work Portfolio
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-[#102A43] font-['Montserrat']">
                FEATURED INDUSTRIAL PROJECTS
              </h2>
            </div>
            <button
              onClick={() => {
                setCurrentPage('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-4 md:mt-0 text-[#102A43] hover:text-[#F28C28] font-bold flex items-center space-x-1 group"
            >
              <span className="text-base">View Full Gallery</span>
              <ArrowRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {initialProjectsData.slice(0, 3).map((proj) => (
              <div
                key={proj.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200 group flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#102A43] text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    {proj.category}
                  </div>
                </div>
                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#102A43] font-['Montserrat'] mb-2">
                      {proj.title}
                    </h3>
                    <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">
                      {proj.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-500">
                    <span>Client: {proj.client || 'Verified Client'}</span>
                    <button
                      onClick={() => {
                        setCurrentPage('projects');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="text-[#F28C28] hover:underline"
                    >
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-gradient-to-br from-[#102A43] via-[#0b1d30] to-blue-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F28C28_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase">
            <span>Start Your Project</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-black font-['Montserrat'] tracking-tight">
            LET&apos;S BUILD SOMETHING STRONGER TOGETHER.
          </h2>
          
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Have an industrial project or fabrication requirement? Our team is ready to help you turn your ideas into dependable engineering solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <a
              href="tel:08033305547"
              className="w-full sm:w-auto bg-[#F28C28] hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-xl shadow-xl shadow-orange-600/30 transition-all flex items-center justify-center space-x-3 text-base"
            >
              <Phone className="w-5 h-5" />
              <span>CALL US NOW: 0803 330 5547</span>
            </a>
            
            <button
              onClick={() => onOpenQuote()}
              className="w-full sm:w-auto bg-white hover:bg-gray-100 text-[#102A43] font-bold px-8 py-4 rounded-xl shadow-xl transition-all flex items-center justify-center space-x-2 text-base"
            >
              <span>REQUEST A QUOTE</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
