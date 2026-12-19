import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle2, Flame, MessageCircle, Sparkles } from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const SEASONAL_CALENDAR = [
  {
    season: 'New Year & Winter Lights',
    highlight: 'New Year Umrah 2027 (Rs. 325k) + Baku Winter Lights & Snow Tour (Rs. 295k)',
    months: 'December – January',
    image: '/images/baku-city.jpg',
  },
  {
    season: "Valentine's & Romance Window",
    highlight: "Dubai Marina Dhow & Red Dune Safari + Maldives Overwater Valentine's Villa",
    months: 'February',
    image: '/images/dubai-skyline.jpg',
  },
  {
    season: 'Ramadan Spiritual Campaign',
    highlight: '4 Nights Makkah & 10 Nights Madinah Ramadan Umrah (From Rs. 399,999/-)',
    months: 'Ramadan / March',
    image: '/images/madinah-green-dome.jpg',
  },
  {
    season: 'Rabi Ul Awwal & Moharram Batches',
    highlight: '15-Day Rabi Ul Awwal (From Rs. 299k) & Moharram / Oct–Nov (From Rs. 260k)',
    months: 'Rolling Islamic Seasons',
    image: '/images/makkah-kaaba-2.jpg',
  },
];

export const SeasonalValentinePage: React.FC = () => {
  const seasonalPackages = TRAVEL_PACKAGES.filter(
    (p) =>
      p.category === 'seasonal-valentine' ||
      [
        'ramadan-umrah-spiritual-journey',
        'new-year-umrah-2027',
        'rabi-ul-awwal-umrah-2026',
        'moharram-umrah-emirates-gulf',
        'maldives-overwater-honeymoon',
      ].includes(p.slug)
  );

  return (
    <div className="overflow-x-clip">
      {/* 1. Seasonal Campaign Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/dubai-night.jpg"
          alt="Dubai Festive Skyline"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-45"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Seasonal & Valentine Campaigns"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <Flame className="h-3.5 w-3.5" />
              Inspired Directly by @exotic_travelntours Seasonal Campaigns
            </span>

            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Seasonal Campaigns &amp;{' '}
              <span className="font-normal italic text-sunset-300">
                Valentine&apos;s Specials
              </span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              Whether you are seeking the tranquil nights of Ramadan and New Year in the Holy Cities
              or planning an unforgettable Valentine&apos;s escape across Dubai, Baku, and the
              Maldives — unlock our limited-seat seasonal campaigns with complete itinerary clarity.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#campaign-lineup"
                className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
              >
                Explore Active Campaigns <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  "Hi Exotic Travels! Please share your latest Seasonal & Valentine campaign deals and promo seats."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Promo Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Annual Seasonal Calendar Strip */}
      <section className="border-b border-navy-900/10 bg-sand-200/65 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Annual Departure Calendar"
              title="Four Peak Moments to"
              italicWord="Travel With Exotic"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SEASONAL_CALENDAR.map((item, idx) => (
              <ScrollReveal key={item.season} delay={idx * 0.06}>
                <div className="group overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.season}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-3.5 top-3.5 rounded-full bg-navy-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sunset-300 backdrop-blur-md">
                      {item.months}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-2xl font-semibold text-navy-900">
                      {item.season}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slateink-700">{item.highlight}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Expanded Seasonal & Valentine Campaign Packages */}
      <section id="campaign-lineup" className="editorial-grain scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Expanded Seasonal & Valentine Itineraries"
              title="Limited-Seat Campaigns With"
              italicWord="Complete Details Below"
              subtitle="Inspired by our live Instagram announcements and elevated into full multi-day itineraries with direct pre-filled inquiry actions."
            />
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {seasonalPackages.map((pkg) => {
              const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);
              const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);

              return (
                <ScrollReveal key={pkg.slug}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    <div className="relative h-64 overflow-hidden bg-navy-950">
                      <img
                        src={pkg.heroImage}
                        alt={pkg.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                      <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                        <span className="rounded-full bg-sunset-400 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                          {pkg.badge}
                        </span>
                        <span className="rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                          {pkg.duration}
                        </span>
                      </div>
                      <div className="absolute bottom-5 left-5 right-5">
                        <p className="text-xs uppercase tracking-wider text-lagoon-300">
                          {pkg.destination}
                        </p>
                        <div className="mt-1 flex flex-wrap items-end justify-between gap-2">
                          <h2 className="font-display text-3xl font-semibold text-white">
                            {pkg.title}
                          </h2>
                          <span className="font-mono text-2xl font-bold text-sunset-300">
                            {pkg.price}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-6 sm:p-8">
                      <p className="text-sm leading-relaxed text-slateink-700">{pkg.summary}</p>

                      {/* Expanded Itinerary Preview */}
                      <div className="mt-6 space-y-2.5 rounded-2xl bg-sand-100 p-4">
                        <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy-900">
                          <Calendar className="h-3.5 w-3.5 text-lagoon-600" />
                          Expanded Day-by-Day Flow
                        </p>
                        {pkg.itinerary.map((day) => (
                          <div key={day.day} className="flex items-start gap-2.5 text-xs text-slateink-700">
                            <span className="shrink-0 font-mono font-bold text-lagoon-700">
                              {day.day}:
                            </span>
                            <span>
                              <strong className="text-navy-900">{day.title}</strong> — {day.location}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Inclusions */}
                      <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {pkg.inclusions.slice(0, 6).map((inc) => (
                          <li
                            key={inc}
                            className="flex items-start gap-2 text-xs text-slateink-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lagoon-600" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap gap-3 border-t border-navy-900/10 pt-6 mt-6">
                        <Link
                          to={inquiryUrl}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                        >
                          Inquire About This Campaign <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-500"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Gallery Row */}
          <div className="mt-14">
            <h3 className="font-display text-3xl font-semibold text-navy-900">
              Seasonal &amp; Valentine Visual Highlights
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                '/images/dubai-skyline.jpg',
                '/images/maldives-sunset.jpg',
                '/images/baku-flame.jpg',
                '/images/madinah-domes.jpg',
                '/images/makkah-kaaba-4.jpg',
                '/images/istanbul-maiden.jpg',
              ].map((src) => (
                <div
                  key={src}
                  className="aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950"
                >
                  <img
                    src={src}
                    alt="Seasonal destination highlight"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Limited Seasonal Allocations"
            title="Lock In Valentine or Holiday Promo"
            highlight="Seats Before They Fill"
            description="Tell us which campaign caught your eye and your preferred travel dates — we will confirm live seat & hotel availability immediately."
            defaultPackage="Valentine's Dubai — Luxury Marina, Desert & Dhow Dinner"
            whatsappMessage="Hi Exotic Travels! I want to check seats for your Seasonal / Valentine campaign packages."
          />
        </div>
      </section>
    </div>
  );
};
