import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Award,
  ChevronDown,
  Compass,
  FileCheck2,
  Globe2,
  Heart,
  MapPin,
  MessageCircle,
  PhoneCall,
  Plane,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { TRAVEL_PACKAGES } from '../data/packages';
import { HOME_FAQS, TRAVELER_STORIES } from '../data/content';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { CinemaVideoLoop } from '../components/motion/CinemaVideoLoop';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  InquiryBanner,
  PackageCard3D,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const TRAVEL_DIVISIONS = [
  {
    title: 'Umrah & Hajj 2027',
    kicker: 'Answer the Call With Grace',
    desc: 'Ramadan, New Year Mather Elite & Elaf Quba, Saudia 15-Day Promo, Rabi Ul Awwal, Moharram & Hajj 2027 bookings.',
    image: '/images/madinah-sunrise.jpg',
    to: '/packages/umrah',
    tag: 'From Rs. 260,000/-',
  },
  {
    title: 'Honeymoon & Romance',
    kicker: 'Memories Made Together',
    desc: 'Maldives overwater villas, Istanbul & Cappadocia fairytales, and Caspian sunset escapes tailored for couples.',
    image: '/images/maldives-villas.jpg',
    to: '/packages/honeymoon',
    tag: 'Private Luxury',
  },
  {
    title: 'Seasonal & Valentine',
    kicker: 'Festive Campaigns',
    desc: 'Valentine’s Dubai Dhow & Maldives packages alongside Ramadan and New Year departure calendars.',
    image: '/images/dubai-skyline.jpg',
    to: '/packages/seasonal-valentine',
    tag: 'Limited Seats',
  },
  {
    title: 'International Escapes',
    kicker: "Let's Explore the World",
    desc: 'Dubai & Abu Dhabi, Baku & Gabala, Turkey 3-City Grand Tour, and Thailand–Malaysia–Singapore.',
    image: '/images/cappadocia-balloons.jpg',
    to: '/packages/international',
    tag: '4★ & 5★ Stays',
  },
  {
    title: 'Domestic & Northern',
    kicker: 'Majestic Pakistan',
    desc: '8-Day Hunza, Skardu & Fairy Meadows, 5-Day Swat & Malam Jabba, and Kund Malir coastal weekends.',
    image: '/images/hunza-attabad.jpg',
    to: '/packages/domestic',
    tag: 'Karachi Departures',
  },
  {
    title: 'Visa & Travel Desk',
    kicker: 'Fast-Track Documentation',
    desc: 'Saudi Umrah E-Visa Nusuk compliance, UAE 30/60-day visas, Turkey, Azerbaijan & UK/Schengen guidance.',
    image: '/images/visa-passports.jpg',
    to: '/visa-assistance',
    tag: '3–7 Day E-Visa',
  },
];

