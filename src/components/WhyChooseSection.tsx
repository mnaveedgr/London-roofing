import { motion } from 'motion/react';
import { ArrowUpRight, Phone } from 'lucide-react';
import { WHY_CHOOSE_REASONS, COMPANY_INFO } from '../data/roofingData';

interface WhyChooseSectionProps {
  onQuoteClick: () => void;
}

export function WhyChooseSection({ onQuoteClick }: WhyChooseSectionProps) {
  return (
    <>
      <section id="why-us" className="py-20 sm:py-24 bg-white border-b border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#A6760A] mb-2.5">Why Choose Us</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Six Reasons London Property Owners Choose Us
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
              Every project is backed by qualified tradespeople, transparent written quotes, and
              dependable aftercare.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200 border border-neutral-200 rounded-lg overflow-hidden">
            {WHY_CHOOSE_REASONS.map((reason, idx) => (
              <motion.div
                key={reason.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white p-7 sm:p-8 transition-colors duration-200 hover:bg-[#F8F8F6]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-sm font-bold text-[#A6760A] tabular-nums">
                    {reason.number}.
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-neutral-300 group-hover:w-12 group-hover:bg-[#C89216] transition-all duration-200"
                  />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111827] mb-2.5 group-hover:text-[#A6760A] transition-colors">
                  {reason.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Architectural Trust Callout */}
      <section className="bg-[#0B0D11] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E0AB2B] mb-2">
              Trusted Roofing Experts Across London
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-snug"
              style={{ textWrap: 'balance' }}
            >
              Need an urgent roof inspection or honest second opinion?
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 mt-2 leading-relaxed">
              We deliver reliable roofing repairs, full installations, and photographic roof
              surveys with zero obligation.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onQuoteClick}
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-[#E0AB2B] hover:bg-[#C89216] text-[#0B0D11] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>Get Free Quote</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 rounded-md border border-white/25 hover:bg-white/10 text-white text-sm font-medium transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E0AB2B]" aria-hidden="true" />
              <span>{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <a
              href="https://www.google.com/search?q=London+Elite+Roofing+Ltd+London"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-4 py-3 rounded-md text-sm font-medium text-neutral-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <span>Rate Us on Google</span>
              <ArrowUpRight className="w-4 h-4 text-[#E0AB2B]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
