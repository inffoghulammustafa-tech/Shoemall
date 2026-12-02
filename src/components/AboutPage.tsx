import React from 'react';
import { 
  Award, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Flame 
} from 'lucide-react';
import { PageType } from '../types';

interface AboutPageProps {
  onNavigatePage: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigatePage }) => {
  return (
    <div className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Hero Brand Title */}
      <div className="text-center max-w-4xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-800 border-2 border-amber-400 text-white font-black text-xs uppercase tracking-wider mb-4 shadow-md">
          <Flame className="w-4 h-4 text-amber-300" />
          <span>PASSION FOR GROUNDBREAKING FOOTWEAR</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-black tracking-tight leading-tight">
          CRAFTING THE FUTURE OF <br />
          <span className="text-red-600 underline decoration-blue-700 decoration-4">EVERY SINGLE STRIDE</span>
        </h1>

        <p className="mt-6 text-base sm:text-xl font-bold text-black/85 max-w-3xl mx-auto leading-relaxed">
          We bring together aerospace-grade cushioning, ergonomic arch support, and trendsetting street aesthetics to create high-performance footwear for Men, Women, Boys, and Competitive Athletes.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onNavigatePage('all')}
            className="px-8 py-3.5 rounded-full bg-blue-700 hover:bg-blue-800 border-2 border-amber-400 text-white font-black text-sm shadow-xl transition-transform transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
          >
            <span>Explore All 74 Models</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => onNavigatePage('services')}
            className="px-8 py-3.5 rounded-full bg-[#fed828] hover:bg-amber-300 border-2 border-blue-900 text-black font-black text-sm shadow-xl transition-transform transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
          >
            <Award className="w-4 h-4 text-red-600" />
            <span>View Shoe Services</span>
          </button>
        </div>
      </div>

      {/* 4 Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl text-center transform hover:-translate-y-1 transition-transform">
          <span className="text-3xl sm:text-4xl font-black text-red-600 block mb-1">
            45,000+
          </span>
          <span className="text-xs sm:text-sm font-black text-black uppercase">
            Pairs Delivered
          </span>
          <p className="text-xs font-bold text-black/70 mt-1">Across Pakistan & Overseas</p>
        </div>

        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl text-center transform hover:-translate-y-1 transition-transform">
          <span className="text-3xl sm:text-4xl font-black text-black block mb-1">
            74+
          </span>
          <span className="text-xs sm:text-sm font-black text-black uppercase">
            Curated Styles
          </span>
          <p className="text-xs font-bold text-black/70 mt-1">Men, Women, Boys & Sports</p>
        </div>

        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl text-center transform hover:-translate-y-1 transition-transform">
          <span className="text-3xl sm:text-4xl font-black text-red-600 block mb-1">
            99.4%
          </span>
          <span className="text-xs sm:text-sm font-black text-black uppercase">
            Satisfaction Rate
          </span>
          <p className="text-xs font-bold text-black/70 mt-1">Verified Customer Reviews</p>
        </div>

        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-xl text-center transform hover:-translate-y-1 transition-transform">
          <span className="text-3xl sm:text-4xl font-black text-black block mb-1">
            7 Days
          </span>
          <span className="text-xs sm:text-sm font-black text-black uppercase">
            Easy Exchange
          </span>
          <p className="text-xs font-bold text-black/70 mt-1">Zero Questions Asked</p>
        </div>
      </div>

      {/* Main Story & Philosophy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        
        {/* Story Box */}
        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between hover:-translate-y-1">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-2xl bg-blue-700 border border-amber-400 text-white flex items-center justify-center font-black shadow-md">
                <Target className="w-5 h-5" />
              </span>
              <span className="text-xs font-black uppercase text-red-600 tracking-wider">
                OUR MISSION & ORIGIN
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-black mb-4 leading-tight">
              Built on Precision, Built for <span className="text-red-600">Pure Comfort</span>
            </h2>

            <p className="text-sm sm:text-base font-bold text-black/85 mb-4 leading-relaxed">
              We started with a straightforward realization: footwear enthusiasts shouldn't have to choose between eye-catching, runway-ready visuals and all-day orthopedic comfort. 
            </p>

            <p className="text-sm sm:text-base font-bold text-black/85 leading-relaxed">
              Every sneaker, high heel, junior LED trainer, and athletic spike in our catalog is engineered to withstand intense daily wear while providing shock absorption that protects your knees, ankles, and spine.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-blue-900/15 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-amber-300/40 border border-blue-800/30 flex items-center justify-center text-xl shadow">
              👟
            </div>
            <div>
              <h4 className="text-sm font-black text-black">Precision Shoe Lab</h4>
              <p className="text-xs font-bold text-red-600">Lahore & Karachi Master Workshops</p>
            </div>
          </div>
        </div>

        {/* Quality Standards Box */}
        <div className="box-hover-dual-lines bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-10 shadow-2xl flex flex-col justify-between hover:-translate-y-1">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 rounded-2xl bg-[#fed828] border border-blue-900 text-black flex items-center justify-center font-black shadow-md">
                <ShieldCheck className="w-5 h-5 text-red-600" />
              </span>
              <span className="text-xs font-black uppercase text-black tracking-wider">
                UNCOMPROMISED QUALITY
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-black mb-4 leading-tight">
              The 4 Core Standards Behind <span className="text-red-600">Every Pair</span>
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-black">Polymer Rebound Soles</h4>
                  <p className="text-xs font-bold text-black/80">Provides up to 68% energy return with each stride, minimizing foot exhaustion.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-black">Breathable Aero-Knit Mesh</h4>
                  <p className="text-xs font-bold text-black/80">Thermal dissipation zones keep feet cool in high-heat outdoor conditions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-black">Reinforced Arch Support</h4>
                  <p className="text-xs font-bold text-black/80">Prevents pronation and foot arch collapse during extended wear.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-black text-black">High-Traction Vulcanized Rubber</h4>
                  <p className="text-xs font-bold text-black/80">Slip-resistant grip on wet pavements, sports turf, and polished floors.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-blue-900/15 flex items-center justify-between">
            <span className="text-xs font-black text-black uppercase">Official Standard: ISO 9001 Certified</span>
            <span className="text-xs font-black text-red-600">100% Inspected</span>
          </div>
        </div>

      </div>

      {/* Call to action bar */}
      <div className="box-hover-dual-lines box-hover-dual-lines-red bg-gradient-to-br from-[#0a1d56] via-blue-800 to-blue-900 border-2 border-amber-400 rounded-3xl p-8 sm:p-10 text-center text-white shadow-2xl hover:-translate-y-1">
        <h3 className="text-2xl sm:text-3xl font-black text-white">
          READY TO EXPERIENCE REALISTIC HIGH-PERFORMANCE FOOTWEAR?
        </h3>
        <p className="text-sm sm:text-base font-bold mt-2 text-white/90 max-w-xl mx-auto">
          Order today with Cash on Delivery in Pakistan or express global shipping.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => onNavigatePage('all')}
            className="px-8 py-3.5 rounded-full bg-[#fed828] hover:bg-amber-300 border-2 border-white text-black font-black text-sm shadow-xl transition-all cursor-pointer"
          >
            Shop Now
          </button>
          <button
            onClick={() => onNavigatePage('contact')}
            className="px-8 py-3.5 rounded-full bg-white hover:bg-amber-100 border-2 border-amber-400 text-black font-black text-sm shadow-xl transition-all cursor-pointer"
          >
            Contact Customer Support
          </button>
        </div>
      </div>

    </div>
  );
};
