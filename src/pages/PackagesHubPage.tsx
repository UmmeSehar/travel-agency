import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';
import { PackageCategory } from '../types/travel';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  PackageCard3D,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const CATEGORY_TABS: { id: 'all' | PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Journeys' },
  { id: 'umrah', label: 'Umrah & Hajj' },
  { id: 'honeymoon', label: 'Honeymoon & Romance' },
  { id: 'seasonal-valentine', label: 'Seasonal & Valentine' },
  { id: 'international', label: 'International Escapes' },
  { id: 'domestic', label: 'Domestic & Northern' },
  { id: 'group-family', label: 'Group & Family' },
  { id: 'visa', label: 'Visa Assistance' },
];

export const PackagesHubPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | PackageCategory>('all');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const filteredPackages = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = TRAVEL_PACKAGES.filter((pkg) => {
      const catMatch = activeCategory === 'all' || pkg.category === activeCategory;
      const qMatch =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.accommodation.toLowerCase().includes(q) ||
        pkg.badge.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    return list;
  }, [activeCategory, query, sortBy]);

  return (
    <div className="overflow-x-clip">
      {/* 1. Master Directory Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/madinah-sunrise.jpg"
          alt="Master Packages Hub"
          speed={0.16}
          className="absolute inset-0 h-full w-full opacity-35"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="All Packages Hub" darkOverlay />
          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/35 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <Sparkles className="h-3.5 w-3.5" />
              Master Travel Directory · 8 Dedicated Routes
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Explore Every{' '}
              <span className="font-normal italic text-sunset-300">Package &amp; Escape</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              Click any package card to open its full long-form route with complete hotel details,
              room sharing tiers, day-by-day itineraries, photo galleries, and instant inquiry
              pre-fill.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter + Search Controls & Cards */}
      <section className="editorial-grain py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeCategory === tab.id
                    ? 'bg-navy-900 text-white shadow-md'
                    : 'border border-navy-900/12 bg-white text-slateink-700 hover:border-lagoon-600 hover:text-lagoon-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search + Sort Bar */}
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-navy-900/10 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slateink-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Saudia, Mather Elite, Maldives, Baku, Dubai, Hunza..."
                className="w-full rounded-full bg-sand-100 py-2.5 pl-11 pr-4 text-sm text-navy-900 outline-none ring-1 ring-transparent transition focus:bg-white focus:ring-lagoon-500"
              />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-slateink-500">
                Showing <strong className="text-navy-900">{filteredPackages.length}</strong>{' '}
                verified journeys
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                aria-label="Sort packages"
                className="rounded-full border border-navy-900/12 bg-sand-100 px-4 py-2.5 text-xs font-semibold text-navy-900 outline-none focus:border-lagoon-600"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Packages 3D Grid */}
          {filteredPackages.length === 0 ? (
            <div className="mt-12 rounded-3xl border border-navy-900/10 bg-white p-12 text-center">
              <p className="font-display text-3xl font-semibold text-navy-900">
                No exact match found — let us tailor it for you!
              </p>
              <p className="mt-2 text-sm text-slateink-700">
                Try clearing your search or ask our PECHS Karachi team for a custom quote.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-5 rounded-full bg-navy-900 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg, idx) => (
                <ScrollReveal key={pkg.slug} delay={idx * 0.04}>
                  <PackageCard3D pkg={pkg} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Quick Directory Into Every Specialized Division */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Dedicated Division Pages"
              title="Prefer to Browse by"
              italicWord="Specialized Collection?"
              subtitle="Jump directly into the full long-form editorial guide for your preferred travel category."
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Umrah & Hajj 2027', to: '/packages/umrah', meta: '6 Verified IG/FB Packages' },
              { label: 'Honeymoon & Romance', to: '/packages/honeymoon', meta: 'Maldives · Turkey · Baku' },
              { label: 'Seasonal & Valentine', to: '/packages/seasonal-valentine', meta: 'Valentine · Ramadan · New Year' },
              { label: 'International Escapes', to: '/packages/international', meta: 'Dubai · Baku · Türkiye · Asia' },
              { label: 'Domestic & Regional', to: '/packages/domestic', meta: 'Hunza · Skardu · Swat · Coast' },
              { label: 'Group & Family Tours', to: '/packages/group-family', meta: '6 to 60+ Pax Custom Blocks' },
              { label: 'Visa & Travel Desk', to: '/visa-assistance', meta: 'Saudi · UAE · Turkey · UK/EU' },
              { label: 'Contact & Inquiry Form', to: '/contact', meta: 'Pre-Filled + WhatsApp Desk' },
            ].map((route) => (
              <Link
                key={route.to}
                to={route.to}
                className="group flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-5 transition hover:border-sunset-400/50 hover:bg-white/[0.09]"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sunset-400">
                    {route.meta}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-white group-hover:text-sunset-300">
                    {route.label}
                  </h3>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lagoon-300">
                  Open Page <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="editorial-grain py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Bespoke Itinerary Desk"
            title="Didn't Find Your Exact Dates or"
            highlight="Preferred Hotel Tier?"
            description="We customize Umrah, Honeymoon, International, and Group tours daily. Share your dates and room preference — our Karachi team will send a tailored written quote."
          />
        </div>
      </section>
    </div>
  );
};
