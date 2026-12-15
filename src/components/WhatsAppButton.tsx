import { MessageCircle } from 'lucide-react';

export function WhatsAppButton() {
  const whatsappUrl = 'https://wa.me/2348033305547?text=' + encodeURIComponent('Hello Endurance Steel Multipurpose Limited, I am interested in your steel fabrication and engineering services. I would like to make an inquiry.');

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">
      {/* Tooltip */}
      <div className="absolute right-16 bg-white text-gray-900 px-3 py-1.5 rounded-lg shadow-xl text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-150 transition-opacity pointer-events-none border border-gray-100 flex items-center space-x-1">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
        <span>Chat with us on WhatsApp</span>
      </div>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 relative"
      >
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
          1
        </span>
        <MessageCircle className="w-7 h-7 fill-white" />
      </a>
    </div>
  );
}
