import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingData';

interface AboutSectionProps {
  onQuoteClick: () => void;
}

const TRUST_PILLARS = [
  {
    number: '01',
    title: 'Accredited Company',
    description: 'Fully insured residential and commercial roofing specialists operating to UK building standards.',
  },
  {
    number: '02',
    title: '100% Guarantee',
    description: 'Every repair and installation is backed by transparent pricing and a written workmanship guarantee.',
  },
  {
    number: '03',
    title: 'Quality Material',
    description: 'Natural slate, clay tiles, milled lead, and breathable membranes sourced from trusted suppliers.',
  },
];

export function AboutSection({ onQuoteClick }: AboutSectionProps) {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#F8F8F6] border-b border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Narrative & Trust Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-[#A6760A] mb-3">
                About London Elite Roofing Ltd
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight leading-[1.15] mb-5"
                style={{ textWrap: 'balance' }}
              >
                Quality Roofing You Can Rely On Across London
              </h2>
              <p className="text-base text-neutral-600 leading-relaxed mb-4">
                With over 15 years of hands-on experience in the roofing industry, London Elite
                Roofing Ltd has built its reputation on durable workmanship, honest advice, and
                dependable customer care for homeowners and businesses across Greater London.
              </p>
              <p className="text-base text-neutral-600 leading-relaxed mb-8">
                Our skilled team handles everything from urgent 24/7 storm repairs and leak detection
                to full pitched re-roofs, flat roofing, chimney leadwork, and roofline fascias,
                soffits, and guttering.
              </p>

              {/* Hairline Divided Pillars */}
              <div className="border-t border-neutral-200 divide-y divide-neutral-200 mb-8">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="py-4 flex items-start gap-4 group transition-colors duration-150"
                  >
                    <span className="font-display text-sm font-bold text-[#A6760A] tabular-nums pt-0.5 shrink-0">
                      {pillar.number}.
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#111827] group-hover:text-[#A6760A] transition-colors duration-150">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-neutral-600 mt-0.5 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onQuoteClick}
                className="group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#111827] hover:bg-[#1E293B] text-white text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89216]"
              >
                <span>Request Free Roof Inspection</span>
                <ArrowRight
                  className="w-4 h-4 text-[#E0AB2B] transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-md border border-neutral-300 bg-white hover:border-[#C89216] text-[#111827] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89216]"
              >
                <Phone className="w-4 h-4 text-[#A6760A]" aria-hidden="true" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Dual Architectural Photo Composition */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch"
          >
            <div className="sm:col-span-7 group relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-900 min-h-[300px]">
              <img
                src="./assets/aistudio/IMG-20260708-WA0450_9adce3e6.jpg"
                alt="London Elite Roofing team completing pitched roof installation on The Wheatsheaf Inn"
                referrerPolicy="no-referrer"
                className="w-full h-full lg:h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <p className="text-xs text-[#E0AB2B] font-medium">Commercial & Residential</p>
                <p className="font-display text-sm font-semibold mt-0.5">
                  Skilled In-House Roofing Craftsmen
                </p>
              </div>
            </div>

            <div className="sm:col-span-5 flex flex-col gap-4">
              <div className="group relative overflow-hidden rounded-lg border border-neutral-200 bg-neutral-900 flex-1 min-h-[180px]">
                <img
                  src="./assets/aistudio/IMG-20260708-WA0469_74eea2b6.jpg"
                  alt="Brown interlocking roof tiles with dry hip ridge installation"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                />
                <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                  <p className="font-display text-xs font-semibold">Precision Ridge & Tile Work</p>
                </div>
              </div>

              <div className="rounded-lg border border-neutral-200 bg-white p-5 flex flex-col justify-between">
                <div className="font-display text-3xl font-bold text-[#111827] tabular-nums">
                  15+ Years
                </div>
                <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                  Serving NW10, Harrow, Richmond, Wembley, Croydon, Greenwich, and surrounding London boroughs.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
