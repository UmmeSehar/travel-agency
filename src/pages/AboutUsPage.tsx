import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Globe2, HeartHandshake, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/brand';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { CinemaVideoLoop } from '../components/motion/CinemaVideoLoop';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const DIVISIONS = [
  {
    title: 'Sacred Journeys (Umrah & Hajj)',
    desc: 'Curated directly from our active Instagram & Facebook announcements — spanning 15-day Saudia Airline promos, Mather Elite & Elaf Quba New Year departures, Ramadan journeys, Rabi Ul Awwal, Moharram, 20-day group stays, and Hajj 2027 bookings.',
    image: '/images/makkah-kaaba-3.jpg',
    to: '/packages/umrah',
    icon: Compass,
  },
  {
    title: 'Global Escapes & Northern Pakistan',
    desc: 'From Maldives overwater honeymoons, Istanbul & Cappadocia sunrises, Dubai, Baku, and Southeast Asia to Karachi-departing Hunza, Skardu, and Swat tours.',
    image: '/images/maldives-sunset.jpg',
    to: '/packages/international',
    icon: Globe2,
  },
  {
    title: 'Visa & Personal Concierge Desk',
    desc: 'Our Karachi documentation specialists pre-audit Saudi Umrah E-Visas (Nusuk), UAE tourist visas, Turkey & Azerbaijan filings, and UK/Schengen/Canada guidance.',
    image: '/images/visa-ready.jpg',
    to: '/visa-assistance',
    icon: ShieldCheck,
  },
];

const STANDARDS = [
  {
    num: '01',
    title: 'Authentic Brand Fidelity',
    detail: 'Every campaign we publish reflects real flight seats, verified hotels, and realistic PKR pricing.',
  },
  {
    num: '02',
    title: 'Multi-Generational Care',
    detail: 'We pace daily schedules thoughtfully for parents, young children, women, and first-time flyers.',
  },
  {
    num: '03',
    title: 'Direct Human Communication',
    detail: 'Speak directly to a Karachi advisor via WhatsApp +92 324 1282633 or any of our 3 booking desks.',
  },
  {
    num: '04',
    title: 'Always Ready for Growth',
    detail: 'One trusted agency for sacred obligations, romantic escapes, family reunions, and business travel.',
  },
];

