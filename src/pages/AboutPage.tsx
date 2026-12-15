import { ShieldCheck, Target, Eye, Award, CheckCircle2, MapPin, Phone, Mail } from 'lucide-react';

export function AboutPage() {
  const coreValues = [
    { title: 'Integrity', desc: 'Uncompromising honesty, transparent pricing, and ethical business conduct in all our client and partner relationships.' },
    { title: 'Excellence', desc: 'Striving for superior craftsmanship, precise measurements, and flawless welding execution on every engineering assignment.' },
    { title: 'Reliability', desc: 'Delivering durable structures and meeting project timelines consistently without compromising structural integrity.' },
    { title: 'Innovation', desc: 'Embracing advanced fabrication techniques, modern equipment, and creative engineering problem-solving.' },
    { title: 'Safety', desc: 'Rigorous adherence to occupational health and safety standards to protect workers, clients, and operational sites.' },
    { title: 'Customer Satisfaction', desc: 'Putting client requirements first, providing responsive communication, and exceeding expectations.' },
    { title: 'Professionalism', desc: 'Demonstrating deep technical expertise, industry discipline, and courteous corporate conduct at all times.' },
  ];

  return (
    <div className="bg-white text-gray-900 py-16">
      {/* Page Header */}
      <section className="bg-[#0b1d30] text-white py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F28C28_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-[#F28C28]/20 border border-[#F28C28]/40 px-4 py-1.5 rounded-full text-xs font-bold text-[#F28C28] tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4" />
            <span>RC-644652 • Corporate Profile</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black font-['Montserrat'] uppercase tracking-tight">
            ABOUT ENDURANCE STEEL MULTIPURPOSE LIMITED
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Building lasting strength, dependable petroleum storage infrastructure, and superior steel fabrication solutions across Nigeria.
          </p>
        </div>
      </section>

      {/* Main Story & Profile */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-[#102A43] font-['Montserrat']">
              Engineered for Strength. Built for Endurance.
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Endurance Steel Multipurpose Limited is a premier Nigerian engineering and fabrication company committed to delivering dependable industrial solutions through quality craftsmanship, technical knowledge, and innovation.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our operations focus on the design, fabrication, and construction of petroleum storage tanks, fuel tankers, structural steel components, industrial facilities, and customized vehicle bodies.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We understand that strength, precision, and reliability are essential in industrial operations. That is why we approach every project with meticulous attention to detail, a commitment to quality, and a determination to deliver solutions that meet our clients&apos; exact requirements.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From petroleum storage infrastructure to structural steel fabrication, our goal is to provide practical, durable, and cost-effective engineering solutions that support businesses and industrial development across Nigeria. At Endurance Steel Multipurpose Limited, we believe in building more than steel structures. We build lasting relationships, dependable solutions, and a reputation founded on endurance.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-gray-100 bg-slate-200">
              <img
                src="/public/assets/aistudio/IMG-20261215-WA0014_78b33542.jpg"
                alt="Crane and Structural Steel Trusses"
                loading="lazy"
                decoding="async"
                className="w-full h-[320px] object-cover"
              />
            </div>
            <div className="bg-[#0b1d30] text-white p-6 rounded-2xl shadow-xl space-y-4">
              <h3 className="text-lg font-bold font-['Montserrat'] text-[#F28C28] flex items-center gap-2">
                <MapPin className="w-5 h-5" /> Official Corporate Headquarters
              </h3>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                Km 143, Lagos Way, Ojoo Road, Opposite S.A.O Filling Station, Ashi, Ibadan, close to Agidigbo FM Radio Station, Ibadan, Oyo State, Nigeria.
              </p>
              <div className="pt-2 border-t border-gray-800 flex flex-wrap gap-4 text-xs font-semibold">
                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-[#F28C28]" /> 0803 330 5547</span>
                <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5 text-[#F28C28]" /> endurancesteel@gmail.com</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-gray-50 py-20 mb-20 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-[#F28C28] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-[#102A43] font-['Montserrat']">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide reliable, high-quality steel fabrication, petroleum storage, and engineering solutions through innovation, professional workmanship, and customer-focused service.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-[#102A43] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-[#102A43] font-['Montserrat']">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become a recognized and trusted engineering and fabrication company in Nigeria and beyond, known for excellence, reliability, and lasting industrial solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-[#F28C28] font-bold text-xs uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
            Guiding Principles
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#102A43] font-['Montserrat']">
            OUR CORE VALUES
          </h2>
          <p className="text-gray-600 text-sm">
            The fundamental beliefs and standards that guide every project we undertake.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreValues.map((value, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-2xl border border-gray-200 shadow-md hover:shadow-xl transition-all space-y-3 group"
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-[#102A43] text-white flex items-center justify-center font-bold font-['Montserrat'] group-hover:bg-[#F28C28] transition-colors">
                  0{idx + 1}
                </div>
                <h3 className="text-lg font-bold text-[#102A43] font-['Montserrat']">
                  {value.title}
                </h3>
              </div>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
