import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, Phone, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES, HERO_METRICS, COMPANY_INFO } from '../data/roofingData';

interface HeroSliderProps {
  onPrimaryAction: (targetSelector: string) => void;
}

const SLIDE_DURATION_MS = 6500;

export function HeroSlider({ onPrimaryAction }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext, activeIndex]);

  const handleImageError = (id: string) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      id="top"
      aria-label="Featured Roofing Services Slider"
      className="relative bg-[#0B0D11] text-white overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Hero Slider Canvas */}
      <div className="relative min-h-[640px] sm:min-h-[680px] lg:min-h-[760px] flex items-center pt-[72px]">
        {/* Background Slides */}
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 z-0"
          >
            {!imgErrors[activeSlide.id] ? (
              <img
                src={activeSlide.image}
                alt={activeSlide.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => handleImageError(activeSlide.id)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#141923] via-[#0B0D11] to-[#1E2430]" />
            )}

            {/* Measured Multi-Directional Contrast Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0B0D11]/92 via-[#0B0D11]/72 to-[#0B0D11]/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B0D11] via-transparent to-[#0B0D11]/45"
            />
          </motion.div>
        </AnimatePresence>

        {/* Foreground Content */}
        <div className="relative z-10 max-w-[1200px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-xs sm:text-sm font-medium tracking-wide text-[#E0AB2B] mb-4">
                    {activeSlide.kicker}
                  </p>

                  <h1
                    className="font-display font-bold text-white tracking-tight leading-[1.08] mb-5 max-w-3xl"
                    style={{
                      fontSize: 'clamp(2.25rem, 4.3vw, 3.85rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {activeSlide.headline}
                  </h1>

                  <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl mb-8">
                    {activeSlide.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => onPrimaryAction(activeSlide.ctaTarget)}
                      className="group inline-flex items-center gap-2.5 min-h-[46px] px-6 py-3 rounded-md bg-[#E0AB2B] hover:bg-[#C89216] text-[#0B0D11] text-sm sm:text-base font-semibold transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>{activeSlide.ctaLabel}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-2.5 min-h-[46px] px-5 py-3 rounded-md border border-white/25 bg-white/5 hover:bg-white/15 hover:border-white/40 text-white text-sm sm:text-base font-medium transition-all duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0AB2B]"
                    >
                      <Phone className="w-4 h-4 text-[#E0AB2B]" aria-hidden="true" />
                      <span>Call {COMPANY_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Controls & Slide Selector */}
            <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end gap-5">
              <div className="inline-flex items-center gap-2 text-xs text-neutral-300">
                <ShieldCheck className="w-4 h-4 text-[#E0AB2B]" aria-hidden="true" />
                <span>{COMPANY_INFO.tagline}</span>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-neutral-400 tabular-nums mr-1">
                  {activeSlide.indexLabel} / 0{slideCount}
                </span>
                <button
                  type="button"
                  onClick={goToPrev}
                  aria-label="Previous slide"
                  className="w-11 h-11 rounded-md border border-white/20 bg-black/30 hover:bg-white/15 hover:border-[#E0AB2B]/70 flex items-center justify-center text-white transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0AB2B]"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="w-11 h-11 rounded-md border border-white/20 bg-black/30 hover:bg-white/15 hover:border-[#E0AB2B]/70 flex items-center justify-center text-white transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0AB2B]"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Slide Progress Tabs */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/15">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group text-left py-2.5 px-3 rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0AB2B] ${
                    isActive ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-semibold tabular-nums transition-colors ${
                        isActive ? 'text-[#E0AB2B]' : 'text-neutral-400 group-hover:text-neutral-200'
                      }`}
                    >
                      {slide.indexLabel}
                    </span>
                    <span className="text-xs text-neutral-300 truncate font-medium">
                      {slide.id === 'trusted-london' && 'London Specialists'}
                      {slide.id === 'emergency-24-7' && '24/7 Emergency'}
                      {slide.id === 'new-installations' && 'New Roofs & Slate'}
                      {slide.id === 'flat-and-guttering' && 'Flat Roofs & Lead'}
                    </span>
                  </div>
                  <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
                    {isActive ? (
                      <motion.div
                        key={`${slide.id}-${isPaused ? 'paused' : 'running'}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPaused ? 0.5 : 1 }}
                        transition={{
                          duration: isPaused ? 0.2 : SLIDE_DURATION_MS / 1000,
                          ease: 'linear',
                        }}
                        style={{ originX: 0 }}
                        className="h-full bg-[#E0AB2B]"
                      />
                    ) : (
                      <div className="h-full w-0 bg-[#E0AB2B]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Claim-to-Proof Metrics Strip */}
      <div className="border-t border-white/10 bg-[#11151C]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="py-6 px-4 sm:px-6 transition-colors duration-150 hover:bg-white/[0.03]"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-[#E0AB2B] tabular-nums tracking-tight">
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-semibold text-white">{metric.label}</div>
                <div className="mt-0.5 text-xs text-neutral-400">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
