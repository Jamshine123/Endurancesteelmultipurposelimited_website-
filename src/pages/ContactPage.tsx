import { useState, FormEvent } from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(servicesData[0].title);
  const [projectDescription, setProjectDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappUrl = 'https://wa.me/2348033305547?text=' + encodeURIComponent('Hello Endurance Steel Multipurpose Limited, I would like to make an inquiry regarding your engineering and steel fabrication services.');

  return (
    <div className="bg-white text-gray-900 py-16">
      {/* Page Header */}
      <section className="bg-[#0b1d30] text-white py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F28C28_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>RC-644652 • Get In Touch</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-['Montserrat'] uppercase tracking-tight">
            CONTACT ENDURANCE STEEL
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Reach out to our engineering team in Ibadan for petroleum storage tanks, steel fabrication, and industrial construction inquiries.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information & Map */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#0b1d30] text-white p-8 rounded-2xl shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-['Montserrat'] text-[#F28C28] border-b border-gray-800 pb-3">
                Corporate Headquarters
              </h3>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-[#F28C28] shrink-0 mt-1" />
                  <span className="leading-relaxed text-gray-300">
                    Km 143, Lagos Way, Ojoo Road, Opposite S.A.O Filling Station, Ashi, Ibadan, close to Agidigbo FM Radio Station, Ibadan, Oyo State, Nigeria.
                  </span>
                </li>

                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-[#F28C28] shrink-0" />
                  <a href="tel:08033305547" className="font-bold hover:text-[#F28C28] transition-colors">
                    0803 330 5547
                  </a>
                </li>

                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-[#F28C28] shrink-0" />
                  <a href="mailto:endurancesteel@gmail.com" className="font-bold hover:text-[#F28C28] transition-colors break-all">
                    endurancesteel@gmail.com
                  </a>
                </li>
              </ul>

              <div className="pt-4 border-t border-gray-800">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center space-x-2 text-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Chat on WhatsApp Now</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed / Card */}
            <div className="bg-gray-100 rounded-2xl overflow-hidden shadow-lg border border-gray-200 p-6 space-y-3">
              <h4 className="text-sm font-bold text-[#102A43] uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#F28C28]" /> Location Landmark
              </h4>
              <p className="text-xs text-gray-600 leading-relaxed">
                Located right opposite S.A.O Filling Station, Ashi, Ibadan, close to Agidigbo FM Radio Station. Easily accessible for inspection of ongoing tanker and storage tank fabrication projects.
              </p>
              <div className="w-full h-48 bg-blue-950 rounded-xl overflow-hidden relative flex items-center justify-center text-white">
                <iframe
                  title="Google Maps Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.25732104523!2d3.905!3d7.441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjYnMjcuNiJOIDPCsDU0JzE4LjAiRQ!5e0!3m2!1sen!2sng!4v1600000000000!5m2!1sen!2sng"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  className="opacity-80"
                ></iframe>
              </div>
            </div>
          </div>

          {/* Contact & Inquiry Form */}
          <div className="lg:col-span-2 bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-200">
            {submitted ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-black text-[#102A43] font-['Montserrat']">Inquiry Sent Successfully!</h3>
                <p className="text-gray-600 max-w-md mx-auto text-base leading-relaxed">
                  Thank you, <span className="font-bold text-gray-900">{fullName}</span>. Your message regarding <span className="font-bold text-gray-900">{serviceRequired}</span> has been routed to our corporate management team at <span className="font-bold text-gray-900">endurancesteel@gmail.com</span>. We will respond promptly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setPhone('');
                    setEmail('');
                    setProjectDescription('');
                  }}
                  className="bg-[#102A43] hover:bg-blue-900 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                    Direct Inquiry Form
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#102A43] font-['Montserrat']">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-600 text-sm">
                    Fill out the form below for project tenders, tank construction estimates, or general engineering consultancy.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 08033305547"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. client@domain.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                      Service Required *
                    </label>
                    <select
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none bg-white font-medium text-gray-800"
                    >
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      <option value="General Industrial Consultancy">General Industrial Consultancy</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                    Project Description & Specifications *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={projectDescription}
                    onChange={(e) => setProjectDescription(e.target.value)}
                    placeholder="Provide details about your project, required capacity, timeline, and site location in Nigeria..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#F28C28] to-amber-600 hover:from-amber-600 hover:to-[#F28C28] text-white font-bold py-4 rounded-xl shadow-xl shadow-orange-600/30 transition-all flex items-center justify-center space-x-2 text-base"
                >
                  <Send className="w-5 h-5" />
                  <span>Submit Inquiry to Endurance Steel</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
