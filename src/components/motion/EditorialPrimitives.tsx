import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { TravelPackage } from '../../types/travel';
import { buildWhatsAppUrl, getContactInquiryUrl } from '../../data/brand';
import { Tilt4DCard } from './Tilt4DCard';
import { ScrollReveal } from './ScrollReveal';

export const SectionHeading: React.FC<{
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  dark?: boolean;
  align?: 'left' | 'center';
}> = ({ eyebrow, title, italicWord, subtitle, dark = false, align = 'left' }) => {
  const alignCls = align === 'center' ? 'mx-auto text-center items-center' : 'items-start text-left';
  return (
    <div className={`flex max-w-3xl flex-col ${alignCls}`}>
      <span
        className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.26em] ${
          dark ? 'text-sunset-400' : 'text-lagoon-600'
        }`}
      >
        <span className="h-[1px] w-8 bg-current opacity-70" />
        {eyebrow}
      </span>
      <h2
        className={`font-display text-4xl font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem] ${
          dark ? 'text-sand-50' : 'text-navy-900'
        }`}
      >
        {title}{' '}
        {italicWord && (
          <span className={`font-normal italic ${dark ? 'text-sunset-300' : 'text-lagoon-600'}`}>
            {italicWord}
          </span>
        )}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            dark ? 'text-sand-200/80' : 'text-slateink-700'
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

/**
 * Breadcrumb + Back/Previous pill strip shown at the top of all subpages.
 */
export const BreadcrumbBar: React.FC<{
  currentLabel: string;
  parentLabel?: string;
  parentTo?: string;
  darkOverlay?: boolean;
}> = ({ currentLabel, parentLabel, parentTo, darkOverlay = false }) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(parentTo || '/');
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase">
        <button
          type="button"
          onClick={handleBack}
          className={`mr-1 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold normal-case tracking-normal transition ${
            darkOverlay
              ? 'border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-sunset-400 hover:bg-sunset-400 hover:text-navy-950'
              : 'border-navy-900/15 bg-white/80 text-navy-900 hover:border-lagoon-600 hover:text-lagoon-700'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back
        </button>

        <Link
          to="/"
          className={darkOverlay ? 'text-sand-200/75 transition hover:text-sunset-300' : 'text-slateink-500 transition hover:text-navy-900'}
        >
          Home
        </Link>
        <span className={darkOverlay ? 'text-white/35' : 'text-slateink-500/50'}>/</span>

        {parentLabel && parentTo && (
          <>
            <Link
              to={parentTo}
              className={darkOverlay ? 'text-sand-200/75 transition hover:text-sunset-300' : 'text-slateink-500 transition hover:text-navy-900'}
            >
              {parentLabel}
            </Link>
            <span className={darkOverlay ? 'text-white/35' : 'text-slateink-500/50'}>/</span>
          </>
        )}

        <span className={darkOverlay ? 'text-sunset-300' : 'text-lagoon-700'}>{currentLabel}</span>
      </nav>
    </div>
  );
};

/**
 * Reusable 3D/4D Interactive Destination & Package Card linking to full long-form routes.
 */
