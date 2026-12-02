import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';

interface FloatingActionButtonsProps {
  whatsAppNumber?: string;
  whatsAppMessage?: string;
}

export const FloatingActionButtons: React.FC<FloatingActionButtonsProps> = ({
  whatsAppNumber = '923001234567',
  whatsAppMessage = 'Hello NeonKicks! I am interested in your shoes and would like more details.',
}) => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const encodedMsg = encodeURIComponent(whatsAppMessage);
  const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
      {/* WhatsApp Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-700 text-white shadow-2xl hover:bg-blue-800 transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-amber-400"
      >
        <MessageCircle className="w-8 h-8 fill-current text-amber-300" />
        
        {/* Pulsing indicator ring */}
        <span className="absolute -inset-1 rounded-full bg-amber-400/40 animate-ping pointer-events-none -z-10" />

        {/* Tooltip on hover */}
        <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-blue-900 border border-amber-400 text-white text-xs font-black whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          Chat on WhatsApp 💬
        </span>
      </a>

      {/* Scroll to Top Arrow Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#fed828] text-black shadow-2xl hover:bg-amber-300 transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-blue-800 animate-in fade-in zoom-in-75 duration-200 cursor-pointer"
        >
          <ArrowUp className="w-6 h-6 stroke-[3]" />

          {/* Tooltip on hover */}
          <span className="absolute right-16 px-3 py-1.5 rounded-xl bg-blue-900 border border-amber-400 text-white text-xs font-black whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            Scroll to Top ↑
          </span>
        </button>
      )}
    </div>
  );
};