export const AboutUsPage: React.FC = () => {
  return (
    <div className="overflow-x-clip">
      {/* 1. Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/karachi-coast.jpg"
          alt="Karachi Coastline & Arabian Sea"
          speed={0.18}
          className="absolute inset-0 h-full w-full opacity-40"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="About Us" darkOverlay />
          <div className="mt-10 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/35 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
                Rooted in PECHS, Shahra-e-Faisal, Karachi
              </span>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                One Stop For{' '}
                <span className="font-normal italic text-sunset-300">Your All Travel Needs.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-200/85">
                Exotic Travel &amp; Tours (@exotic_travelntours) was built around one simple belief:
                whether you are answering the sacred call to Makkah or boarding your dream honeymoon
                flight, every traveler deserves honesty, warmth, and effortless execution.
              </p>
            </div>
            <div className="rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-md lg:col-span-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND.logoPath}
                  alt="Exotic Travels Badge"
                  className="h-16 w-16 rounded-full bg-white p-1 ring-2 ring-sunset-400"
                />
                <div>
                  <p className="font-display text-2xl font-semibold text-white">
                    “Let&apos;s Go”
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-widest text-sunset-300">
                    Travel Like Never Before
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Agency Story & Brand Philosophy */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <ScrollReveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our Story & Philosophy"
              title="A Modern Travel Atelier With"
              italicWord="Old-Fashioned Trust"
            />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slateink-700">
              <p>
                Operating from the heart of Karachi at{' '}
                <strong className="text-navy-900">{BRAND.address.short}</strong>, Exotic Travel &amp;
                Tours connects families, solo pilgrims, honeymooners, and corporate groups to the
                world’s most meaningful destinations.
              </p>
              <p>
                Our Instagram community (
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-lagoon-700 underline decoration-sunset-400 underline-offset-4"
                >
                  {BRAND.instagramHandle}
                </a>
                ) and Facebook page showcase our active Umrah campaigns — from the{' '}
                <strong>15 Days Promo Saudia Umrah (Rs. 260,000/-)</strong> and{' '}
                <strong>New Year Mather Elite &amp; Elaf Quba Umrah (Rs. 325,000/-)</strong> to{' '}
                <strong>Ramadan, Rabi Ul Awwal, Moharram, and Hajj 2027</strong> — all delivered
                with transparent vouchers and personalized care.
              </p>
              <p>
                Beyond the Holy Cities, our concierge plans Maldives honeymoons, Türkiye multi-city
                holidays, Dubai &amp; Baku escapes, and Northern Pakistan expeditions departing right
                from Jinnah International Airport, Karachi.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
              >
                View Visual Journal <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 transition hover:border-lagoon-600 hover:text-lagoon-700"
              >
                Visit Our Karachi Office
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="lg:col-span-6">
            <CinemaVideoLoop
              videoSrc="/videos/city-lights.mp4"
              posterSrc="/images/dubai-night.jpg"
              locationTag="Exotic Travels World"
              label="From Karachi to Every Horizon"
            />
          </ScrollReveal>
        </div>
      </section>

      {/* 3. Three Dedicated Divisions */}
      <section className="bg-navy-950 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Our Three Core Divisions"
              title="Complete Expertise Across"
              italicWord="Every Kind of Travel"
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {DIVISIONS.map((div, i) => {
              const Icon = div.icon;
              return (
                <ScrollReveal key={div.title} delay={i * 0.08}>
                  <Tilt4DCard intensity={7} className="rounded-3xl">
                    <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04]">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={div.image}
                          alt={div.title}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                        <div className="absolute bottom-4 left-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-sunset-400 text-navy-950">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display text-3xl font-semibold text-white">{div.title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-sand-200/80">{div.desc}</p>
                        <Link
                          to={div.to}
                          className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sunset-400 hover:text-sunset-300"
                        >
                          Enter Division <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </Tilt4DCard>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Four Service Standards + Visual Gallery Strip */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="How We Serve You"
              title="Four Standards We"
              italicWord="Never Compromise"
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STANDARDS.map((std, idx) => (
              <ScrollReveal key={std.num} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-navy-900/10 bg-white p-6 shadow-depth-soft">
                  <span className="font-mono text-3xl font-bold text-sunset-400">{std.num}</span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-navy-900">
                    {std.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slateink-700">{std.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Wide Editorial Photo Gallery */}
          <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { src: '/images/madinah-green-dome.jpg', label: 'Sacred Journeys', span: 'lg:col-span-2 h-72' },
              { src: '/images/hunza-valley.jpg', label: 'Northern Peaks', span: 'h-72' },
              { src: '/images/maldives-pier.jpg', label: 'Island Escapes', span: 'h-72' },
              { src: '/images/istanbul-hagia.jpg', label: 'Türkiye Heritage', span: 'h-64' },
              { src: '/images/baku-caspian.jpg', label: 'Caspian Lights', span: 'h-64' },
              { src: '/images/dubai-burj.jpg', label: 'Global Skylines', span: 'lg:col-span-2 h-64' },
            ].map((img) => (
              <div
                key={img.src}
                className={`group relative overflow-hidden rounded-3xl bg-navy-950 ${img.span}`}
              >
                <img
                  src={img.src}
                  alt={img.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 rounded-full bg-navy-950/65 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                  {img.label}
                </span>
              </div>
            ))}
          </div>

          {/* Physical Office Callout */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-lagoon-500/25 bg-white p-8 shadow-depth-soft md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lagoon-600 text-white">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-3xl font-semibold text-navy-900">
                  Welcome to Our PECHS Karachi Headquarters
                </h3>
                <p className="mt-1 flex items-center gap-2 text-sm text-slateink-700">
                  <MapPin className="h-4 w-4 shrink-0 text-sunset-500" />
                  {BRAND.address.line1}, {BRAND.address.line2}, {BRAND.address.line3}
                </p>
              </div>
            </div>
            <Link
              to="/gallery"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
            >
              Explore Full Visual Journal <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Meet Your Travel Partners"
            title="Let's Craft Your Next"
            highlight="Unforgettable Chapter"
            description="Drop by Plot 10G, PECHS Block 6, Karachi or send us a quick inquiry today."
          />
        </div>
      </section>
    </div>
  );
};