const TICKER_ITEMS = [
  'VERIFIED IG DEAL: 15 DAYS PROMO UMRAH BY SAUDIA — RS. 260,000/-',
  'NEW YEAR UMRAH 2027 — MATHER ELITE MAKKAH & ELAF QUBA MADINAH — RS. 325,000/-',
  'RAMADAN UMRAH — 4N MAKKAH & 10N MADINAH — RS. 399,999/-',
  'HAJJ 2027 ADVANCE BOOKINGS OPEN',
  'VALENTINE MALDIVES & DUBAI SPECIALS NOW OPEN',
  'WHATSAPP DIRECT DESK: +92 324 1282633',
];

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const [faqFilter, setFaqFilter] = useState<string>('All');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const featuredPackages = TRAVEL_PACKAGES.filter((p) =>
    [
      'promo-15-days-umrah-saudia',
      'new-year-umrah-2027',
      'ramadan-umrah-spiritual-journey',
      'maldives-overwater-honeymoon',
      'baku-azerbaijan-gabala-escape',
      'hunza-skardu-fairy-meadows-expedition',
    ].includes(p.slug)
  );

  const filteredFaqs =
    faqFilter === 'All' ? HOME_FAQS : HOME_FAQS.filter((f) => f.category === faqFilter);

  return (
    <div className="overflow-x-clip">
      {/* ================================================================= */}
      {/* 1. FULLSCREEN 4D/3D VIDEO + LAYERED PARALLAX HERO                 */}
      {/* ================================================================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-[94vh] items-center overflow-hidden bg-navy-950 pt-28 pb-20 text-white"
      >
        {/* Scroll-Parallax Video & Depth Backdrop */}
        <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/plane-sunset.jpg"
            className="h-full w-full object-cover opacity-55"
          >
            <source src="/videos/hero-arrival.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/85 via-navy-950/60 to-navy-950" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(245,167,66,0.22),transparent_48%)]" />
        </motion.div>

        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Editorial Statement */}
          <motion.div style={{ y: contentY, opacity: heroOpacity }} className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-sunset-400/40 bg-navy-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {BRAND.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-tight text-sand-50 sm:text-6xl lg:text-[5rem]"
            >
              Travel Like <span className="font-normal italic text-sunset-300">Never Before.</span>
              <span className="mt-2 block text-3xl font-normal italic text-lagoon-400 sm:text-4xl">
                Sacred Calls. Exotic Horizons.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.22 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-sand-200/85 sm:text-lg"
            >
              From verified <strong className="text-white">15-Day Saudia &amp; New Year Umrah packages</strong>{' '}
              and <strong className="text-white">Hajj 2027 guidance</strong> to Maldives honeymoons, Dubai,
              Baku, Türkiye, and Hunza expeditions — orchestrated with warmth from our PECHS Karachi
              headquarters.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Link
                to="/packages"
                className="inline-flex items-center gap-2.5 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold tracking-wide text-navy-950 shadow-amber-glow transition hover:-translate-y-0.5 hover:bg-sunset-300"
              >
                Explore Live Deals
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {BRAND.primaryWhatsAppDisplay}
              </a>

              <Link
                to={getContactInquiryUrl()}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/20"
              >
                Plan Custom Trip
              </Link>
            </motion.div>

            {/* Trust Micro-Row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs text-sand-200/80">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sunset-400" />
                Verified Instagram &amp; Facebook Offers
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-lagoon-400" />
                Plot 10G, PECHS Block 6, Karachi
              </span>
              <span className="inline-flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-sunset-400" />
                3 Official Booking Lines
              </span>
            </div>
          </motion.div>

          {/* Right 4D Layered Floating Deal Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.25 }}
            className="relative lg:col-span-5"
          >
            <Tilt4DCard intensity={10} className="rounded-[2rem]">
              <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-navy-900/65 p-3 shadow-depth-deep backdrop-blur-xl">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]">
                  <img
                    src="/images/makkah-kaaba-1.jpg"
                    alt="Makkah Kaaba Umrah Departure"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-sunset-400 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                    Featured IG Deal
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-xs font-semibold uppercase tracking-widest text-lagoon-300">
                      15 Days Promo · Saudia Airlines
                    </p>
                    <h2 className="mt-1 font-display text-3xl font-semibold text-white">
                      Umrah by Saudia Airlines
                    </h2>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-2xl font-bold text-sunset-300">
                        Rs. 260,000/-
                      </span>
                      <Link
                        to="/packages/umrah"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white hover:text-navy-950"
                      >
                        View Package <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Secondary Stacked Highlight */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <Link
                    to="/packages/seasonal-valentine"
                    className="group rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-sunset-400/50 hover:bg-white/10"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest text-sunset-400">
                      Ramadan Special
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      4N Makkah · 10N Madinah
                    </p>
                    <p className="mt-1 font-mono text-sm text-sand-200">Rs. 399,999/-</p>
                  </Link>
                  <Link
                    to="/packages/honeymoon"
                    className="group rounded-2xl border border-white/10 bg-white/5 p-3.5 transition hover:border-lagoon-400/50 hover:bg-white/10"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest text-lagoon-300">
                      Romantic Escape
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Maldives Overwater
                    </p>
                    <p className="mt-1 text-xs text-sand-200/80">5 Days · Private Villa</p>
                  </Link>
                </div>
              </div>
            </Tilt4DCard>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 2. LIVE DEPARTURE MARQUEE RIBBON                                  */}
      {/* ================================================================= */}
      <div className="overflow-hidden border-y border-sunset-400/20 bg-navy-900 py-3.5 text-sand-100">
        <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((text, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-sand-100/90"
            >
              <Plane className="h-3.5 w-3.5 text-sunset-400" />
              {text}
            </span>
          ))}
        </div>
      </div>

      {/* ================================================================= */}
      {/* 3. FEATURED INSTAGRAM-INSPIRED DEALS (4D INTERACTIVE CARDS)       */}
      {/* ================================================================= */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Verified Offers & Featured Departures"
                title="Journeys Travelers Are"
                italicWord="Booking Right Now"
                subtitle="Directly mirrored from our @exotic_travelntours campaigns alongside Exotic Travels’ signature international, honeymoon, and northern Pakistan departures."
              />
              <Link
                to="/packages"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 shadow-sm transition hover:border-lagoon-600 hover:bg-lagoon-600 hover:text-white"
              >
                Browse All Packages Hub
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredPackages.map((pkg, idx) => (
              <ScrollReveal key={pkg.slug} delay={idx * 0.06}>
                <PackageCard3D pkg={pkg} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 4. 4D MOTION TRAVEL CINEMA SHOWCASE STRIP                         */}
      {/* ================================================================= */}
      <section className="cinema-radial py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                dark
                eyebrow="4D Motion Travel Showcase"
                title="Feel the Horizon"
                italicWord="Before You Pack"
                subtitle="Immerse yourself in looping travel motion — departures above golden clouds, turquoise island lagoons, and snow-draped Karakoram valleys."
              />
              <Link
                to="/gallery"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-md transition hover:bg-sunset-400 hover:text-navy-950"
              >
                Open Visual Journal
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            <div className="flex flex-col">
              <CinemaVideoLoop
                videoSrc="/videos/ocean-glide.mp4"
                posterSrc="/images/maldives-villas.jpg"
                locationTag="Indian Ocean · Island Escape"
                label="Turquoise Tides & Honeymoon Lagoons"
              />
              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <p className="text-xs text-sand-200/75">5 Days / 4 Nights · Private Maldives Villa</p>
                <Link
                  to="/packages/honeymoon"
                  className="text-xs font-semibold text-sunset-400 hover:text-sunset-300"
                >
                  Explore Honeymoon →
                </Link>
              </div>
            </div>

            <div className="flex flex-col">
              <CinemaVideoLoop
                videoSrc="/videos/mountain-aerial.mp4"
                posterSrc="/images/cappadocia-balloons.jpg"
                locationTag="Türkiye · Cappadocia Dawn"
                label="Hot Air Balloons & Scenic Road Trips"
              />
              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <p className="text-xs text-sand-200/75">7–8 Days · Istanbul, Cappadocia &amp; Antalya</p>
                <Link
                  to="/packages/international"
                  className="text-xs font-semibold text-sunset-400 hover:text-sunset-300"
                >
                  Explore Türkiye →
                </Link>
              </div>
            </div>

            <div className="flex flex-col">
              <CinemaVideoLoop
                videoSrc="/videos/sunset-waves.mp4"
                posterSrc="/images/plane-sunset.jpg"
                locationTag="Global Departures · 24/7 Desk"
                label="Scenic Sunsets & Coastal Horizons"
              />
              <div className="mt-4 flex items-center justify-between gap-2 px-1">
                <p className="text-xs text-sand-200/75">Baku · Dubai · Northern Pakistan · Asia</p>
                <Link
                  to="/gallery"
                  className="text-xs font-semibold text-sunset-400 hover:text-sunset-300"
                >
                  Open Visual Journal →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5. SIX DEDICATED TRAVEL WORLDS (IMAGE-FIRST 4D GRID)              */}
      {/* ================================================================= */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="One Stop For All Your Travel Needs"
              title="Six Dedicated Worlds,"
              italicWord="One Trusted Karachi Team"
              subtitle="Every division opens its own in-depth editorial route with transparent itineraries, hotel details, and instant inquiry pre-fill."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TRAVEL_DIVISIONS.map((div, i) => (
              <ScrollReveal key={div.to} delay={i * 0.06}>
                <Tilt4DCard intensity={7} className="rounded-3xl">
                  <Link
                    to={div.to}
                    className="group relative flex h-80 flex-col justify-end overflow-hidden rounded-3xl border border-navy-900/10 bg-navy-950 p-6 shadow-depth-soft transition hover:shadow-depth-deep"
                  >
                    <img
                      src={div.image}
                      alt={div.title}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/95 via-navy-950/45 to-navy-950/15" />

                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="rounded-full border border-white/20 bg-navy-950/60 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-sunset-300 backdrop-blur-md">
                        {div.tag}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lagoon-300">
                        {div.kicker}
                      </p>
                      <h3 className="mt-1 font-display text-3xl font-semibold text-white transition group-hover:text-sunset-300">
                        {div.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-sand-200/85">{div.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sunset-400">
                        Explore Route <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. EDITORIAL SPLIT: WHY TRAVEL WITH EXOTIC TRAVELS               */}
      {/* ================================================================= */}
      <section className="bg-navy-900 py-20 text-white lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading
              dark
              eyebrow="Why Families Trust Exotic Travels"
              title="Built on Clarity,"
              italicWord="Rooted in Karachi"
              subtitle="We publish the exact hotel names, flight carriers, and sharing tiers upfront — backed by a real office off Shahra-e-Faisal you can walk into anytime."
            />
            <div className="mt-8 space-y-4">
              {[
                {
                  icon: FileCheck2,
                  title: 'Nusuk & E-Visa Pre-Audit',
                  text: 'Meningitis ACYW, Polio OPV, passport validity & Nusuk BRN checked before submission.',
                },
                {
                  icon: Award,
                  title: 'Verified Hotels & Carriers',
                  text: 'Saudia Airlines, Emirates, Mather Elite Makkah, Elaf Quba, Funduq Bilal & Burj Muwaddah.',
                },
                {
                  icon: Globe2,
                  title: 'One-Stop Global & Domestic Desk',
                  text: 'From Umrah & Hajj 2027 to Maldives, Baku, Dubai, Turkey, Hunza & UAE/UK visas.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sunset-400/15 text-sunset-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm text-sand-200/75">{item.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/why-us"
                className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-sunset-300"
              >
                Read Why Travel With Us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/10"
              >
                Our Story &amp; Office
              </Link>
            </div>
          </div>

          {/* Right Layered 3D Photo Stack */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <ParallaxMedia
              src="/images/madinah-domes.jpg"
              alt="Madinah Domes"
              speed={0.14}
              className="col-span-2 h-64 rounded-3xl sm:h-80"
              overlayClassName="bg-gradient-to-t from-navy-950/70 via-transparent to-transparent"
            />
            <ParallaxMedia
              src="/images/karachi-coast.jpg"
              alt="Karachi Coastline"
              speed={0.12}
              className="h-56 rounded-3xl"
              overlayClassName="bg-gradient-to-t from-navy-950/75 via-transparent to-transparent"
            />
            <div className="flex flex-col justify-between rounded-3xl border border-sunset-400/25 bg-gradient-to-br from-navy-800 to-navy-950 p-6">
              <Compass className="h-8 w-8 text-sunset-400" />
              <div>
                <p className="font-mono text-3xl font-bold text-sunset-300">4 Room Tiers</p>
                <p className="mt-1 text-xs uppercase tracking-widest text-lagoon-300">
                  Sharing · Quad · Triple · Double
                </p>
                <p className="mt-2 text-xs leading-relaxed text-sand-200/80">
                  Tailored pricing for solo pilgrims, couples, and multi-generational families.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. TRAVELER STORIES PREVIEW                                       */}
      {/* ================================================================= */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow="Traveler Voices"
                title="Journeys Remembered With"
                italicWord="Warmth & Trust"
                subtitle="Real experiences from Karachi pilgrims, honeymoon couples, and group travelers who booked with Exotic Travels."
              />
              <Link
                to="/reviews"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-navy-900/15 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-900 transition hover:border-lagoon-600 hover:text-lagoon-700"
              >
                All Traveler Stories <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRAVELER_STORIES.slice(0, 3).map((st, idx) => (
              <ScrollReveal key={st.id} delay={idx * 0.08}>
                <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={st.image}
                      alt={st.packageBooked}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-navy-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sunset-300 backdrop-blur-md">
                      {st.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1 text-sunset-400">
                      {Array.from({ length: st.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <blockquote className="mt-3 font-display text-xl font-medium italic leading-snug text-navy-900">
                      “{st.quote}”
                    </blockquote>
                    <div className="mt-auto border-t border-navy-900/8 pt-4 mt-5">
                      <p className="text-sm font-bold text-navy-900">{st.travelerName}</p>
                      <p className="text-xs text-lagoon-700">{st.packageBooked}</p>
                      <p className="mt-1 text-[11px] text-slateink-500">{st.originCity}</p>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. EMBEDDED INTERACTIVE FAQ ACCORDION (NOT IN HEADER!)            */}
      {/* ================================================================= */}
      <section className="border-t border-navy-900/10 bg-sand-200/70 py-20 lg:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              align="center"
              eyebrow="Traveler Questions Answered"
              title="Frequently Asked"
              italicWord="Questions"
              subtitle="Everything you need to know about Umrah tiers, visas, custom trips, and visiting our PECHS Karachi office — right here without hunting across pages."
            />
          </ScrollReveal>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {['All', 'Umrah & Hajj', 'Bookings & Pricing', 'Visas & Documents', 'Office & Support'].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFaqFilter(cat);
                    setOpenFaqIdx(0);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    faqFilter === cat
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'border border-navy-900/12 bg-white text-slateink-700 hover:border-lagoon-600 hover:text-lagoon-700'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          {/* Accordion Items */}
          <div className="mt-8 space-y-3">
            {filteredFaqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <ScrollReveal key={faq.question} delay={idx * 0.04}>
                  <div className="overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm transition hover:border-lagoon-500/40">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-lagoon-600">
                          {faq.category}
                        </span>
                        <h3 className="mt-1 text-base font-semibold text-navy-900 sm:text-lg">
                          {faq.question}
                        </h3>
                      </div>
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                          isOpen ? 'rotate-180 bg-navy-900 text-white' : 'bg-sand-100 text-navy-900'
                        }`}
                      >
                        <ChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="border-t border-navy-900/8 px-6 py-5 text-sm leading-relaxed text-slateink-700 sm:text-base">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-slateink-700">
              Have a question specific to your travel dates or family group?{' '}
              <Link
                to={getContactInquiryUrl()}
                className="font-semibold text-lagoon-700 underline decoration-sunset-400 decoration-2 underline-offset-4 hover:text-navy-900"
              >
                Send a direct inquiry
              </Link>{' '}
              or message WhatsApp {BRAND.primaryWhatsAppDisplay}.
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 9. HIGH-CONVERSION INQUIRY CTA                                    */}
      {/* ================================================================= */}
      <section className="editorial-grain py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="Let's Go — Your Journey Begins Here"
            title="Ready to Reserve Your Seat or"
            highlight="Design a Custom Itinerary?"
            description="Visit our PECHS Block 6 office in Karachi, call any of our three booking desks, or fill out our quick inquiry form with your preferred package pre-selected."
          />
        </div>
      </section>
    </div>
  );
};
