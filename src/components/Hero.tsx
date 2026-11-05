import React from 'react';
import { ArrowDown, Zap, Trophy, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { PageType } from '../types';

interface HeroProps {
  onNavigatePage: (page: PageType) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigatePage }) => {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Nike Shoe Background Watermark & Video blend */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <video
          className="w-full h-full object-cover scale-105 opacity-15 mix-blend-multiply"
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1600&q=80"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-shoes-of-a-runner-in-a-race-43285-large.mp4" type="video/mp4" />
        </video>

        {/* Large Faded Nike Swoosh Silhouette in background */}
        <svg
          className="absolute -right-20 top-1/4 w-[750px] max-w-none opacity-20 text-black fill-current pointer-events-none transform -rotate-12"
          viewBox="0 0 100 35"
        >
          <path d="M5 28 C25 35, 60 25, 95 2 C75 18, 45 28, 5 28 Z" />
        </svg>

        {/* Radial Yellow Blend */}
        <div className="absolute inset-0 bg-[#fed828]/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtitle tag */}
        <div className="inline-flex items-center space-x-2 px-5 py-2 rounded-full bg-black/10 backdrop-blur-md text-black text-xs font-black mb-6 shadow-sm">
          <Zap className="w-4 h-4 text-red-600" />
          <span className="tracking-wide">PREMIUM FOOTWEAR FOR MEN, WOMEN, BOYS & SPORTS</span>
        </div>

        {/* Primary Headline in Bold Black & Red */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-black mb-6 leading-tight font-display">
          REALISTIC COMFORT & <br />
          <span className="text-red-600 underline decoration-emerald-600 decoration-8">
            CHAMPIONSHIP PERFORMANCE
          </span>
        </h1>

        {/* Supporting description */}
        <p className="max-w-2xl mx-auto text-black text-base sm:text-lg md:text-xl mb-10 leading-relaxed font-bold">
          Explore authentic high-definition footwear: Men's sneakers & boots (Image 1), Women's luxury stilettos (Image 2), Boys' glowing trainers (Image 3), and Sports cricket & football cleats (Image 4).
        </p>

        {/* 4 Child Page Action Buttons (Clean rounded pill style as requested) */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-10">
          <button
            onClick={() => onNavigatePage('women')}
            className="px-6 py-3.5 rounded-xl font-black bg-emerald-600 text-white shadow-xl hover:bg-emerald-700 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm"
          >
            <span>Women's Page (Img 2)</span>
          </button>
          
          <button
            onClick={() => onNavigatePage('men')}
            className="px-6 py-3.5 rounded-xl font-black bg-red-600 text-white shadow-xl hover:bg-red-700 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm"
          >
            <span>Men's Page (Img 1)</span>
          </button>
          
          <button
            onClick={() => onNavigatePage('boys')}
            className="px-6 py-3.5 rounded-xl font-black bg-emerald-600 text-white shadow-xl hover:bg-emerald-700 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm"
          >
            <span>Boys' Page (Img 3)</span>
          </button>
          
          <button
            onClick={() => onNavigatePage('sports')}
            className="px-6 py-3.5 rounded-xl font-black bg-red-600 text-white shadow-xl hover:bg-red-700 transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm"
          >
            <Trophy className="w-4 h-4 text-yellow-300" />
            <span>Sports Page (Cleats & Gear)</span>
          </button>
        </div>

        {/* Feature Badges Strip (Clean frameless pill layout without harsh boxes) */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-black text-black">
          <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-md">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>100% Authentic Footwear</span>
          </span>
          <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-md">
            <Truck className="w-4 h-4 text-red-600" />
            <span>Free Express Shipping across Pakistan</span>
          </span>
          <span className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm shadow-md">
            <Sparkles className="w-4 h-4 text-yellow-600" />
            <span>Cash on Delivery (COD)</span>
          </span>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#catalog"
            className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-black bg-white/80 backdrop-blur-sm px-5 py-2 rounded-full hover:bg-black hover:text-white transition-all shadow-md"
          >
            <span>Scroll to Realistic Footwear</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-red-600" />
          </a>
        </div>
      </div>
    </section>
  );
};
