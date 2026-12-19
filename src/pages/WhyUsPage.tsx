import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileCheck2,
  Globe2,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/brand';
import { TRUST_PILLARS } from '../data/content';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { CinemaVideoLoop } from '../components/motion/CinemaVideoLoop';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  FileCheck2,
  MapPin,
  Users,
  Globe2,
  MessageCircle,
};

const COMPARISON_ROWS = [
  {
    factor: 'Hotel Transparency',
    exotic: 'Exact published hotels (Mather Elite, Elaf Quba, Funduq Bilal, Burj Muwaddah) in writing',
    diy: 'Vague “3★ / 4★ near Haram” wording with last-minute property switches',
  },
  {
    factor: 'Airline & Seat Clarity',
    exotic: 'Named carriers (Saudia Airlines, Emirates, Gulf) with confirmed baggage allowances',
    diy: 'Unconfirmed budget connections with long, stressful layovers',
  },
  {
    factor: 'Visa & Nusuk Verification',
    exotic: 'In-house PECHS Karachi audit of Meningitis ACYW, Polio OPV & Nusuk BRNs',
    diy: 'Trial-and-error submissions prone to rejection or last-week delays',
  },
  {
    factor: 'Physical Local Office',
    exotic: 'Walk-in Karachi headquarters at Plot 10G, PECHS Block 6, Shahra-e-Faisal',
    diy: 'Online-only pages or seasonal sub-agents with no local accountability',
  },
  {
    factor: 'Family Room Allocation',
    exotic: 'Explicit Sharing, Quad, Triple & Double tiers matched to your family',
    diy: 'Last-minute roommate splitting across different buildings',
  },
  {
    factor: 'On-Ground & WhatsApp Care',
    exotic: 'Dedicated group escort + 7-day active WhatsApp (+92 324 1282633) & 3 phone lines',
    diy: 'Unresponsive call centers once payment is made',
  },
];

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Consult at PECHS or WhatsApp',
    desc: 'Share your travel month, group size, and budget via WhatsApp (+92 324 1282633), phone, or a face-to-face visit at Plot 10G, PECHS Block 6, Karachi.',
    image: '/images/karachi-coast.jpg',
  },
  {
    step: '02',
    title: 'Written Itinerary & Tier Clarity',
    desc: 'Receive an itemized quotation detailing exact airlines, named Makkah/Madinah hotels or resort villas, room sharing tiers, and inclusions with zero hidden surprises.',
    image: '/images/visa-ready.jpg',
  },
  {
    step: '03',
    title: 'Document Audit & Fast E-Visa',
    desc: 'Our documentation desk checks every passport, photo, vaccination certificate, and Nusuk hotel BRN before filing for swift, clean visa issuance.',
    image: '/images/visa-passports.jpg',
  },
  {
    step: '04',
    title: 'Pre-Departure Orientation',
    desc: 'Before departure, receive your flight timings, group escort contact number, luggage allowance guide, and Ihram / Ziyarat or city tour briefing.',
    image: '/images/airport-terminal.jpg',
  },
  {
    step: '05',
    title: 'Seamless Journey & Return Home',
    desc: 'Travel comfortably with airport reception, coordinated transfers, guided Ziyarat or sightseeing, and 24/7 on-ground assistance until you land safely home.',
    image: '/images/madinah-sunrise.jpg',
  },
];

