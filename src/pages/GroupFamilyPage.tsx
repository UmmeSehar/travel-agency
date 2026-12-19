import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Users,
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

const GROUP_TYPES = [
  {
    title: 'Joint-Family Umrah & Ziyarat',
    size: '6 to 30+ Family Members',
    image: '/images/madinah-sunrise.jpg',
    desc: 'Keep grandparents, parents, and kids on the same hotel floor with coordinated quad/triple/double rooms and patient ground guidance.',
    packagePrefill: 'Group Umrah Express — 15 Days with Airline Tickets',
  },
  {
    title: 'Friends, Alumni & Social Circles',
    size: '10 to 40+ Friends',
    image: '/images/baku-city.jpg',
    desc: 'Fly together to Baku, Dubai, Turkey, or Thailand with dedicated group flight blocks, streamlined batch visas, and evening leisure balance.',
    packagePrefill: 'Custom Group, Corporate & Multi-Generational Family Tours',
  },
  {
    title: 'Corporate Incentives & Team Retreats',
    size: '12 to 60+ Colleagues',
    image: '/images/hunza-attabad.jpg',
    desc: 'Combine productive offsites in Islamabad, Murree, Bhurban, or Northern resorts with private coaches, gala dinners, and transparent invoicing.',
    packagePrefill: 'Custom Group, Corporate & Multi-Generational Family Tours',
  },
  {
    title: 'Community & Overseas Pakistani Groups',
    size: 'Custom Multi-City Batches',
    image: '/images/airport-gate.jpg',
    desc: 'Welcoming UK, USA, Canada & Gulf-based families traveling together to Pakistan for weddings, Northern tours, or Umrah connections.',
    packagePrefill: 'Custom Group, Corporate & Multi-Generational Family Tours',
  },
];

const GROUP_BENEFITS = [
  'Single-point document collection & batch visa tracking',
  'Coordinated group check-in desk at departure airport',
  'Flexible Sharing, Quad, Triple, Double & Family Suite allocations',
  'Dedicated tour escort or Umrah Moallim accompanying the group',
  'Private AC coaster / VIP bus or synchronized transfer vans',
  'Custom departure dates built around school, office & wedding calendars',
];

