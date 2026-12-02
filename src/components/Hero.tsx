import React, { useState, useEffect } from 'react';
import {
  ArrowDown,
  Zap,
  Trophy,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PageType, HeroSlide } from '../types';

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    url: 'https://i.pinimg.com/736x/4a/af/83/4aaf834462b05bbb04a350b8aca50559.jpg',
    alt: 'Championship Footwear Showcase Slide 1',
  },
  {
    id: 'slide-2',
    url: 'https://i.pinimg.com/736x/1b/d6/b2/1bd6b26f05c54ce58c4a02d2e55b9ba9.jpg',
    alt: 'Championship Footwear Showcase Slide 2',
  },
  {
    id: 'slide-3',
    url: 'https://i.pinimg.com/736x/75/73/e9/7573e95ab379c5fe47ae7b8c913a56d0.jpg',
    alt: 'Championship Footwear Showcase Slide 3',
  },
  {
    id: 'slide-4',
    url: 'https://i.pinimg.com/736x/97/1c/7c/971c7c76b4ea0218ede01c7d3c2399bd.jpg',
    alt: 'Championship Footwear Showcase Slide 4',
  },
];

interface HeroProps {
  onNavigatePage: (page: PageType) => void;
  slides?: HeroSlide[];
}

export const Hero: React.FC<HeroProps> = ({
  onNavigatePage,
  slides = DEFAULT_HERO_SLIDES,
}) => {
  const activeSlides = slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (activeSlide >= activeSlides.length) {
      setActiveSlide(0);
    }
  }, [activeSlides.length, activeSlide]);

  useEffect(() => {
    if (isPaused || activeSlides.length <= 1) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % activeSlides.length);
    }, 4000);
    return () => window.clearInterval(interval);
  }, [isPaused, activeSlides.length]);

  const handlePrevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? activeSlides.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % activeSlides.length);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center overflow-hidden pt-28 pb-16 bg-gradient-to-br from-[#0a1d56] via-[#133899] to-[#1e40af]"
    >
      {/* Subtle Ambient Golden & Blue Lighting Behind Hero Split */}
      <div
        className="absolute -top-24 left-1/4 w-[520px] h-[520px] rounded-full bg-amber-400/20 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-1/4 w-[520px] h-[520px] rounded-full bg-sky-400/20 blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Split Showcase Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Column: Primary Headline & Department Navigation */}
          <div className="lg:col-span-6 xl:col-span-7 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-950/75 backdrop-blur-md text-white text-xs font-black mb-5 shadow-sm border border-amber-400/60">
              <Zap className="w-4 h-4 text-red-500" />
              <span className="tracking-wide">
                PREMIUM FOOTWEAR FOR MEN, WOMEN, BOYS &amp; SPORTS
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-white mb-5 leading-[1.08] font-display">
              REALISTIC COMFORT &amp; <br />
              <span className="text-red-500 underline decoration-amber-400 decoration-6 underline-offset-8">
                CHAMPIONSHIP PERFORMANCE
              </span>
            </h1>

            <p className="max-w-xl mx-auto lg:mx-0 text-white text-sm sm:text-base xl:text-lg mb-8 leading-relaxed font-bold">
              Engineered for lasting durability and verified comfort: Men&apos;s sneakers &amp; formal dress shoes, Women&apos;s luxury stilettos, Boys&apos; LED trainers, and pro Sports spikes &amp; cleats.
            </p>

            {/* 4 Child Page Action Buttons in Golden & Blue */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <button
                onClick={() => onNavigatePage('women')}
                className="px-5 py-3 rounded-xl font-black bg-[#fed828] hover:bg-amber-300 text-black border-2 border-blue-950 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
              >
                <span>Women&apos;s Collection</span>
              </button>

              <button
                onClick={() => onNavigatePage('men')}
                className="px-5 py-3 rounded-xl font-black bg-blue-600 hover:bg-blue-500 text-white border-2 border-amber-400 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
              >
                <span>Men&apos;s Collection</span>
              </button>

              <button
                onClick={() => onNavigatePage('boys')}
                className="px-5 py-3 rounded-xl font-black bg-[#fed828] hover:bg-amber-300 text-black border-2 border-blue-950 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
              >
                <span>Boys&apos; Sneakers</span>
              </button>

              <button
                onClick={() => onNavigatePage('sports')}
                className="px-5 py-3 rounded-xl font-black bg-blue-600 hover:bg-blue-500 text-white border-2 border-amber-400 shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center justify-center space-x-2 text-xs sm:text-sm cursor-pointer"
              >
                <Trophy className="w-4 h-4 text-red-500" />
                <span>Sports Cleats &amp; Gear</span>
              </button>
            </div>

            {/* Feature Badges Strip */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 text-xs font-black text-white">
              <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-950/75 backdrop-blur-sm border border-amber-400/50">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>18-Point QC &amp; 90-Day Warranty</span>
              </span>
              <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-950/75 backdrop-blur-sm border border-amber-400/50">
                <Truck className="w-4 h-4 text-red-500" />
                <span>Free Express Shipping (2–4 Days)</span>
              </span>
              <span className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-950/75 backdrop-blur-sm border border-amber-400/50">
                <Sparkles className="w-4 h-4 text-white" />
                <span>Open-Parcel COD · 4.9★</span>
              </span>
            </div>

            {/* Scroll indicator */}
            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href="#catalog"
                className="inline-flex items-center space-x-2 text-xs font-black uppercase tracking-wider text-black bg-[#fed828] px-5 py-2.5 rounded-full hover:bg-white transition-all shadow-md border-2 border-blue-950"
              >
                <span>Explore Full Catalog</span>
                <ArrowDown className="w-4 h-4 animate-bounce text-red-600" />
              </a>
            </div>
          </div>

          {/* Right Column: Frameless Big Image Slider (Only Images, No Outer Box) */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              aria-roledescription="carousel"
              aria-label="Championship Footwear Showcase Slider"
              className="relative w-full max-w-[520px] mx-auto group"
            >
              {/* Pure Image Viewport — Zero Outer Box, Big Size, Crisp Native Sharpness */}
              <div className="relative w-full h-[460px] sm:h-[560px] lg:h-[620px] overflow-hidden">
                <div
                  className="flex w-full h-full transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                >
                  {activeSlides.map((slide) => (
                    <div
                      key={slide.id}
                      className="relative w-full h-full shrink-0 flex items-center justify-center"
                    >
                      {!failedSlides[slide.id] ? (
                        <img
                          src={slide.url}
                          alt={slide.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedSlides((prev) => ({
                              ...prev,
                              [slide.id]: true,
                            }))
                          }
                          className="w-full h-full object-contain rounded-3xl drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)] select-none"
                          style={{
                            imageRendering: 'auto',
                            filter: 'contrast(1.04) saturate(1.05)',
                          }}
                        />
                      ) : (
                        <div className="w-full h-full rounded-3xl bg-blue-950/60 flex flex-col items-center justify-center text-white p-6 text-center">
                          <Trophy className="w-10 h-10 text-red-500 mb-2" />
                          <span className="text-xs font-black">
                            {slide.alt}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Minimal Floating Prev / Next Controls */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Previous shoe slide"
                  className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-blue-950/75 hover:bg-red-600 text-white border border-amber-400/60 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg opacity-85 group-hover:opacity-100"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Next shoe slide"
                  className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-blue-950/75 hover:bg-red-600 text-white border border-amber-400/60 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg opacity-85 group-hover:opacity-100"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Clean Floating Dots below image (No Box) */}
              <div className="mt-4 flex items-center justify-center gap-2">
                {activeSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View slide ${idx + 1}`}
                    aria-current={activeSlide === idx ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeSlide === idx
                        ? 'w-7 bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.85)]'
                        : 'w-2 bg-white/40 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
