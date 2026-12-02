import React, { useState, useEffect } from 'react';
import { Clock, Truck, Sparkles } from 'lucide-react';
import { Currency } from '../types';

interface PromoBannerProps {
  currency: Currency;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ currency }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6">
      {/* Golden & Blue Banner */}
      <div className="bg-gradient-to-r from-amber-100 via-white to-blue-50 border-2 border-blue-800 rounded-3xl p-6 sm:p-7 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        
        <div className="space-y-2 text-center md:text-left">
          <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
            <span className="text-xs font-black uppercase tracking-wider text-white bg-blue-700 border border-amber-400 px-3.5 py-1 rounded-full flex items-center gap-1.5 shadow">
              <Truck className="w-3.5 h-3.5 text-white" />
              <span>Free Express Delivery Across Pakistan (COD Available)</span>
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-black font-display">
            Verified Footwear Deals · <span className="text-red-600">Dual Currency</span>
          </h3>

          <p className="text-black text-xs sm:text-sm font-bold">
            Active currency:{' '}
            <span className="text-red-600 font-black">
              {currency === 'PKR' ? 'PKR (Pakistani Rupees · 1 USD = 280 PKR)' : 'USD (US Dollars)'}
            </span>
            {' '}· Open-Parcel COD &amp; 7-Day Doorstep Exchange Guarantee
          </p>
        </div>

        {/* Countdown Timer in Golden & Blue */}
        <div className="shrink-0 bg-[#fed828] border-2 border-blue-900 p-3.5 rounded-2xl text-center shadow-md">
          <span className="text-[11px] font-black uppercase text-black block mb-2 flex items-center justify-center gap-1">
            <Clock className="w-3.5 h-3.5 text-red-600" /> Flash Deals Close In:
          </span>
          <div className="flex items-center space-x-2 font-mono text-xl sm:text-2xl font-black text-red-600">
            <div className="bg-white border border-blue-900 px-2.5 py-1 rounded-xl shadow-md">
              {pad(timeLeft.hours)}
              <span className="text-[9px] block text-black font-sans uppercase">Hrs</span>
            </div>
            <span className="text-black">:</span>
            <div className="bg-white border border-blue-900 px-2.5 py-1 rounded-xl shadow-md">
              {pad(timeLeft.minutes)}
              <span className="text-[9px] block text-black font-sans uppercase">Min</span>
            </div>
            <span className="text-black">:</span>
            <div className="bg-white border border-blue-900 px-2.5 py-1 rounded-xl shadow-md">
              {pad(timeLeft.seconds)}
              <span className="text-[9px] block text-black font-sans uppercase">Sec</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
