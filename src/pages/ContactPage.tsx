import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { PACKAGE_INQUIRY_OPTIONS } from '../data/packages';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import { BreadcrumbBar, SectionHeading } from '../components/motion/EditorialPrimitives';

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  selectedPackage: string;
  travelDates: string;
  travelersCount: string;
  message: string;
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedPkg = searchParams.get('package') || '';

  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    email: '',
    phone: '',
    selectedPackage: preselectedPkg || PACKAGE_INQUIRY_OPTIONS[0],
    travelDates: '',
    travelersCount: '2 Travelers',
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Sync automatically whenever visitor navigates from any package page CTA
  useEffect(() => {
    if (preselectedPkg) {
      setForm((prev) => ({
        ...prev,
        selectedPackage: preselectedPkg,
      }));
      setSubmitted(false);
    }
  }, [preselectedPkg]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.name.trim()) {
      setErrorMsg('Please enter your full name so our advisor can address you properly.');
      return;
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setErrorMsg('Please provide at least a phone/WhatsApp number or email address.');
      return;
    }

    setSubmitting(true);
    // UI-ready submission flow — ready for future email/webhook hookup after visual sign-off
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 650);
  };

  const composedWhatsAppMessage = [
    `Assalam-o-Alaikum Exotic Travel & Tours!`,
    ``,
    `*Name:* ${form.name || 'Traveler'}`,
    `*Phone:* ${form.phone || 'Not specified'}`,
    `*Email:* ${form.email || 'Not specified'}`,
    `*Selected Package / Deal:* ${form.selectedPackage}`,
    `*Preferred Travel Dates:* ${form.travelDates || 'Flexible'}`,
    `*Travelers:* ${form.travelersCount}`,
    form.message ? `*Notes:* ${form.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const liveWhatsAppHref = buildWhatsAppUrl(composedWhatsAppMessage);

  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BRAND.address.mapsQuery
  )}`;

  return (
    <div className="overflow-x-clip">
      {/* 1. Editorial Contact Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-16 text-white lg:py-24">
        <ParallaxMedia
          src="/images/karachi-coast.jpg"
          alt="Exotic Travels Karachi Office"
          speed={0.14}
          priority
          className="absolute inset-0 h-full w-full opacity-35"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="Contact & Inquiry" darkOverlay />
          <div className="mt-8 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              Direct Karachi Desk · WhatsApp {BRAND.primaryWhatsAppDisplay}
            </span>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[1.04] sm:text-6xl">
              Contact &amp; <span className="font-normal italic text-sunset-300">Travel Inquiry</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-sand-200/85 sm:text-lg">
              Inquiring from a package page? Your chosen deal is already pre-selected below. Submit
              the form or send your complete summary straight to our WhatsApp desk for immediate
              seat and availability guidance.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Split: Inquiry Form + Verified Agency Card */}
      <section className="editorial-grain py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left 7 Cols: Clean Inquiry Form */}
          <ScrollReveal className="lg:col-span-7">
            <div className="rounded-[2rem] border border-navy-900/10 bg-white p-6 shadow-depth-soft sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-navy-900/10 pb-6">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">
                    Plan Your Journey Inquiry
                  </h2>
                  <p className="mt-1 text-sm text-slateink-700">
                    Zero payment required — receive transparent pricing, hotel details &amp; live
                    dates from our Karachi team.
                  </p>
                </div>
                {preselectedPkg && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sunset-400/20 px-3.5 py-1.5 text-xs font-semibold text-navy-900 ring-1 ring-sunset-400">
                    <CheckCircle2 className="h-3.5 w-3.5 text-lagoon-700" />
                    Package Pre-Selected
                  </span>
                )}
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 rounded-3xl border border-emerald-500/30 bg-emerald-50/70 p-6 sm:p-8"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-semibold text-navy-900">
                        Inquiry Prepared Successfully, {form.name}!
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slateink-700">
                        Thank you for choosing <strong>Exotic Travel &amp; Tours</strong>. Your
                        selection (<strong>{form.selectedPackage}</strong>) has been logged in this
                        visual UI preview.
                      </p>
                      <p className="mt-3 rounded-2xl border border-navy-900/10 bg-white p-4 text-xs leading-relaxed text-slateink-700">
                        <strong>Integration Note:</strong> {BRAND.webhookNote}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={liveWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Summary via WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-navy-900/15 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 transition hover:bg-sand-100"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                  {errorMsg && (
                    <div className="flex items-center gap-2.5 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="inq-name"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Muhammad Ahmed"
                        className="mt-2 w-full rounded-2xl border border-navy-900/15 bg-sand-50 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                      />
                    </div>

                    {/* Phone / WhatsApp */}
                    <div>
                      <label
                        htmlFor="inq-phone"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. +92 300 1234567"
                        className="mt-2 w-full rounded-2xl border border-navy-900/15 bg-sand-50 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="inq-email"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Email Address
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-2xl border border-navy-900/15 bg-sand-50 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                      />
                    </div>

                    {/* Travelers Count */}
                    <div>
                      <label
                        htmlFor="inq-travelers"
                        className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Number of Travelers
                      </label>
                      <div className="relative mt-2">
                        <Users className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lagoon-600" />
                        <select
                          id="inq-travelers"
                          value={form.travelersCount}
                          onChange={(e) => setForm({ ...form, travelersCount: e.target.value })}
                          className="w-full appearance-none rounded-2xl border border-navy-900/15 bg-sand-50 py-3 pl-11 pr-4 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                        >
                          <option>1 Traveler</option>
                          <option>2 Travelers (Couple)</option>
                          <option>3–4 Family Members</option>
                          <option>5–10 Group</option>
                          <option>11–25 Large Group</option>
                          <option>25+ Custom Block</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Selected Package / Deal (Pre-Filled From Any Deal Page!) */}
                  <div>
                    <label
                      htmlFor="inq-package"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                    >
                      Selected Package / Deal *
                    </label>
                    <select
                      id="inq-package"
                      value={form.selectedPackage}
                      onChange={(e) => setForm({ ...form, selectedPackage: e.target.value })}
                      className="mt-2 w-full rounded-2xl border border-navy-900/15 bg-sand-50 px-4 py-3 text-sm font-medium text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                    >
                      {!PACKAGE_INQUIRY_OPTIONS.includes(form.selectedPackage) &&
                        form.selectedPackage && (
                          <option value={form.selectedPackage}>{form.selectedPackage}</option>
                        )}
                      {PACKAGE_INQUIRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Travel Dates */}
                  <div>
                    <label
                      htmlFor="inq-dates"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                    >
                      Preferred Travel Dates / Month
                    </label>
                    <div className="relative mt-2">
                      <Calendar className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-lagoon-600" />
                      <input
                        id="inq-dates"
                        type="text"
                        value={form.travelDates}
                        onChange={(e) => setForm({ ...form, travelDates: e.target.value })}
                        placeholder="e.g. February 2027, Last Week of Ramadan, or Flexible"
                        className="w-full rounded-2xl border border-navy-900/15 bg-sand-50 py-3 pl-11 pr-4 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                      />
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="inq-message"
                      className="block text-xs font-bold uppercase tracking-wider text-navy-900"
                    >
                      Special Requests / Room Tier / Departure City
                    </label>
                    <textarea
                      id="inq-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Let us know your preferred room type (Sharing, Quad, Triple, Double), departure city (Karachi / Lahore / Islamabad), or any visa questions..."
                      className="mt-2 w-full rounded-2xl border border-navy-900/15 bg-sand-50 px-4 py-3 text-sm text-navy-900 outline-none transition focus:border-lagoon-600 focus:bg-white"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:bg-lagoon-600 disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {submitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                    </button>

                    <a
                      href={liveWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-500"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Instant WhatsApp Send
                    </a>
                  </div>

                  {/* Transparent Future Email/Webhook Note */}
                  <p className="flex items-start gap-2 rounded-2xl bg-sand-100 px-4 py-3 text-xs leading-relaxed text-slateink-500">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                    <span>
                      <strong>Visual Sign-Off Note:</strong> {BRAND.webhookNote} You can already test
                      live inquiries instantly via the green WhatsApp button.
                    </span>
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Right 5 Cols: Exact Verified Agency Details & Direct Channels */}
          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[2rem] bg-navy-950 p-7 text-white shadow-depth-deep sm:p-8">
                <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                  <div className="h-16 w-16 shrink-0 rounded-full bg-white p-1 ring-2 ring-sunset-400">
                    <img
                      src={BRAND.logoPath}
                      alt="Exotic Travels Logo"
                      className="h-full w-full rounded-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl font-bold text-white">
                      EXOTIC <span className="text-sunset-400">TRAVELS</span>
                    </h2>
                    <p className="text-xs text-lagoon-400">{BRAND.tagline}</p>
                  </div>
                </div>

                <div className="mt-6 space-y-5 text-sm">
                  {/* Primary WhatsApp Highlight */}
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-600/90 p-4 text-white transition hover:bg-emerald-500"
                  >
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-100">
                        Primary WhatsApp Inquiry Desk
                      </p>
                      <p className="mt-0.5 font-mono text-xl font-bold">
                        {BRAND.primaryWhatsAppDisplay}
                      </p>
                    </div>
                    <MessageCircle className="h-7 w-7 shrink-0" />
                  </a>

                  {/* Verified Address */}
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-sunset-400" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sunset-300">
                        Karachi Headquarters
                      </p>
                      <p className="mt-1 font-semibold text-white">{BRAND.address.line1}</p>
                      <p className="text-sand-200/80">{BRAND.address.line2}</p>
                      <p className="text-sand-200/80">{BRAND.address.line3}</p>
                      <a
                        href={mapsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-lagoon-400 hover:text-lagoon-300"
                      >
                        Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Verified Phones */}
                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-1 h-5 w-5 shrink-0 text-lagoon-400" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-lagoon-300">
                        Official Booking Phone Lines
                      </p>
                      <div className="mt-1.5 space-y-1.5">
                        {BRAND.verifiedPhones.map((line) => (
                          <div key={line.display} className="flex flex-wrap items-baseline gap-2">
                            <a
                              href={line.href}
                              className="font-mono text-sm font-bold text-white hover:text-sunset-300"
                            >
                              {line.display}
                            </a>
                            <span className="text-xs text-sand-200/60">— {line.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-sunset-400" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sunset-300">
                        Email &amp; Website
                      </p>
                      <a
                        href={`mailto:${BRAND.primaryEmail}`}
                        className="mt-0.5 block font-semibold text-white hover:text-sunset-300"
                      >
                        {BRAND.primaryEmail}
                      </a>
                      <a
                        href={BRAND.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-sand-200/75 hover:text-white"
                      >
                        {BRAND.website}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-center gap-3.5">
                    <Clock className="h-5 w-5 shrink-0 text-lagoon-400" />
                    <span className="text-xs text-sand-200/80">{BRAND.officeHours}</span>
                  </div>
                </div>

                {/* Social Handles */}
                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-white/10 pt-6">
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-sunset-400 hover:bg-sunset-400 hover:text-navy-950"
                  >
                    <Instagram className="h-4 w-4" />
                    {BRAND.instagramHandle}
                  </a>
                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-lagoon-400 hover:bg-lagoon-500"
                  >
                    <Facebook className="h-4 w-4" />
                    xotictravelandtours
                  </a>
                </div>
              </div>

              {/* Visit PECHS Office Photo Preview */}
              <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft">
                <div className="h-48 overflow-hidden">
                  <img
                    src="/images/airport-gate.jpg"
                    alt="Exotic Travels Travel Desk"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold text-navy-900">
                    Walk In &amp; Discuss Face-to-Face
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slateink-700">
                    Conveniently located behind Bank of Punjab, Near Hotel Faran off Shahra-e-Faisal.
                    Bring your passports for instant Umrah, UAE, or international itinerary review.
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="mx-auto mt-16 max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            align="center"
            eyebrow="Prefer to Browse First?"
            title="Explore All Packages or Read"
            italicWord="Frequently Asked Questions"
            subtitle="Compare every live Instagram-verified deal and get instant answers on tiers, visas, and hotel policies right from the Home page."
          />
        </div>
      </section>
    </div>
  );
};
