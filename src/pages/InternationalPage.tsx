import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, MessageCircle, Plane } from 'lucide-react';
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

const CONCIERGE_REGIONS = [
  {
    region: 'United Kingdom & Schengen Europe',
    note: 'London, Paris, Switzerland, Italy & Spain group flight ticketing, hotel vouchers & visa documentation.',
    image: '/images/istanbul-bosphorus.jpg',
  },
  {
    region: 'USA & Canada',
    note: 'Dedicated North America flight fares, tour planning, and B1/B2 / visitor visa mock-interview guidance.',
    image: '/images/plane-tarmac.jpg',
  },
  {
    region: 'Oman, Qatar & Gulf Connect',
    note: 'Muscat Dhow cruises, Doha Museum of Islamic Art stopovers, and Oman/Qatar visa support from Karachi.',
    image: '/images/dubai-burj.jpg',
  },
];

export const InternationalPage: React.FC = () => {
  const internationalPackages = TRAVEL_PACKAGES.filter((p) => p.category === 'international');

  return (
    <div className="overflow-x-clip">
      {/* 1. International Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/cappadocia-balloons.jpg"
          alt="Cappadocia Hot Air Balloons Turkey"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-40"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="International Escapes"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
                <Globe2 className="h-3.5 w-3.5" />
                Let&apos;s Explore the World · Verified Group &amp; Private Departures
              </span>

              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                International{' '}
                <span className="font-normal italic text-sunset-300">Escapes</span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-200/85">
                From Dubai&apos;s desert skylines and Baku&apos;s Caspian elegance to Türkiye&apos;s
                historic minarets and Southeast Asia&apos;s crystalline islands — explore multi-day
                itineraries where flights, visas, 4★/5★ hotels, and guided tours come together
                seamlessly.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#international-tours"
                  className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
                >
                  View Multi-City Tours <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hi Exotic Travels! I would like to inquire about your upcoming International Escapes (Dubai, Baku, Turkey, Thailand/Malaysia/Singapore)."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp International Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CinemaVideoLoop
                videoSrc="/videos/city-lights.mp4"
                posterSrc="/images/dubai-night.jpg"
                locationTag="Global Skylines · 4D Motion"
                label="Next Stop: Anywhere You Dream"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Long-Form Multi-Destination Showcase */}
      <section id="international-tours" className="editorial-grain scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Signature Global Collections"
              title="Four Extraordinary International"
              italicWord="Departures From Pakistan"
              subtitle="Full itineraries below every showcase photo — review every destination stop, hotel tier, and inclusion before sending a pre-filled inquiry."
            />
          </ScrollReveal>

          <div className="mt-14 space-y-16">
            {internationalPackages.map((pkg) => {
              const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);
              const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);

              return (
                <ScrollReveal key={pkg.slug}>
                  <article className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    {/* Top Photo Collage Banner */}
                    <div className="grid grid-cols-1 md:grid-cols-12">
                      <div className="relative h-72 bg-navy-950 md:col-span-7 md:h-[380px]">
                        <img
                          src={pkg.heroImage}
                          alt={pkg.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-transparent to-transparent" />
                        <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                          <span className="rounded-full bg-sunset-400 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                            {pkg.badge}
                          </span>
                          <span className="rounded-full bg-navy-950/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            {pkg.duration}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5">
                          <p className="text-xs font-semibold uppercase tracking-widest text-lagoon-300">
                            {pkg.destination}
                          </p>
                          <h2 className="mt-1 font-display text-3xl font-semibold text-white sm:text-4xl">
                            {pkg.title}
                          </h2>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 bg-navy-950 md:col-span-5">
                        {pkg.gallery.slice(1, 4).map((img) => (
                          <div key={img} className="relative overflow-hidden first:col-span-2 first:h-48 h-44">
                            <img
                              src={img}
                              alt={pkg.title}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Detailed Story, Inclusions & Pre-Fill CTAs Below Photos */}
                    <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                      <div className="lg:col-span-7">
                        <blockquote className="font-display text-2xl italic text-lagoon-700">
                          {pkg.editorialQuote}
                        </blockquote>
                        <p className="mt-3 text-base leading-relaxed text-slateink-700">{pkg.summary}</p>

                        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-sand-100 p-4 sm:grid-cols-2">
                          <div className="flex items-start gap-2.5">
                            <Plane className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                                Air &amp; Transit
                              </p>
                              <p className="text-sm font-semibold text-navy-900">
                                {pkg.airlineOrTransit}
                              </p>
                            </div>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                              Accommodations
                            </p>
                            <p className="text-sm font-semibold text-navy-900">{pkg.accommodation}</p>
                          </div>
                        </div>

                        <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
                      </div>

                      {/* Right Itinerary + Pricing Box */}
                      <div className="flex flex-col justify-between rounded-3xl border border-navy-900/10 bg-sand-50 p-6 lg:col-span-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-lagoon-700">
                            Starting Package Rate
                          </p>
                          <p className="mt-1 font-mono text-3xl font-bold text-navy-900">
                            {pkg.price}
                          </p>
                          <p className="text-xs text-slateink-500">{pkg.priceUnit}</p>

                          <div className="mt-5 space-y-3 border-t border-navy-900/10 pt-5">
                            <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              Itinerary Snapshot
                            </p>
                            {pkg.itinerary.map((day) => (
                              <div key={day.day} className="text-xs leading-relaxed">
                                <span className="font-mono font-bold text-sunset-500">
                                  {day.day}:
                                </span>{' '}
                                <strong className="text-navy-900">{day.title}</strong>
                                <p className="text-slateink-700">{day.description}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-2.5 border-t border-navy-900/10 pt-5">
                          <Link
                            to={inquiryUrl}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                          >
                            Inquire About This Package <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Live Group Dates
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

      {/* 3. Worldwide Flight & Concierge Extensions (Mirroring IG/FB Tags: UK, USA, Europe, Canada, Oman, Qatar) */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Extended Worldwide Concierge"
              title="Flying to Europe, UK, Canada,"
              italicWord="USA, Oman or Qatar?"
              subtitle="Complementing our scheduled group departures, Exotic Travel & Tours arranges competitive airline tickets, tour vouchers, and end-to-end visa consultancy across these destinations."
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONCIERGE_REGIONS.map((item, idx) => (
              <ScrollReveal key={item.region} delay={idx * 0.07}>
                <Tilt4DCard intensity={6} className="rounded-3xl">
                  <div className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.04]">
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.region}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {item.region}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-sand-200/80">{item.note}</p>
                      <Link
                        to={getContactInquiryUrl(item.region, 'International Escapes')}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sunset-400 hover:text-sunset-300"
                      >
                        Request Custom Quote <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-grain py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Let's Explore Beyond Borders"
            title="Your International Adventure"
            highlight="Starts Right Here"
            description="Pick your dream country and preferred month — our Karachi team will share live group seats, hotel choices, and exact visa timelines."
            defaultPackage="Baku & Azerbaijan Explorer — 6 Days of Caspian Splendor"
            whatsappMessage="Hi Exotic Travels! Please share your next International Escapes departures and visa requirements."
          />
        </div>
      </section>
    </div>
  );
};
