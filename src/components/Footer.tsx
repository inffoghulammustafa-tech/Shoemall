import React, { useState } from 'react';
import { Send, CheckCircle2, Phone, Mail, MapPin, Truck, ShieldCheck, Trophy, Sparkles, Wrench, Info } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  onNavigatePage: (page: PageType) => void;
  logoUrl?: string;
}

export const Footer: React.FC<FooterProps> = ({ onNavigatePage, logoUrl = '/assets/logo.png' }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const handleNav = (page: PageType) => {
    onNavigatePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative z-10 bg-gradient-to-b from-blue-950 to-[#0a1d56] border-t-4 border-amber-400 mt-20 pt-16 pb-12 shadow-2xl text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="inline-flex items-center bg-[#fed828] px-3 py-2 rounded-2xl border-2 border-amber-300 shadow">
              <img
                src={logoUrl || '/assets/logo.png'}
                alt="NEONKICKS Official Logo"
                className="h-10 sm:h-12 w-auto max-w-[200px] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <p className="text-white text-xs sm:text-sm font-bold leading-relaxed">
              Certified footwear flagship featuring 74+ inspected shoe models across Men&apos;s, Women&apos;s, Boys&apos;, and Pro Sports departments with open-parcel Cash on Delivery.
            </p>

            <div className="text-xs font-black text-white space-y-2 pt-1">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Lahore, Karachi &amp; Islamabad Flagship Stores</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500" />
                <span>WhatsApp Helpline: +92 300 1234567</span>
              </p>
            </div>
          </div>

          {/* Child Pages & Navigation Links */}
          <div>
            <h4 className="text-red-500 font-black mb-4 tracking-wider text-xs uppercase font-mono">
              Shoe Departments
            </h4>
            <ul className="space-y-2.5 text-xs font-black text-white">
              <li>
                <button
                  onClick={() => handleNav('women')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-red-500">→</span> Women&apos;s Footwear Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('men')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-red-500">→</span> Men&apos;s Sneakers &amp; Dress Shoes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('boys')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <span className="text-red-500">→</span> Boys&apos; &amp; Junior Sneakers
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('sports')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 text-white font-black cursor-pointer"
                >
                  <Trophy className="w-3.5 h-3.5 text-red-500" /> Sports Spikes &amp; Cleats
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('all')}
                  className="hover:text-white transition-colors text-left text-red-500 pt-1 cursor-pointer"
                >
                  ← All Footwear Directory Hub
                </button>
              </li>
            </ul>
          </div>

          {/* Company & Support Pages */}
          <div>
            <h4 className="text-red-500 font-black mb-4 tracking-wider text-xs uppercase font-mono">
              Company &amp; Services
            </h4>
            <ul className="space-y-2.5 text-xs font-black text-white">
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Wrench className="w-3.5 h-3.5 text-red-500" /> Shoe Sizing &amp; Care Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Info className="w-3.5 h-3.5 text-red-500" /> About Our Craft &amp; Mission
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-red-500" /> Contact &amp; Store Locator
                </button>
              </li>
              <li>
                <a
                  href="/admin"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      handleNav('admin');
                    }
                  }}
                  className="hover:text-red-500 transition-colors text-left flex items-center gap-1.5 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-red-500" /> Store Admin Console
                </a>
              </li>
              <li className="flex items-start gap-1.5 pt-2">
                <Truck className="w-3.5 h-3.5 text-red-500 mt-0.5 shrink-0" />
                <span>Express Courier across Pakistan (2-4 Days)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-white mt-0.5 shrink-0" />
                <span>7-Day Doorstep Size Exchange</span>
              </li>
            </ul>
          </div>

          {/* VIP Drop Alerts Form */}
          <div className="space-y-3">
            <h4 className="text-white font-black tracking-wider text-xs uppercase font-mono">
              VIP Drop Newsletter
            </h4>
            <p className="text-xs font-bold text-white">
              Subscribe for alerts on new shoe arrivals and exclusive flash discounts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-white text-xs text-black font-black px-3.5 py-2.5 rounded-xl border-2 border-amber-400 focus:outline-none focus:border-red-600 placeholder:text-black/60 shadow-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 bg-[#fed828] hover:bg-amber-300 text-black font-black text-xs uppercase rounded-xl transition-all shadow-md border-2 border-blue-950 flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Subscribe Now</span>
                <Send className="w-3.5 h-3.5 text-red-600" />
              </button>
            </form>

            {subscribed && (
              <div className="text-xs text-white flex items-center space-x-1.5 font-black pt-1">
                <CheckCircle2 className="w-4 h-4 text-red-500" />
                <span>Subscribed! Check email for discount code.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Verified Trust Badges */}
        <div className="pt-8 border-t-2 border-amber-400/50 flex flex-col sm:flex-row items-center justify-between text-xs text-white gap-4 font-black">
          <div className="space-y-1 text-center sm:text-left">
            <p>© 2026 NEONKICKS Official Store. All Rights Reserved.</p>
            <p className="text-[11px] text-white font-bold">
              256-Bit SSL Encrypted Checkout · ISO 9001 Quality Audited · 7-Day Doorstep Exchange
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-black">
            <span className="px-2.5 py-1 rounded-lg bg-[#fed828] text-black border border-amber-300">Visa</span>
            <span className="px-2.5 py-1 rounded-lg bg-[#fed828] text-black border border-amber-300">MasterCard</span>
            <span className="px-2.5 py-1 rounded-lg bg-[#fed828] text-black border border-amber-300">PayPal</span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-700 border border-amber-400 text-white font-black">EasyPaisa</span>
            <span className="px-2.5 py-1 rounded-lg bg-red-600 border border-white text-white font-black">JazzCash</span>
            <span className="px-2.5 py-1 rounded-lg bg-white text-black font-black">Open-Parcel COD</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
