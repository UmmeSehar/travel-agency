import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, Gem, Heart, MessageCircle, Sparkles } from 'lucide-react';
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

const ROMANTIC_TOUCHES = [
  {
    title: 'Private Overwater & Cave Suites',
    desc: 'Handpicked honeymoon villas in the Maldives and carved-stone terrace suites in Cappadocia with sunset views.',
  },
  {
    title: 'Candlelit Dining & Scenic Cruises',
    desc: 'Reserved sunset beach dinners, Marina Dhow cruises in Dubai, and Bosphorus twilight yacht evenings.',
  },
  {
    title: 'Zero Logistics Stress',
    desc: 'Complete visa assistance, direct flight connections, private airport meet-and-greet, and surprise room decor.',
  },
  {
    title: 'Flexible Private Pacing',
    desc: 'Sleep in, linger over floating breakfasts, and customize private couple photo shoots at your own rhythm.',
  },
];

export const HoneymoonPage: React.FC = () => {
  const honeymoonPackages = TRAVEL_PACKAGES.filter((p) => p.category === 'honeymoon');

  return (
    <div className="overflow-x-clip">
      {/* 1. Romantic Cinema Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/maldives-villas.jpg"
          alt="Maldives Overwater Honeymoon Villas"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-45"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/35"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Honeymoon & Romance"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
                <Heart className="h-3.5 w-3.5 fill-current" />
                Honeymoon &amp; Romantic Getaways
              </span>

              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                Some Journeys Are Measured In Miles.{' '}
                <span className="font-normal italic text-sunset-300">
                  The Rarest Ones In Us.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-200/85">
                Celebrate your beginning across turquoise Maldives lagoons, sunrise balloons over
                Cappadocia’s fairy chimneys, and glowing evenings along the Caspian Sea — designed
                with private villa intimacy from departure to return.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#honeymoon-packages"
                  className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
                >
                  Explore Romantic Packages <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={buildWhatsAppUrl(
                    "Hi Exotic Travels! We're planning our honeymoon and would love romantic getaway options."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Romance Desk
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <CinemaVideoLoop
                videoSrc="/videos/ocean-glide.mp4"
                posterSrc="/images/maldives-sunset.jpg"
                locationTag="Maldives Atoll · 4D Preview"
                label="Wake Above Turquoise Water"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Romantic Touchpoints */}
      <section className="border-b border-navy-900/10 bg-sand-200/60 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {ROMANTIC_TOUCHES.map((item, idx) => (
            <ScrollReveal key={item.title} delay={idx * 0.06}>
              <div className="h-full rounded-3xl border border-navy-900/10 bg-white p-6 shadow-sm">
                <Gem className="h-5 w-5 text-sunset-500" />
                <h3 className="mt-3 font-display text-2xl font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slateink-700">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. Long-Form Detailed Honeymoon Packages */}
      <section id="honeymoon-packages" className="editorial-grain scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Curated Romantic Itineraries"
              title="Three Extraordinary Ways to"
              italicWord="Begin Forever"
              subtitle="Read full package details, day-by-day romantic pacing, and inclusions below — then click Inquire to have our Karachi concierge pre-select your exact getaway."
            />
          </ScrollReveal>

          <div className="mt-14 space-y-14">
            {honeymoonPackages.map((pkg) => {
              const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);
              const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);

              return (
                <ScrollReveal key={pkg.slug}>
                  <article className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Left Photography */}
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
                          <span className="rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                            {pkg.duration}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5">
                          <p className="text-xs uppercase tracking-widest text-lagoon-300">
                            {pkg.destination}
                          </p>
                          <p className="mt-1 font-mono text-3xl font-bold text-sunset-300">
                            {pkg.price}
                          </p>
                          <p className="text-xs text-sand-200/85">{pkg.priceUnit}</p>
                        </div>
                      </div>

                      {/* Right Editorial Content */}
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
                              Flights &amp; Transfers
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-navy-900">
                              {pkg.airlineOrTransit}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                              Romantic Stay
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-navy-900">
                              {pkg.accommodation}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6">
                          <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                            Curated Couple Inclusions
                          </p>
                          <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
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

                        <div className="mt-7 flex flex-wrap gap-3 border-t border-navy-900/10 pt-6">
                          <Link
                            to={inquiryUrl}
                            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                          >
                            Inquire About This Package <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Couple Quote
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Day-by-Day Romantic Itinerary + Gallery Below */}
                    <div className="border-t border-navy-900/10 bg-sand-50/90 p-6 sm:p-8 lg:p-10">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900">
                        <Sparkles className="h-5 w-5 text-sunset-500" />
                        Romantic Day-by-Day Itinerary
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {pkg.itinerary.map((day) => (
                          <div
                            key={day.day}
                            className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                          >
                            <span className="inline-flex items-center gap-1 rounded-full bg-navy-900 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sunset-300">
                              <Clock className="h-3 w-3" />
                              {day.day}
                            </span>
                            <h4 className="mt-2.5 text-base font-bold text-navy-900">{day.title}</h4>
                            <p className="text-xs font-medium text-lagoon-700">{day.location}</p>
                            <p className="mt-2 text-xs leading-relaxed text-slateink-700">
                              {day.description}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {pkg.gallery.map((img, idx) => (
                          <div
                            key={img + idx}
                            className="aspect-[16/10] overflow-hidden rounded-2xl bg-navy-950"
                          >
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
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Secondary Cinema Preview */}
          <div className="mt-16 grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-navy-950 p-6 text-white sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CinemaVideoLoop
                videoSrc="/videos/sunset-waves.mp4"
                posterSrc="/images/maldives-pier.jpg"
                locationTag="Golden Hour Romance"
                label="Private Transfers · Visa · Photography Spots"
              />
            </div>
            <div className="lg:col-span-5">
              <h3 className="font-display text-4xl font-semibold">
                Want a Tailor-Made Destination Honeymoon?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sand-200/80">
                Combine Dubai &amp; Maldives (5 + 4 Days), add Switzerland or Bali, or request
                Emirates Business Class seats. Our PECHS concierge will build a private couple
                itinerary around your wedding dates.
              </p>
              <Link
                to={getContactInquiryUrl('Honeymoon & Romantic Getaway', 'Honeymoon & Romance')}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunset-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-sunset-300"
              >
                Request Custom Couple Proposal <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Celebrate Your Forever"
            title="Let Us Design a Honeymoon That"
            highlight="Takes Your Breath Away"
            description="Share your travel window, departure city (Karachi, Lahore, or Islamabad), and budget — we will prepare a romantic itinerary within hours."
            defaultPackage="Maldives Overwater Sanctuary — 5-Day Romantic Escape"
            whatsappMessage="Hi Exotic Travels! We'd like to plan our honeymoon getaway. Please share customized couple options."
          />
        </div>
      </section>
    </div>
  );
};
