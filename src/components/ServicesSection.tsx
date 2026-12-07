import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, X, Clock, Shield } from 'lucide-react';
import { SERVICES, type RoofingService } from '../data/roofingData';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<RoofingService | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    if (selectedService) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="py-20 sm:py-24 bg-white border-b border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#A6760A] mb-2.5">Our Roofing Services</p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight leading-[1.15]"
              style={{ textWrap: 'balance' }}
            >
              Superior Roofing & Exterior Property Solutions
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-600 max-w-md leading-relaxed">
            From urgent 24/7 leak repairs to full architectural re-roofs, every job is executed with
            certified materials and clean site discipline.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const isFeatured = idx === 0;
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => setSelectedService(service)}
                className={`group relative flex flex-col justify-between rounded-lg border border-neutral-200 bg-[#F8F8F6] overflow-hidden cursor-pointer transition-all duration-200 hover:-translate-y-1 hover:border-[#C89216] hover:bg-white ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`grid h-full ${
                    isFeatured ? 'grid-cols-1 md:grid-cols-12' : 'grid-cols-1'
                  }`}
                >
                  {/* Card Photo Header / Side Image */}
                  <div
                    className={`relative overflow-hidden bg-neutral-900 ${
                      isFeatured ? 'md:col-span-5 min-h-[220px] md:min-h-full' : 'h-48'
                    }`}
                  >
                    <img
                      src={service.photo}
                      alt={service.photoAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                    />
                    {/* Gold Service Emblem Overlay */}
                    <div className="absolute bottom-3 left-3 w-12 h-12 rounded-md bg-[#0B0D11]/90 border border-[#E0AB2B]/40 p-1.5 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={service.emblem}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div
                    className={`p-6 flex flex-col justify-between ${
                      isFeatured ? 'md:col-span-7' : ''
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-2">
                        <span className="font-display text-xs font-bold text-[#A6760A] tabular-nums">
                          {service.number}. {service.shortTitle}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#111827] tracking-tight mb-2.5 group-hover:text-[#A6760A] transition-colors duration-150">
                        {service.title}
                      </h3>

                      <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                        {service.summary}
                      </p>

                      {isFeatured && (
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 mb-5 pt-3 border-t border-neutral-200">
                          {service.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs text-neutral-700 leading-snug"
                            >
                              <Check
                                className="w-3.5 h-3.5 text-[#A6760A] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-neutral-200/80 flex items-center justify-between gap-4">
                      <span className="text-xs text-neutral-500 truncate">{service.turnaround}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111827] group-hover:text-[#A6760A] transition-colors whitespace-nowrap shrink-0">
                        <span>Read More</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Specification Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedService(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg border border-neutral-200 max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 bg-neutral-900 shrink-0">
                <img
                  src={selectedService.photo}
                  alt={selectedService.photoAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="absolute top-3 right-3 w-10 h-10 rounded-md bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0AB2B]"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6 right-6 text-white">
                  <p className="text-xs font-medium text-[#E0AB2B] mb-1">
                    Service {selectedService.number}
                  </p>
                  <h3 id="service-modal-title" className="font-display text-2xl font-bold">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-5">
                <p className="text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {selectedService.summary}
                </p>

                <div>
                  <h4 className="font-display text-sm font-bold text-[#111827] mb-3">
                    Included Scope & Craftsmanship
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedService.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-neutral-700">
                        <Check
                          className="w-4 h-4 text-[#A6760A] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-200">
                  <div className="flex items-start gap-2.5">
                    <Clock className="w-4 h-4 text-[#A6760A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#111827]">Typical Turnaround</div>
                      <div className="text-xs text-neutral-600 mt-0.5">
                        {selectedService.turnaround}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Shield className="w-4 h-4 text-[#A6760A] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-xs font-semibold text-[#111827]">Cover & Warranty</div>
                      <div className="text-xs text-neutral-600 mt-0.5">
                        {selectedService.warranty}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F8F8F6] border-t border-neutral-200 flex items-center justify-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2.5 rounded-md text-sm font-medium text-neutral-700 hover:bg-neutral-200/70 transition-colors cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    onSelectServiceForQuote(title);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#E0AB2B] hover:bg-[#C89216] text-[#0B0D11] text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Request Quote for This Service</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