export const GroupFamilyPage: React.FC = () => {
  const groupPackages = TRAVEL_PACKAGES.filter((p) => p.category === 'group-family');

  return (
    <div className="overflow-x-clip">
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-28">
        <ParallaxMedia
          src="/images/airport-terminal.jpg"
          alt="Group Travelers at Airport Terminal"
          speed={0.18}
          priority
          className="absolute inset-0 h-full w-full opacity-40"
          overlayClassName="bg-gradient-to-r from-navy-950 via-navy-950/75 to-navy-950/40"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BreadcrumbBar
            currentLabel="Group & Family Tours"
            parentLabel="All Packages"
            parentTo="/packages"
            darkOverlay
          />

          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-sunset-400/40 bg-sunset-400/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-sunset-300">
              <Users className="h-3.5 w-3.5" />
              Travel Together, Stress-Free · 6 to 60+ Travelers
            </span>

            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">
              Group &amp; Family Tours,{' '}
              <span className="font-normal italic text-sunset-300">United With Care.</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-sand-200/85">
              Whether you are organizing a multi-generational Umrah journey, a friends&apos; European
              or Baku getaway, or a custom corporate retreat — Exotic Travel &amp; Tours synchronizes
              flights, visas, rooms, and private transport so everyone travels as one.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to={getContactInquiryUrl(
                  'Custom Group, Corporate & Multi-Generational Family Tours',
                  'Group & Family'
                )}
                className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-amber-glow transition hover:bg-sunset-300"
              >
                Request Group Proposal <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum! We are organizing a Group / Family tour and would love a custom group quote.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Group Desk
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Group Travel Styles */}
      <section className="editorial-grain py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Who We Plan For"
              title="Built for Families, Circles &"
              italicWord="Organizations"
              subtitle="Every group opens its own tailored itinerary built around your group size, dates, and room preferences."
            />
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {GROUP_TYPES.map((gt, idx) => (
              <ScrollReveal key={gt.title} delay={idx * 0.06}>
                <Tilt4DCard intensity={6} className="rounded-3xl">
                  <article className="grid h-full grid-cols-1 overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft sm:grid-cols-12">
                    <div className="relative h-52 sm:col-span-5 sm:h-auto">
                      <img
                        src={gt.image}
                        alt={gt.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-full bg-navy-950/75 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-sunset-300 backdrop-blur-md">
                        {gt.size}
                      </span>
                    </div>
                    <div className="flex flex-col justify-between p-6 sm:col-span-7">
                      <div>
                        <h3 className="font-display text-2xl font-semibold text-navy-900">
                          {gt.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slateink-700">{gt.desc}</p>
                      </div>
                      <Link
                        to={getContactInquiryUrl(gt.packagePrefill, 'Group & Family')}
                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-lagoon-700 hover:text-navy-900"
                      >
                        Plan This Group Trip <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                </Tilt4DCard>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Group Packages Breakdown */}
      <section className="bg-navy-950 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              dark
              eyebrow="Ready-to-Join & Tailor-Made Group Programs"
              title="Coordinated From Booking to"
              italicWord="Return Landing"
            />
          </ScrollReveal>

          <div className="mt-12 space-y-8">
            {groupPackages.map((pkg) => (
              <ScrollReveal key={pkg.slug}>
                <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.05] lg:grid-cols-12">
                  <div className="relative min-h-[300px] lg:col-span-5">
                    <img
                      src={pkg.heroImage}
                      alt={pkg.title}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <span className="rounded-full bg-sunset-400 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
                        {pkg.badge}
                      </span>
                      <p className="mt-2 font-mono text-2xl font-bold text-sunset-300">
                        {pkg.price}
                      </p>
                      <p className="text-xs text-sand-200/80">{pkg.priceUnit}</p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <h3 className="font-display text-3xl font-semibold text-white sm:text-4xl">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-sand-200/80">{pkg.summary}</p>

                    {pkg.tiers && (
                      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {pkg.tiers.map((t) => (
                          <div
                            key={t.label}
                            className="rounded-2xl border border-white/10 bg-white/[0.05] p-3"
                          >
                            <p className="text-[10px] font-bold uppercase tracking-wider text-sunset-400">
                              {t.label}
                            </p>
                            <p className="mt-1 font-mono text-sm font-bold text-white">{t.price}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-xs text-sand-100">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-400" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                      <Link
                        to={getContactInquiryUrl(pkg.title, 'Group & Family')}
                        className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-navy-950 transition hover:bg-sunset-300"
                      >
                        Inquire for Your Group <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(pkg.whatsappPrefill)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-500"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp Group Planner
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Group Planning Benefits + Visual Highlights */}
      <section className="editorial-grain py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Zero Headaches for the Organizer"
                title="Why Group Leaders Choose"
                italicWord="Exotic Travels"
              />
              <div className="mt-6 space-y-3">
                {GROUP_BENEFITS.map((b) => (
                  <div
                    key={b}
                    className="flex items-center gap-3 rounded-2xl border border-navy-900/10 bg-white px-4 py-3 text-sm font-medium text-navy-900 shadow-sm"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0 text-lagoon-600" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:col-span-7">
              {[
                '/images/makkah-kaaba-2.jpg',
                '/images/dubai-skyline.jpg',
                '/images/hunza-valley.jpg',
                '/images/istanbul-hagia.jpg',
              ].map((img) => (
                <div key={img} className="aspect-[4/3] overflow-hidden rounded-3xl bg-navy-950">
                  <img
                    src={img}
                    alt="Group tour visual highlight"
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
            eyebrow="Dedicated Group Coordinator"
            title="Gather Your Favorite People —"
            highlight="We Will Handle Every Detail"
            description="Send us your estimated headcount, destination, and travel window to receive a transparent group quotation with flexible installment planning."
            defaultPackage="Custom Group, Corporate & Multi-Generational Family Tours"
            whatsappMessage="Assalam-o-Alaikum! I am coordinating a group/family trip with Exotic Travels. Please assist us."
          />
        </div>
      </section>
    </div>
  );
};
