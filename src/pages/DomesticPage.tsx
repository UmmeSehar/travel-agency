import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Compass, MapPin, MessageCircle, Mountain, Sparkles } from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { CinemaVideoLoop } from '../components/motion/CinemaVideoLoop';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const REGIONAL_HIGHLIGHTS = [
  {
    name: 'Attabad Lake & Khunjerab',
    region: 'Upper Hunza, Gilgit-Baltistan',
    image: '/images/hunza-attabad.jpg',
    note: 'Glacial turquoise boating, Passu Cones 4x4 jeep tracks & Eagle’s Nest twilight.',
  },
  {
    name: 'Upper Kachura & Shigar',
    region: 'Skardu Valley',
    image: '/images/skardu-river.jpg',
    note: 'Mirror-still alpine waters, Shangrila Resort & ancient Baltit/Shigar heritage.',
  },
  {
    name: 'Saif-ul-Malook Lake',
    region: 'Naran & Kaghan Valley',
    image: '/images/saif-ul-malook.jpg',
    note: 'Legendary alpine reflection beneath towering Malika Parbat summit.',
  },
  {
    name: 'Karachi & Makran Coast',
    region: 'Thatta · Kund Malir · Hingol',
    image: '/images/karachi-sunset.jpg',
    note: 'Weekend departures right from our PECHS office down the Arabian Sea highway.',
  },
];

export const DomesticPage: React.FC = () => {
  const domesticPackages = TRAVEL_PACKAGES.filter((p) => p.category === 'domestic');

  return (
    <div className="overflow-x-clip">
      {/* 1. Majestic Northern Pakistan Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/hunza-valley.jpg"
          alt="Hunza Valley Pakistan"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-45"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Domestic & Regional Tours"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
                <Mountain className="h-3.5 w-3.5" />
                Let&apos;s Explore Home · Domestic &amp; Regional Tours
              </span>

              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                Majestic Pakistan,{' '}
                <span className="font-normal italic text-sunset-300">Effortlessly Planned.</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-200/85">
                From Karachi flights straight to Islamabad for Hunza, Skardu, Fairy Meadows, and Swat
                to peaceful weekend drives down the Makran Coastal Highway — experience Pakistan&apos;s
                grandest valleys with verified hotels and family-friendly pacing.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#domestic-packages"
                  className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
                >
                  View Northern &amp; Coastal Tours <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hi Exotic Travels! I want to inquire about your Domestic & Northern Pakistan tours from Karachi.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Northern Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CinemaVideoLoop
                videoSrc="/videos/mountain-aerial.mp4"
                posterSrc="/images/hunza-peaks.jpg"
                locationTag="Karakoram Peaks · 4D Aerial"
                label="Above the Clouds of Gilgit-Baltistan"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Visual Regional Highlights */}
      <section className="border-b border-navy-900/10 bg-sand-200/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Pakistan Visual Guide"
              title="Four Landscapes That"
              italicWord="Steal Your Breath"
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REGIONAL_HIGHLIGHTS.map((item, idx) => (
              <ScrollReveal key={item.name} delay={idx * 0.06}>
                <Tilt4DCard intensity={6} className="rounded-3xl">
                  <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft">
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-navy-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sunset-300 backdrop-blur-md">
                        {item.region}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-2xl font-semibold text-navy-900">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slateink-700">{item.note}</p>
                    </div>
                  </div>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Long-Form Domestic Packages */}
      <section id="domestic-packages" className="editorial-grain scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Verified Domestic Departures"
              title="Complete Itineraries From"
              italicWord="Karachi & Islamabad"
              subtitle="Every domestic tour lists hotel comfort, AC flights/coasters, meals, and local 4x4 jeep inclusions below its showcase photography."
            />
          </ScrollReveal>

          <div className="mt-14 space-y-14">
            {domesticPackages.map((pkg) => {
              const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);
              const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);

              return (
                <ScrollReveal key={pkg.slug}>
                  <article className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative min-h-[340px] bg-navy-950 lg:col-span-5">
                        <img
                          src={pkg.heroImage}
                          alt={pkg.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                        <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                          <span className="rounded-full bg-sunset-400 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                            {pkg.badge}
                          </span>
                          <span className="rounded-full bg-navy-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            {pkg.duration}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5">
                          <p className="flex items-center gap-1.5 text-xs uppercase tracking-widest text-lagoon-300">
                            <MapPin className="h-3.5 w-3.5" />
                            {pkg.destination}
                          </p>
                          <p className="mt-1 font-mono text-3xl font-bold text-sunset-300">
                            {pkg.price}
                          </p>
                          <p className="text-xs text-sand-200/85">{pkg.priceUnit}</p>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                        <h2 className="font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">
                          {pkg.title}
                        </h2>
                        <p className="mt-3 font-display text-xl italic text-lagoon-700">
                          {pkg.editorialQuote}
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-slateink-700">{pkg.summary}</p>

                        <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl bg-sand-100 p-4 sm:grid-cols-2">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                              Transport &amp; Flights
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-navy-900">
                              {pkg.airlineOrTransit}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                              Hotels &amp; Resorts
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-navy-900">
                              {pkg.accommodation}
                            </p>
                          </div>
                        </div>

                        <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {pkg.inclusions.map((inc) => (
                            <li
                              key={inc}
                              className="flex items-start gap-2 text-sm text-slateink-700"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-7 flex flex-wrap gap-3 border-t border-navy-900/10 pt-6">
                          <Link
                            to={inquiryUrl}
                            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                          >
                            Inquire About This Tour <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Departure Dates
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Day-by-Day Itinerary + Photo Gallery */}
                    <div className="border-t border-navy-900/10 bg-sand-50/90 p-6 sm:p-8 lg:p-10">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900">
                        <Compass className="h-5 w-5 text-sunset-500" />
                        Route &amp; Daily Highlights
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {pkg.itinerary.map((day) => (
                          <div
                            key={day.day}
                            className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                          >
                            <span className="inline-block rounded-full bg-navy-900 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sunset-300">
                              {day.day}
                            </span>
                            <h4 className="mt-2.5 text-base font-bold text-navy-900">{day.title}</h4>
                            <p className="mt-2 text-xs leading-relaxed text-slateink-700">
                              {day.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Karachi to the Karakoram & Arabian Sea"
            title="Breathe Crisp Mountain Air This"
            highlight="Season With Exotic Travels"
            description="Choose flight-inclusive comfort from Karachi or custom family dates — our Northern Pakistan desk handles flights, hotels, and jeeps end-to-end."
            defaultPackage="Hunza, Skardu & Fairy Meadows — 8-Day Northern Majesty"
            whatsappMessage="Hi Exotic Travels! Please share the next Northern Pakistan (Hunza / Skardu / Swat) departure schedule from Karachi."
          />
        </div>
      </section>
    </div>
  );
};
