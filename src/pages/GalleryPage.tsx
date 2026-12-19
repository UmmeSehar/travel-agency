import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Expand, Sparkles, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/content';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { CinemaVideoLoop } from '../components/motion/CinemaVideoLoop';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const CATEGORIES = [
  'All',
  'Sacred Journeys',
  'Instagram Campaigns',
  'Islands & Romance',
  'Global Escapes',
  'Northern Pakistan',
] as const;

export const GalleryPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      selectedCat === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === selectedCat),
    [selectedCat]
  );

  const activeItem = activeIdx !== null ? filtered[activeIdx] : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIdx === null) return;
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') setActiveIdx((i) => ((i ?? 0) + 1) % filtered.length);
      if (e.key === 'ArrowLeft')
        setActiveIdx((i) => ((i ?? 0) - 1 + filtered.length) % filtered.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, filtered.length]);

  return (
    <div className="overflow-x-clip">
      {/* 1. Visual Journal Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/istanbul-bosphorus.jpg"
          alt="Istanbul Bosphorus Visual Journal"
          speed={0.16}
          priority
          className="absolute inset-0 h-full w-full opacity-38"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar currentLabel="Visual Journal & Gallery" darkOverlay />
          <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
                <Sparkles className="h-3.5 w-3.5" />
                Photography · Motion Loops · Authentic IG Creatives
              </span>
              <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
                The Exotic Travels{' '}
                <span className="font-normal italic text-sunset-300">Visual Journal</span>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand-200/85">
                Browse sacred moments in Makkah &amp; Madinah, verified Instagram campaign posters,
                overwater island sunsets, global skylines, and Pakistan&apos;s northern peaks in an
                interactive 3D photo grid.
              </p>
            </div>
            <div className="lg:col-span-5">
              <CinemaVideoLoop
                videoSrc="/videos/sunset-waves.mp4"
                posterSrc="/images/maldives-villas.jpg"
                locationTag="4D Motion Loop"
                label="Traveling in Living Color"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Filterable 3D Masonry Gallery Grid */}
      <section className="editorial-grain py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCat(cat);
                    setActiveIdx(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    selectedCat === cat
                      ? 'bg-navy-900 text-white shadow-md'
                      : 'border border-navy-900/12 bg-white text-slateink-700 hover:border-lagoon-600 hover:text-lagoon-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <p className="text-xs font-medium text-slateink-500">
              {filtered.length} curated visual frames · Click any frame to expand
            </p>
          </div>

          <div className="mt-10 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
            {filtered.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.03} className="break-inside-avoid">
                <Tilt4DCard intensity={6} className="rounded-3xl">
                  <div
                    onClick={() => setActiveIdx(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                    }}
                    className="group relative cursor-zoom-in overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-950 shadow-depth-soft"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        item.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                    <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-navy-950/60 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>

                    <div className="absolute left-4 top-4">
                      <span className="rounded-full bg-navy-950/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sunset-300 backdrop-blur-md">
                        {item.category}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4">
                      <p className="text-[11px] font-medium text-lagoon-300">{item.location}</p>
                      <h3 className="mt-0.5 font-display text-2xl font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs text-sand-200/80">{item.caption}</p>
                    </div>
                  </div>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Second 4D Motion Strip */}
          <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CinemaVideoLoop
              videoSrc="/videos/mountain-aerial.mp4"
              posterSrc="/images/hunza-attabad.jpg"
              locationTag="Northern Pakistan · 4D Aerial"
              label="Attabad & Karakoram Majesty"
            />
            <CinemaVideoLoop
              videoSrc="/videos/ocean-glide.mp4"
              posterSrc="/images/thailand-phiphi.jpg"
              locationTag="Island Horizons · 4D Motion"
              label="Turquoise Lagoons & Coastal Escapes"
            />
          </div>

          <div className="mt-16">
            <SectionHeading
              align="center"
              eyebrow="Follow Our Live Social Campaigns"
              title="More Daily Updates on"
              italicWord="@exotic_travelntours"
              subtitle="New Umrah promo dates, group flights, and Karachi office announcements drop weekly on Instagram and Facebook."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="https://www.instagram.com/exotic_travelntours?dmpr=NmI1dHhwNDlzZThk&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
              >
                Visit Instagram @exotic_travelntours <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/packages"
                className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 transition hover:border-lagoon-600 hover:text-lagoon-700"
              >
                Explore Live Packages Hub
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/92 p-4 backdrop-blur-lg"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-navy-900 shadow-depth-deep"
            >
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label="Close gallery preview"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/75 text-white backdrop-blur-md transition hover:bg-sunset-400 hover:text-navy-950"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-h-[65vh] overflow-hidden bg-navy-950 flex items-center justify-center">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[65vh] w-auto max-w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-sunset-400">
                    {activeItem.category} · {activeItem.location}
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-sand-200/80">{activeItem.caption}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((activeIdx - 1 + filtered.length) % filtered.length)
                    }
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Prev
                  </button>
                  {activeItem.routeLink && (
                    <Link
                      to={activeItem.routeLink}
                      onClick={() => setActiveIdx(null)}
                      className="rounded-full bg-sunset-400 px-5 py-2.5 text-xs font-bold text-navy-950 hover:bg-sunset-300"
                    >
                      Explore Route
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIdx((activeIdx + 1) % filtered.length)}
                    className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Step Inside the Frame"
            title="Turn Your Favorite Visual Into"
            highlight="Your Next Boarding Pass"
            description="Message our Karachi team on WhatsApp +92 324 1282633 or submit an online inquiry to get exact dates and pricing."
          />
        </div>
      </section>
    </div>
  );
};