export const PackageCard3D: React.FC<{
  pkg: TravelPackage;
  compact?: boolean;
}> = ({ pkg, compact = false }) => {
  const waUrl = buildWhatsAppUrl(pkg.whatsappPrefill);
  const inquiryUrl = getContactInquiryUrl(pkg.title, pkg.categoryLabel);

  return (
    <Tilt4DCard intensity={7} className="rounded-3xl">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white shadow-depth-soft transition-all duration-500 hover:border-lagoon-500/40 hover:shadow-depth-deep">
        {/* Visual Frame with Depth-of-Field Hover */}
        <Link to={pkg.route} className="relative block aspect-[16/11] overflow-hidden bg-navy-950">
          <img
            src={pkg.heroImage}
            alt={pkg.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />

          {/* Top Badges */}
          <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-semibold tracking-wide text-sand-100 backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-sunset-400" />
              {pkg.badge}
            </span>
            <span className="rounded-full bg-sand-100/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-navy-900 backdrop-blur-md">
              {pkg.duration}
            </span>
          </div>

          {/* Bottom Destination Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <p className="flex items-center gap-1.5 text-xs font-medium text-sunset-300">
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{pkg.destination}</span>
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-white transition-colors group-hover:text-sunset-300">
              {pkg.title}
            </h3>
          </div>
        </Link>

        {/* Content Body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          {!compact && (
            <p className="line-clamp-2 text-sm leading-relaxed text-slateink-700">{pkg.summary}</p>
          )}

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-y border-navy-900/8 py-3.5 text-xs text-slateink-700">
            <div className="flex items-start gap-2">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-lagoon-600" />
              <span className="line-clamp-2">{pkg.airlineOrTransit}</span>
            </div>
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sunset-500" />
              <span className="line-clamp-2">{pkg.accommodation}</span>
            </div>
          </div>

          {/* Price Row */}
          <div className="mt-4 flex items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-wider text-slateink-500">
                Starting Fare
              </p>
              <p className="font-mono text-2xl font-bold tracking-tight text-navy-900">{pkg.price}</p>
            </div>
            <span className="text-right text-[11px] font-medium text-lagoon-700 max-w-[150px]">
              {pkg.priceUnit}
            </span>
          </div>

          {/* Action Row */}
          <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
            <Link
              to={pkg.route}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-2.5 text-xs font-semibold tracking-wide text-white transition hover:bg-lagoon-600"
            >
              Full Itinerary
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to={inquiryUrl}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-navy-900/15 bg-sand-100 px-4 py-2.5 text-xs font-semibold text-navy-900 transition hover:border-sunset-400 hover:bg-sunset-400/20"
            >
              <Calendar className="h-3.5 w-3.5 text-lagoon-700" />
              Inquire
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire about ${pkg.title} on WhatsApp`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </article>
    </Tilt4DCard>
  );
};

/**
 * Bottom-of-page Inquiry & WhatsApp Conversion Banner used across subpages.
 */
export const InquiryBanner: React.FC<{
  eyebrow?: string;
  title: string;
  highlight: string;
  description: string;
  defaultPackage?: string;
  whatsappMessage?: string;
  dark?: boolean;
}> = ({
  eyebrow = "Let's Plan Your Journey",
  title,
  highlight,
  description,
  defaultPackage,
  whatsappMessage,
  dark = true,
}) => {
  const inquiryUrl = getContactInquiryUrl(defaultPackage);
  const waUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <ScrollReveal>
      <section
        className={`relative overflow-hidden rounded-[2.2rem] px-6 py-12 sm:px-12 sm:py-16 ${
          dark
            ? 'cinema-radial text-white shadow-depth-deep'
            : 'border border-navy-900/10 bg-gradient-to-br from-sand-100 via-white to-sand-200 text-navy-900 shadow-depth-soft'
        }`}
      >
        {/* Subtle decorative rings echoing the circular Exotic Travels logo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-sunset-400/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full border border-lagoon-400/20"
        />

        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.25em] ${
              dark
                ? 'border-sunset-400/35 bg-sunset-400/10 text-sunset-300'
                : 'border-lagoon-600/25 bg-lagoon-500/10 text-lagoon-700'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {eyebrow}
          </span>

          <h2
            className={`mt-5 font-display text-4xl font-semibold leading-tight sm:text-5xl ${
              dark ? 'text-sand-50' : 'text-navy-900'
            }`}
          >
            {title}{' '}
            <span className={`font-normal italic ${dark ? 'text-sunset-300' : 'text-lagoon-600'}`}>
              {highlight}
            </span>
          </h2>

          <p
            className={`mt-4 max-w-2xl text-base leading-relaxed ${
              dark ? 'text-sand-200/80' : 'text-slateink-700'
            }`}
          >
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to={inquiryUrl}
              className="inline-flex items-center gap-2 rounded-full bg-sunset-400 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-amber-glow transition hover:-translate-y-0.5 hover:bg-sunset-300"
            >
              Inquire &; Customize This Journey
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp +92 324 1282633
            </a>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
};
