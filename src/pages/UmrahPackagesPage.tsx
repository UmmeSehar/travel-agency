import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FileCheck2,
  Hotel,
  MapPin,
  MessageCircle,
  MoonStar,
  Plane,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { TRAVEL_PACKAGES } from '../data/packages';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../data/brand';
import { Tilt4DCard } from '../components/motion/Tilt4DCard';
import { ParallaxMedia } from '../components/motion/ParallaxMedia';
import { ScrollReveal } from '../components/motion/ScrollReveal';
import {
  BreadcrumbBar,
  InquiryBanner,
  SectionHeading,
} from '../components/motion/EditorialPrimitives';

const ZIYARAT_SITES = [
  {
    city: 'Makkah Mukarramah',
    sites: 'Jabal Al-Noor (Cave Hira), Jabal Thawr, Mina, Muzdalifah, Jabal-e-Rehmat (Arafat), Jannat Al-Mualla & Birthplace of the Prophet (PBUH)',
    image: '/images/makkah-kaaba-1.jpg',
  },
  {
    city: 'Madinah Munawwarah',
    sites: 'Masjid Quba, Mount Uhud & Shuhada-e-Uhud, Masjid Qiblatain, Sab’a Masajid (Khandaq), Date Gardens & historic markets',
    image: '/images/madinah-sunrise.jpg',
  },
  {
    city: 'Taif & Badr Extensions',
    sites: 'Available on our 15-Day & 20-Day group itineraries — Shafa Mountain cable car, Masjid Abdullah bin Abbas (RA), and historic Badr site',
    image: '/images/madinah-green-dome.jpg',
  },
];

const NUSUK_CHECKLIST = [
  'Machine-readable passport with at least 6 months validity from travel date',
  '2 recent white-background studio photographs (3.5 × 4.5 cm)',
  'CNIC / B-Form copy for adult & minor verification',
  'Mandatory Meningitis ACYW-135 & Polio OPV vaccination certificates',
  'Nusuk-approved hotel booking reference (BRN) — handled directly by Exotic Travels',
];

