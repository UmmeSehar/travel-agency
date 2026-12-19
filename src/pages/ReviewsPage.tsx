import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Quote, ShieldCheck, Star } from 'lucide-react';
import { TRAVELER_STORIES } from '../data/content';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const RATING_STATS = [
  { label: 'Written Inclusion Accuracy', score: '5.0', pct: 100 },
  { label: 'Visa & Nusuk Support', score: '4.9', pct: 98 },
  { label: 'Hotel & Transport Comfort', score: '4.9', pct: 96 },
  { label: 'WhatsApp & Office Responsiveness', score: '5.0', pct: 100 },
];

export const ReviewsPage: React.FC = () => {
  const [filterCat, setFilterCat] = useState<string>('All');

  const categories = [
    'All',
    'Umrah & Family',
    'Value Umrah',
    'Honeymoon & Romance',
    'International Group',
    'Domestic Northern',
  ];

  const visible =
    filterCat === 'All'
      ? TRAVELER_STORIES
      : TRAVELER_STORIES.filter((s) => s.category === filterCat);

  return (
    <div className="overflow-x-clip">
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/madinah-sunrise.jpg"
          alt="Traveler Stories"
          speed={0.16}
          priority
          className="absolute inset-0 h-full w-full opacity-35"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="Traveler Stories" parentLabel="Why Us" parentTo="/why-us" darkOverlay />
          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <Star className="h-3.5 w-3.5 fill-current" />
              Traveler Stories &amp; Client Reflections
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Journeys That Left{' '}
              <span className="font-normal italic text-sunset-300">Lasting Gratitude</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              From first-time Umrah families walking into our PECHS Karachi office to honeymoon
              couples and large friends&apos; group departures — hear how Exotic Travels turns
              complex travel plans into effortless memories.
            </p>
          </div>

          {/* Rating Breakdown Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-6 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4">
            {RATING_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-sand-200">{stat.label}</span>
                  <span className="font-mono font-bold text-sunset-300">{stat.score} ★</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-lagoon-400 to-sunset-400"
                    style={{ width: `${stat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Filterable Long-Form Traveler Stories */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCat(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filterCat === cat
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'border border-navy-900/12 bg-white text-slateink-700 hover:border-lagoon-600 hover:text-lagoon-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 space-y-8">
            {visible.map((story, idx) => (
              <ScrollReveal key={story.id} delay={idx * 0.05}>
                <Tilt4DCard intensity={4} glare={false} className="rounded-[2rem]">
                  <article className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft lg:grid-cols-12">
                    <div className="relative min-h-[260px] bg-navy-950 lg:col-span-4">
                      <img
                        src={story.image}
                        alt={story.travelerName}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                          <CheckCircle2 className="h-3 w-3" />
                          {story.verifiedLabel}
                        </span>
                        <p className="mt-2 font-display text-2xl font-semibold text-white">
                          {story.travelerName}
                        </p>
                        <p className="text-xs text-sand-200/80">
                          {story.originCity} · {story.travelDate}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1 text-sunset-400">
                            {Array.from({ length: story.rating }).map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                          <span className="rounded-full bg-sand-100 px-3.5 py-1 text-xs font-semibold text-navy-900">
                            {story.packageBooked}
                          </span>
                        </div>

                        <Quote className="mt-5 h-7 w-7 text-lagoon-500/35" />
                        <blockquote className="mt-1 font-display text-2xl font-medium italic leading-snug text-navy-900 sm:text-3xl">
                          “{story.quote}”
                        </blockquote>
                        <p className="mt-4 text-sm leading-relaxed text-slateink-700 sm:text-base">
                          {story.story}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-navy-900/10 pt-5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-lagoon-700">
                          <ShieldCheck className="h-4 w-4" />
                          {story.category}
                        </span>
                        <Link
                          to={getContactInquiryUrl(story.packageBooked, story.category)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                        >
                          Book Similar Package <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeading
              align="center"
              eyebrow="Your Story Could Be Next"
              title="Ready to Experience the"
              italicWord="Exotic Travels Difference?"
              subtitle="Join hundreds of Karachi pilgrims, families, and holidaymakers who plan with complete peace of mind."
            />
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Start Your Journey"
            title="Let Us Plan Your Own"
            highlight="Five-Star Experience"
            description="Message us directly on WhatsApp +92 324 1282633 or visit Plot 10G, PECHS Block 6, Karachi."
            whatsappMessage="Assalam-o-Alaikum! I read the traveler stories on your website and would like to plan a trip with Exotic Travels."
          />
        </div>
      </section>
    </div>
  );
};
