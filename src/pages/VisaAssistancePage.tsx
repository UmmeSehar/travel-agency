import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { VISA_SERVICES } from '../data/content';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const SUPPORT_FLOW = [
  {
    step: '01',
    title: 'Free Eligibility & File Review',
    desc: 'Visit PECHS Karachi or send clear scans on WhatsApp. We check passport validity, travel history, vaccination records, and financial alignment.',
  },
  {
    step: '02',
    title: 'Checklist & Photo Compliance',
    desc: 'Our desk prepares properly sized studio photographs, Nusuk hotel BRNs, flight/hotel itineraries, and cover letters tailored to your country.',
  },
  {
    step: '03',
    title: 'Official Portal & Appointment Filing',
    desc: 'We submit your E-Visa (Nusuk Masar, UAE EVOA, ASAN Azerbaijan) or schedule VFS/consular appointments with accurate documentation.',
  },
  {
    step: '04',
    title: 'Real-Time Tracking & Digital Delivery',
    desc: 'Track status updates smoothly and receive your official e-Visa PDF directly on WhatsApp before your flight date.',
  },
];

export const VisaAssistancePage: React.FC = () => {
  return (
    <div className="overflow-x-clip">
      {/* 1. Visa Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/visa-passports.jpg"
          alt="Passports and Boarding Passes Ready for Departure"
          speed={0.16}
          priority
          className="absolute inset-0 h-full w-full opacity-35"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Visa & Travel Assistance"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <FileCheck2 className="h-3.5 w-3.5" />
              Document Pre-Audited · Transparent Timelines · Karachi Desk
            </span>

            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Visa &amp; Travel{' '}
              <span className="font-normal italic text-sunset-300">Assistance</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              A clean visa file is the foundation of every great trip. Exotic Travel &amp; Tours
              manages Saudi Umrah E-Visas (Nusuk), UAE 30/60-day tourist visas, Turkey &amp;
              Azerbaijan filings, plus UK, Schengen, Canada, and USA documentation guidance with
              realistic timelines and zero false promises.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={getContactInquiryUrl(
                  'Saudi Umrah E-Visa Fast Track & Nusuk Compliance',
                  'Visa Assistance'
                )}
                className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
              >
                Start Visa Assessment <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum! I need Visa Assistance (Saudi Umrah / UAE / Turkey / Azerbaijan / UK-Schengen). Please share the checklist.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Visa Officer
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Country-by-Country Visa Requirements & Timelines */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Requirements & Processing Timelines"
              title="Clear Guidelines for Every"
              italicWord="Destination You Need"
              subtitle="Review core documents, indicative working-day timelines, and direct pre-filled inquiry actions below."
            />
          </ScrollReveal>

          <div className="mt-12 space-y-8">
            {VISA_SERVICES.map((visa) => {
              const pkgPrefill =
                visa.id === 'saudi-umrah'
                  ? 'Saudi Umrah E-Visa Fast Track & Nusuk Compliance'
                  : visa.id === 'uae-dubai'
                  ? 'UAE / Dubai 30 & 60-Day Tourist Visa Only'
                  : 'Turkey / Azerbaijan / Schengen / UK Visa Assistance';

              return (
                <ScrollReveal key={visa.id}>
                  <article className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative min-h-[280px] bg-navy-950 lg:col-span-4">
                        <img
                          src={visa.image}
                          alt={visa.country}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                        <div className="absolute bottom-5 left-5 right-5">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-sunset-400 px-3 py-1 text-[11px] font-bold text-navy-950">
                            <Clock className="h-3.5 w-3.5" />
                            {visa.timeline}
                          </span>
                          <h2 className="mt-3 font-display text-3xl font-semibold text-white">
                            {visa.country}
                          </h2>
                          <p className="mt-1 text-xs text-lagoon-300">{visa.processingType}</p>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 lg:col-span-8 lg:p-10">
                        <p className="text-xs font-bold uppercase tracking-wider text-lagoon-700">
                          {visa.visaType}
                        </p>

                        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              Required Documents Overview
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {visa.documents.map((doc) => (
                                <li
                                  key={doc}
                                  className="flex items-start gap-2 text-sm text-slateink-700"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                                  <span>{doc}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h3 className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              Exotic Travels Support
                            </h3>
                            <ul className="mt-3 space-y-2">
                              {visa.highlights.map((hl) => (
                                <li
                                  key={hl}
                                  className="flex items-start gap-2 text-sm text-slateink-700"
                                >
                                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-sunset-500" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <p className="mt-5 rounded-2xl bg-sand-100 px-4 py-3 text-xs italic text-slateink-700">
                          Important Note: {visa.note}
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3 border-t border-navy-900/10 pt-5">
                          <Link
                            to={getContactInquiryUrl(pkgPrefill, 'Visa Assistance')}
                            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                          >
                            Inquire About This Visa <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={buildWhatsAppUrl(
                              `Assalam-o-Alaikum! I need full requirements & fee details for ${visa.country} visa processing.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Visa Desk
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Transparent 4-Step Visa Support Flow */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Our Visa Support Flow"
              title="Four Simple Steps From"
              italicWord="Documents to Boarding Pass"
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {SUPPORT_FLOW.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.06}>
                <Tilt4DCard intensity={6} className="rounded-3xl">
                  <div className="h-full rounded-3xl border border-white/12 bg-white/[0.04] p-6">
                    <span className="font-mono text-3xl font-bold text-sunset-400">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-sand-200/80">{item.desc}</p>
                  </div>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Visual Travel Assistance Gallery */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              '/images/visa-ready.jpg',
              '/images/airport-gate.jpg',
              '/images/plane-tarmac.jpg',
              '/images/makkah-kaaba-1.jpg',
            ].map((src) => (
              <div key={src} className="aspect-[16/10] overflow-hidden rounded-2xl bg-navy-900">
                <img
                  src={src}
                  alt="Travel documentation and departure assistance"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-grain py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Avoid Last-Minute Visa Surprises"
            title="Let Our Karachi Visa Desk"
            highlight="Audit Your Application Today"
            description="Visit Plot 10G, PECHS Block 6 or send your inquiry online — we will reply with the exact checklist and current fee structure."
            defaultPackage="Saudi Umrah E-Visa Fast Track & Nusuk Compliance"
            whatsappMessage="Assalam-o-Alaikum! I want to check the latest visa requirements and processing time with Exotic Travels."
          />
        </div>
      </section>
    </div>
  );
};
