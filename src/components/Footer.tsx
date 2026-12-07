import { useState } from 'react';
import { X } from 'lucide-react';
import { COMPANY_INFO, COVERAGE_AREAS, SERVICES } from '../data/roofingData';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const scrollTo = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B0D11] text-neutral-300">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="inline-block rounded-md overflow-hidden bg-black border border-white/10 p-2">
              <img
                src={COMPANY_INFO.logo}
                alt="London Elite Roofing Ltd Logo"
                referrerPolicy="no-referrer"
                className="h-16 w-auto object-contain"
              />
            </div>
            <div className="font-display text-lg font-bold text-white">
              {COMPANY_INFO.name}
            </div>
            <p className="text-sm text-neutral-400 leading-relaxed max-w-xs">
              Professional residential and commercial roofing specialists serving homes and
              businesses across Greater London for over 15 years.
            </p>
            <div className="text-xs text-neutral-400 space-y-1 pt-1">
              <p>{COMPANY_INFO.address}</p>
              <p>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-[#E0AB2B] hover:underline font-semibold tabular-nums"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.title)}
                    className="text-neutral-400 hover:text-[#E0AB2B] transition-colors text-left cursor-pointer"
                  >
                    {svc.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Coverage */}
          <div className="md:col-span-4 space-y-6">
            <div>
              <h3 className="font-display text-sm font-bold text-white mb-4">Navigation</h3>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                <li>
                  <a
                    href="#top"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#top');
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#about');
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#services');
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#projects');
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#contact');
                    }}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setPrivacyOpen(true)}
                    className="text-neutral-400 hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-sm font-bold text-white mb-2">London Areas</h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {COVERAGE_AREAS.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-neutral-500">
          <p>{COMPANY_INFO.tagline}</p>
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          onClick={() => setPrivacyOpen(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#111827] rounded-lg border border-neutral-200 max-w-lg w-full p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 mb-4">
              <h3 id="privacy-title" className="font-display text-lg font-bold">
                Privacy Policy
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="w-9 h-9 rounded-md hover:bg-neutral-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm text-neutral-600 leading-relaxed">
              <p>
                London Elite Roofing Ltd respects your privacy. Any contact details submitted via
                our Free Quote or Roof Inspection form (name, phone number, email address, and
                property location) are used solely to arrange your roofing survey or quotation.
              </p>
              <p>
                We never sell or share customer details with third-party marketing lists. To update
                or delete your enquiry details, contact our office at {COMPANY_INFO.address} or call{' '}
                <span className="tabular-nums font-medium">{COMPANY_INFO.phoneDisplay}</span>.
              </p>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 rounded-md bg-[#111827] text-white text-sm font-semibold hover:bg-[#1E293B] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
