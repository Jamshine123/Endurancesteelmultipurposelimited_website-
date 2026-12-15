import { useState, FormEvent } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Phone, Mail } from 'lucide-react';
import { servicesData } from '../data/servicesData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export function QuoteModal({ isOpen, onClose, preselectedService }: QuoteModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(preselectedService || servicesData[0].title);
  const [projectDescription, setProjectDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setProjectDescription('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-gray-100 relative">
        {/* Header */}
        <div className="bg-[#102A43] text-white px-6 py-5 flex items-center justify-between relative">
          <div>
            <h3 className="text-xl font-black font-['Montserrat'] tracking-wide">
              REQUEST A <span className="text-[#F28C28]">QUOTATION</span>
            </h3>
            <p className="text-xs text-gray-300 mt-0.5">
              Endurance Steel Multipurpose Limited (RC-644652)
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-black text-[#102A43] font-['Montserrat']">Quote Request Received!</h4>
            <p className="text-gray-600 text-sm leading-relaxed">
              Thank you, <span className="font-semibold text-gray-900">{fullName}</span>. Our engineering team has received your request regarding <span className="font-semibold text-gray-900">{service}</span> and will get back to you within 24 hours.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-xs text-gray-500 space-y-1">
              <p>For urgent inquiries, call us directly:</p>
              <p className="font-bold text-[#102A43] text-sm">0803 330 5547</p>
            </div>
            <button
              onClick={handleReset}
              className="w-full bg-[#102A43] hover:bg-blue-900 text-white font-bold py-3 rounded-xl shadow-md transition-all"
            >
              Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
            <p className="text-xs text-gray-600 bg-orange-50 border border-orange-200/60 p-3 rounded-xl flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#F28C28] shrink-0" />
              <span>Fill out the form below to receive professional engineering pricing and project estimates.</span>
            </p>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name or company name"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Phone Number *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 08033305547"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. client@business.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Service Required *
              </label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none bg-white font-medium text-gray-800"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="General Fabrication & Consultancy">General Fabrication & Consultancy</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
                Project Description & Specifications *
              </label>
              <textarea
                required
                rows={4}
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Describe your project requirements, dimensions, capacity (e.g. 45,000L tanker, steel warehouse span), and location..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#F28C28] focus:border-transparent text-sm outline-none resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#F28C28] to-amber-600 hover:from-amber-600 hover:to-[#F28C28] text-white font-bold py-3.5 rounded-xl shadow-lg shadow-orange-600/30 transition-all flex items-center justify-center space-x-2 text-base"
            >
              <Send className="w-5 h-5" />
              <span>Submit Quote Inquiry</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
