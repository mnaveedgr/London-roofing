import { useState, useEffect, type FormEvent } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { COMPANY_INFO, COVERAGE_AREAS, SERVICES } from '../data/roofingData';

interface ContactQuoteSectionProps {
  preselectedService: string;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  service: string;
  postcode: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function ContactQuoteSection({ preselectedService }: ContactQuoteSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || SERVICES[0].title,
    postcode: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [activeArea, setActiveArea] = useState<string>('London');

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '');
    if (phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid UK phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please briefly describe your roof issue or project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const code = `LER-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setForm({
      name: '',
      phone: '',
      email: '',
      service: SERVICES[0].title,
      postcode: '',
      message: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#F8F8F6] border-b border-neutral-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Coverage Areas */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#A6760A] mb-2.5">
                Get A Free Quote · Roof Inspection
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-[#111827] tracking-tight leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                Don&apos;t Know Where To Start? Speak With Our Team
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
                Whether you need an urgent 24/7 emergency call-out, a leak diagnosis, or a
                full quotation for a new roof, we provide clear, obligation-free estimates across
                London.
              </p>
            </div>

            {/* Direct Contact Details */}
            <div className="border-t border-neutral-200 divide-y divide-neutral-200">
              <a
                href={COMPANY_INFO.phoneHref}
                className="py-4 flex items-center justify-between gap-4 group transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white border border-neutral-200 flex items-center justify-center group-hover:border-[#C89216] transition-colors">
                    <Phone className="w-4 h-4 text-[#A6760A]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">24/7 Direct Phone</div>
                    <div className="font-display text-base font-bold text-[#111827] tabular-nums group-hover:text-[#A6760A] transition-colors">
                      {COMPANY_INFO.phoneDisplay}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-neutral-400 group-hover:text-[#A6760A] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </a>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white border border-neutral-200 flex items-center justify-center group-hover:border-[#C89216] transition-colors">
                    <MessageCircle className="w-4 h-4 text-[#A6760A]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">WhatsApp Photos & Quotes</div>
                    <div className="font-display text-sm font-semibold text-[#111827] group-hover:text-[#A6760A] transition-colors">
                      Message London Elite Roofing
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-neutral-400 group-hover:text-[#A6760A] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="py-4 flex items-center justify-between gap-4 group transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-md bg-white border border-neutral-200 flex items-center justify-center group-hover:border-[#C89216] transition-colors">
                    <Mail className="w-4 h-4 text-[#A6760A]" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs text-neutral-500">Email Enquiries</div>
                    <div className="font-display text-sm font-semibold text-[#111827] group-hover:text-[#A6760A] transition-colors">
                      {COMPANY_INFO.email}
                    </div>
                  </div>
                </div>
                <ArrowRight
                  className="w-4 h-4 text-neutral-400 group-hover:text-[#A6760A] group-hover:translate-x-0.5 transition-all"
                  aria-hidden="true"
                />
              </a>

              <div className="py-4 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-md bg-white border border-neutral-200 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#A6760A]" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-neutral-500">London Office</div>
                  <div className="font-display text-sm font-semibold text-[#111827]">
                    {COMPANY_INFO.address}
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive London Coverage Areas */}
            <div className="pt-2">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="font-display text-sm font-bold text-[#111827]">
                  Areas We Cover
                </h3>
                <span className="text-xs text-[#A6760A] font-medium">
                  Selected: {activeArea}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-x-3 gap-y-2 text-xs">
                {COVERAGE_AREAS.map((area) => {
                  const selected = activeArea === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      onClick={() => {
                        setActiveArea(area);
                        setForm((prev) => ({ ...prev, postcode: area }));
                      }}
                      className={`text-left py-1 border-b transition-colors cursor-pointer truncate ${
                        selected
                          ? 'border-[#C89216] text-[#111827] font-semibold'
                          : 'border-neutral-200 text-neutral-600 hover:text-[#111827] hover:border-neutral-400'
                      }`}
                    >
                      {area}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Validated Free Quote Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-neutral-200 bg-white p-6 sm:p-8 lg:p-10">
              {submittedRef ? (
                <div className="py-8 text-center max-w-md mx-auto">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#111827] mb-2">
                    Quote Request Received
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                    Thank you, <span className="font-semibold text-[#111827]">{form.name}</span>.
                    Your request for <span className="font-semibold text-[#111827]">{form.service}</span>{' '}
                    has been logged under reference{' '}
                    <span className="font-mono font-semibold text-[#A6760A]">{submittedRef}</span>.
                  </p>
                  <p className="text-xs text-neutral-500 mb-6">
                    For urgent leaks or 24/7 emergency support, please call us directly on{' '}
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="font-semibold text-[#111827] underline tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-md border border-neutral-300 hover:border-[#C89216] text-sm font-semibold text-[#111827] transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-neutral-200 pb-4">
                    <h3 className="font-display text-xl font-bold text-[#111827]">
                      Request a Free Quote or Roof Inspection
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-500 mt-1">
                      Complete the details below and our roofing surveyor will respond promptly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="quote-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Enter your full name"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md border text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-neutral-300 focus:border-[#C89216]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="e.g. 07367 932176"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md border text-sm text-[#111827] placeholder:text-neutral-400 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors ${
                          errors.phone
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-neutral-300 focus:border-[#C89216]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="quote-email"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="quote-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="your.email@example.co.uk"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-md border text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-neutral-300 focus:border-[#C89216]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Area / Postcode */}
                    <div>
                      <label
                        htmlFor="quote-postcode"
                        className="block text-xs font-semibold text-[#111827] mb-1.5"
                      >
                        London Area or Postcode
                      </label>
                      <input
                        id="quote-postcode"
                        type="text"
                        value={form.postcode}
                        onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                        placeholder="e.g. NW10, Harrow, Richmond"
                        className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-neutral-300 focus:border-[#C89216] text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service Selection */}
                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="quote-service"
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-md border border-neutral-300 focus:border-[#C89216] bg-white text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors"
                    >
                      {SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.title}>
                          {svc.title}
                        </option>
                      ))}
                      <option value="Commercial Roofing">Commercial Roofing</option>
                      <option value="General Roof Inspection">General Roof Inspection</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="quote-message"
                      className="block text-xs font-semibold text-[#111827] mb-1.5"
                    >
                      Comment or Message <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="quote-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Describe the roof issue, property type, or work required..."
                      className={`w-full px-3.5 py-2.5 rounded-md border text-sm text-[#111827] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#C89216]/30 transition-colors resize-y ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-neutral-300 focus:border-[#C89216]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md bg-[#E0AB2B] hover:bg-[#C89216] text-[#0B0D11] text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Get A Free Quote</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <span className="text-xs text-neutral-500">
                      {COMPANY_INFO.tagline}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