export const UmrahPackagesPage: React.FC = () => {
  const umrahPackages = TRAVEL_PACKAGES.filter(
    (p) => p.category === 'umrah' || p.slug === 'group-umrah-15-days-airline'
  );

  return (
    <div className="overflow-x-clip">
      {/* 1. Sacred Editorial Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/makkah-kaaba-1.jpg"
          alt="Holy Kaaba in Makkah Mukarramah"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-40"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/80 to-navy-950/45"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Umrah Packages"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <MoonStar className="h-3.5 w-3.5" />
              Answer the Call With Grace · Verified Instagram &amp; Facebook Departures
            </span>

            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Umrah &amp; Hajj{' '}
              <span className="font-normal italic text-sunset-300">Sacred Journeys</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              Let Exotic Travel &amp; Tours handle every flight, fast-track E-Visa, handpicked Makkah
              &amp; Madinah hotel, and air-conditioned transfer while your heart remains completely
              at peace in prayer.
            </p>

            <blockquote className="mt-6 border-l-2 border-sunset-400 pl-5 font-display text-2xl italic text-sunset-200">
              “Your Sacred Journey, Our Trusted Guidance.”
            </blockquote>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#verified-umrah-deals"
                className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
              >
                View All Verified Umrah Deals
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum Exotic Travels! I would like details on your upcoming Umrah & Hajj packages.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Umrah Desk
              </a>
            </div>
          </div>

          {/* Quick Verified Pricing Ribbon */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-3xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md md:grid-cols-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-lagoon-300">
                Saudia 15-Day Promo
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white">Rs. 260,000/-</p>
              <p className="text-xs text-sand-200/70">Funduq Bilal 3★ &amp; Burj Muwaddah</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sunset-300">
                New Year 2027 (15 Days)
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white">Rs. 325,000/-</p>
              <p className="text-xs text-sand-200/70">Mather Elite &amp; Elaf Quba</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-lagoon-300">
                Rabi Ul Awwal (15 Days)
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white">Rs. 299,000/-</p>
              <p className="text-xs text-sand-200/70">Quad / Triple 327k / Double 369k</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-sunset-300">
                Ramadan Umrah
              </p>
              <p className="mt-1 font-mono text-2xl font-bold text-white">Rs. 399,999/-</p>
              <p className="text-xs text-sand-200/70">4N Makkah · 10N Madinah</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Full Detailed Long-Form Breakdown of EVERY Verified Umrah & Hajj Package */}
      <section id="verified-umrah-deals" className="editorial-grain scroll-mt-24 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Real Instagram & Facebook Departures"
              title="Every Umrah Tier"
              italicWord="Explained in Full Detail"
              subtitle="Exact hotels, airlines, room sharing tiers, day-by-day pacing, and direct pre-filled inquiry buttons — no guesswork."
            />
          </ScrollReveal>

          <div className="mt-14 space-y-16">
            {umrahPackages.map((pkg, index) => {
              const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);
              const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);

              return (
                <ScrollReveal key={pkg.slug} delay={0.05}>
                  <article className="overflow-hidden rounded-[2rem] border border-navy-900/10 bg-white shadow-depth-soft">
                    {/* Photo-First Split Showcase */}
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      <div className="relative min-h-[320px] bg-navy-950 lg:col-span-5">
                        <img
                          src={pkg.heroImage}
                          alt={pkg.title}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
                        <div className="absolute left-5 right-5 top-5 flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full bg-sunset-400 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">
                            {pkg.badge}
                          </span>
                          <span className="rounded-full bg-navy-950/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                            {pkg.duration}
                          </span>
                        </div>
                        <div className="absolute bottom-5 left-5 right-5">
                          <p className="font-mono text-3xl font-bold text-sunset-300">{pkg.price}</p>
                          <p className="mt-1 text-xs text-sand-200/85">{pkg.priceUnit}</p>
                          <p className="mt-2 text-[11px] text-lagoon-300">{pkg.sourceNote}</p>
                        </div>
                      </div>

                      <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lagoon-700">
                          <span>Package 0{index + 1}</span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-sunset-500" />
                            {pkg.destination}
                          </span>
                        </div>

                        <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-navy-900 sm:text-4xl">
                          {pkg.title}
                        </h2>
                        <p className="mt-2 text-sm font-medium text-lagoon-700">{pkg.subtitle}</p>
                        <p className="mt-4 text-base leading-relaxed text-slateink-700">{pkg.summary}</p>

                        {/* Airline & Hotel Snapshot */}
                        <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-sand-100 p-4 sm:grid-cols-2">
                          <div className="flex items-start gap-3">
                            <Plane className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                                Flights / Transit
                              </p>
                              <p className="text-sm font-semibold text-navy-900">
                                {pkg.airlineOrTransit}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Hotel className="mt-0.5 h-4 w-4 shrink-0 text-sunset-500" />
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider text-slateink-500">
                                Hotel Stays
                              </p>
                              <p className="text-sm font-semibold text-navy-900">
                                {pkg.accommodation}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Room Tiers if available */}
                        {pkg.tiers && (
                          <div className="mt-6">
                            <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                              Published Room Sharing Tiers
                            </p>
                            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                              {pkg.tiers.map((tier) => (
                                <div
                                  key={tier.label}
                                  className={`rounded-2xl border p-3 ${
                                    tier.highlight
                                      ? 'border-sunset-400 bg-sunset-400/10'
                                      : 'border-navy-900/10 bg-white'
                                  }`}
                                >
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-lagoon-700">
                                    {tier.label}
                                  </p>
                                  <p className="mt-1 font-mono text-base font-bold text-navy-900">
                                    {tier.price}
                                  </p>
                                  <p className="text-[11px] text-slateink-500">{tier.roomType}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Inclusions Grid */}
                        <div className="mt-6">
                          <p className="text-xs font-bold uppercase tracking-wider text-navy-900">
                            What&apos;s Included
                          </p>
                          <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {pkg.inclusions.map((inc) => (
                              <li
                                key={inc}
                                className="flex items-start gap-2 text-xs leading-relaxed text-slateink-700 sm:text-sm"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-600" />
                                <span>{inc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Primary Conversion Buttons */}
                        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-navy-900/10 pt-6">
                          <Link
                            to={inquiryUrl}
                            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-lagoon-600"
                          >
                            Inquire About This Package
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp About This Deal
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Full Day-by-Day Itinerary + Mini Photo Strip BELOW the Hero */}
                    <div className="border-t border-navy-900/10 bg-sand-50/80 p-6 sm:p-8 lg:p-10">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900">
                        <Sparkles className="h-5 w-5 text-sunset-500" />
                        Spiritual Itinerary &amp; Daily Pacing
                      </h3>
                      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                        {pkg.itinerary.map((day) => (
                          <div
                            key={day.day + day.title}
                            className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm"
                          >
                            <span className="inline-block rounded-full bg-navy-900 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sunset-300">
                              {day.day}
                            </span>
                            <h4 className="mt-2.5 text-base font-bold text-navy-900">{day.title}</h4>
                            <p className="text-xs font-medium text-lagoon-700">{day.location}</p>
                            <p className="mt-2 text-xs leading-relaxed text-slateink-700">
                              {day.description}
                            </p>
                            <ul className="mt-3 space-y-1 border-t border-navy-900/8 pt-2.5">
                              {day.highlights.map((h) => (
                                <li key={h} className="text-[11px] font-medium text-navy-900/80">
                                  • {h}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {/* Photo Gallery Strip per Package */}
                      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {pkg.gallery.map((img, gIdx) => (
                          <div
                            key={img + gIdx}
                            className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-navy-950"
                          >
                            <img
                              src={img}
                              alt={`${pkg.title} vista ${gIdx + 1}`}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                            />
                          </div>
                        ))}
                      </div>

                      <p className="mt-4 text-xs italic text-slateink-500">
                        Departure Note: {pkg.departureNote} Terms &amp; conditions apply; final
                        availability confirmed at booking.
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Authentic Instagram Campaign Cards Verification Section */}
      <section className="bg-navy-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Straight From @exotic_travelntours"
              title="Verified Instagram"
              italicWord="Campaign Showcase"
              subtitle="Preview the authentic published Instagram creatives behind our Rabi Ul Awwal and Oct–Nov / Moharram 15-Day departures."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-5 lg:col-span-5">
              <Tilt4DCard intensity={6} className="rounded-3xl">
                <img
                  src="/images/ig-rabi-awal.jpg"
                  alt="Exotic Travels Official Rabi Ul Awwal Umrah Instagram Creative"
                  className="w-full rounded-3xl border border-white/15 object-cover shadow-depth-deep"
                />
              </Tilt4DCard>
              <Tilt4DCard intensity={6} className="rounded-3xl">
                <img
                  src="/images/ig-muharram.jpg"
                  alt="Exotic Travels Official 15 Days Oct Nov Umrah Instagram Creative"
                  className="w-full rounded-3xl border border-white/15 object-cover shadow-depth-deep"
                />
              </Tilt4DCard>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <h3 className="font-display text-4xl font-semibold text-white">
                Why Pilgrims Trust Our Group &amp; Family Umrah Departures
              </h3>
              <p className="text-base leading-relaxed text-sand-200/80">
                From our{' '}
                <strong className="text-sunset-300">20-Day Ramadan Umrah Group Journey</strong> to our{' '}
                <strong className="text-white">15-Day Group Express (10 Nights Makkah / 4 Nights Madinah)</strong>,
                Exotic Travel &amp; Tours assigns dedicated spiritual leaders, verified transport
                coaches, and quad/triple/double room allocations tailored for families and elders.
              </p>
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {[
                  { icon: ShieldCheck, text: 'E-Visa Fast Track & full Nusuk compliance' },
                  { icon: BookOpen, text: 'Pre-departure Ihram & ritual orientation in Karachi' },
                  { icon: Hotel, text: 'Clean 3★ & premium hotels (Funduq Bilal, Elaf Quba, Mather Elite)' },
                  { icon: FileCheck2, text: 'Transparent written voucher before flight ticketing' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.text}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-sm text-sand-100"
                    >
                      <Icon className="h-5 w-5 shrink-0 text-sunset-400" />
                      <span>{item.text}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Guided Ziyarat Highlights & Nusuk Document Checklist */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Blessed Sacred Landmarks"
              title="Guided Makkah, Madinah &"
              italicWord="Taif Ziyarat Coverage"
              subtitle="Every Exotic Travels Umrah departure includes coordinated Ziyarat visits so you walk through Islamic history with authentic context."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            {ZIYARAT_SITES.map((site) => (
              <div
                key={site.city}
                className="overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={site.image}
                    alt={site.city}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-semibold text-navy-900">{site.city}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slateink-700">{site.sites}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Nusuk & Visa Readiness Checklist */}
          <div className="mt-16 rounded-[2rem] border border-lagoon-500/25 bg-navy-900 p-8 text-white shadow-depth-deep sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-sunset-400">
                  Document Readiness
                </span>
                <h3 className="mt-2 font-display text-4xl font-semibold">
                  Saudi Umrah E-Visa &amp; Nusuk Checklist
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-sand-200/80">
                  You do not have to navigate Nusuk portals alone. Bring or WhatsApp these 5 items to
                  our PECHS Karachi office and our visa desk audits everything before submission.
                </p>
                <Link
                  to="/visa-assistance"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sunset-400 hover:text-sunset-300"
                >
                  Full Visa &amp; Timeline Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="space-y-3 lg:col-span-7">
                {NUSUK_CHECKLIST.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5 text-sm text-sand-100"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sunset-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-grain pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <InquiryBanner
            eyebrow="May Allah Invite Us All to His Sacred House — Ameen"
            title="Reserve Your Umrah or Hajj 2027"
            highlight="Seats With Peace of Mind"
            description="Mention your preferred departure month, room tier (Sharing, Quad, Triple, or Double), and number of pilgrims — our Karachi team will reply promptly with live seat confirmation."
            defaultPackage="New Year Umrah Package 2027 — 15 Unforgettable Days"
            whatsappMessage="Assalam-o-Alaikum! I would like to check available Umrah / Hajj 2027 seats and departure dates with Exotic Travels."
          />
        </div>
      </section>
    </div>
  );
};