export const WhyUsPage: React.FC = () => {
  return (
    <div className="overflow-x-clip">
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/airport-terminal.jpg"
          alt="Modern Airport Terminal Departure"
          speed={0.16}
          className="absolute inset-0 h-full w-full opacity-35"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="Why Us" darkOverlay />
          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/35 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              Your Sacred Journey &amp; Holiday — Our Commitment
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Why Families Choose{' '}
              <span className="font-normal italic text-sunset-300">Exotic Travels</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              Booking an Umrah pilgrimage or international holiday should feel exciting — never
              uncertain. We pair Instagram-verified transparent pricing with a physical Karachi office,
              three direct phone lines, and attentive on-ground care.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Six Trust Pillars */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Six Pillars of Traveler Confidence"
              title="Every Detail Engineered for"
              italicWord="Peace of Mind"
              subtitle="From your first WhatsApp message to your arrival back in Karachi, every promise is documented and verified."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {TRUST_PILLARS.map((pillar, idx) => {
              const Icon = ICON_MAP[pillar.iconName] || ShieldCheck;
              return (
                <ScrollReveal key={pillar.id} delay={idx * 0.06}>
                  <Tilt4DCard intensity={6} className="rounded-3xl">
                    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft">
                      <div className="relative h-48 overflow-hidden">
                        <img
                          src={pillar.image}
                          alt={pillar.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                          <div>
                            <p className="font-mono text-2xl font-bold text-sunset-300">
                              {pillar.metric}
                            </p>
                            <p className="text-[11px] font-medium uppercase tracking-wider text-sand-200">
                              {pillar.metricLabel}
                            </p>
                          </div>
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur-md">
                            <Icon className="h-5 w-5 text-sunset-300" />
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-2xl font-semibold text-navy-900">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-lagoon-600">
                          {pillar.tagline}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slateink-700">
                          {pillar.description}
                        </p>
                      </div>
                    </article>
                  </Tilt4DCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Visual Comparison Matrix */}
      <section className="bg-navy-950 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Visual Comparison"
              title="The Exotic Travels Standard vs."
              italicWord="Ordinary Booking"
              subtitle="See why informed Karachi travelers and overseas Pakistanis choose clarity over guesswork."
            />
          </ScrollReveal>

          <div className="mt-12 overflow-hidden rounded-3xl border border-white/15 bg-white/[0.04] backdrop-blur-md">
            <div className="grid grid-cols-12 border-b border-white/10 bg-white/5 px-5 py-4 text-xs font-bold uppercase tracking-wider">
              <div className="col-span-4 text-sand-200">What Matters Most</div>
              <div className="col-span-4 text-sunset-400">Exotic Travel &amp; Tours</div>
              <div className="col-span-4 text-sand-200/60">Unverified / DIY Booking</div>
            </div>

            {COMPARISON_ROWS.map((row, i) => (
              <ScrollReveal key={row.factor} delay={i * 0.04}>
                <div className="grid grid-cols-1 gap-3 border-b border-white/8 px-5 py-5 last:border-b-0 md:grid-cols-12 md:items-center">
                  <div className="font-display text-xl font-semibold text-white md:col-span-4">
                    {row.factor}
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-lagoon-600/15 p-3.5 text-sm text-sand-100 md:col-span-4 md:bg-transparent md:p-0">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sunset-400" />
                    <span>{row.exotic}</span>
                  </div>
                  <div className="flex items-start gap-2.5 rounded-2xl bg-white/[0.03] p-3.5 text-sm text-sand-200/65 md:col-span-4 md:bg-transparent md:p-0">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-400/80" />
                    <span>{row.diy}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Five-Step 4D Journey Timeline */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="How We Work"
              title="From First Message to"
              italicWord="Blessed Arrival"
              subtitle="A calm, five-stage workflow built so your family never feels rushed before departure."
            />
          </ScrollReveal>

          <div className="mt-12 space-y-6">
            {JOURNEY_STEPS.map((st, idx) => (
              <ScrollReveal key={st.step} delay={idx * 0.05}>
                <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-navy-900/10 bg-white p-5 shadow-depth-soft md:grid-cols-12 md:p-6">
                  <div className="relative h-48 overflow-hidden rounded-2xl md:col-span-4 md:h-44">
                    <img
                      src={st.image}
                      alt={st.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                  <div className="md:col-span-8">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-bold text-sunset-500">
                        STEP {st.step}
                      </span>
                      <span className="h-px w-10 bg-sunset-400/60" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-lagoon-600">
                        Exotic Travels Assurance
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-3xl font-semibold text-navy-900">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slateink-700 sm:text-base">
                      {st.desc}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Motion Proof Strip */}
          <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CinemaVideoLoop
                videoSrc="/videos/hero-arrival.mp4"
                posterSrc="/images/plane-sunset.jpg"
                locationTag="Seamless Departures"
                label="Let Us Carry the Logistics — You Savor the Journey"
              />
            </div>
            <div className="lg:col-span-5">
              <h3 className="font-display text-4xl font-semibold text-navy-900">
                Talk directly with a real Karachi advisor today.
              </h3>
              <p className="mt-4 text-base leading-relaxed text-slateink-700">
                No chatbots, no hidden markups, and no login walls. Reach our team on WhatsApp at{' '}
                <strong className="text-navy-900">{BRAND.primaryWhatsAppDisplay}</strong>, call{' '}
                <strong className="text-navy-900">0345-3337700</strong>, or walk into our office at{' '}
                {BRAND.address.short}.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/reviews"
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                >
                  Read Traveler Stories <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                >
                  <Check className="h-4 w-4" />
                  Message WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Experience the Difference"
            title="Travel With Complete"
            highlight="Confidence & Grace"
            description="Tell us your preferred dates and number of travelers — our PECHS Karachi team will prepare a clear, zero-obligation itinerary."
          />
        </div>
      </section>
    </div>
  );
};
