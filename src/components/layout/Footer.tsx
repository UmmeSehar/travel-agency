import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Facebook,
  Globe,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';

export const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-sand-100">
      {/* Top Golden-Lagoon Accent Rule */}
      <div className="h-1 w-full bg-gradient-to-r from-navy-900 via-lagoon-500 to-sunset-400" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Brand Identity & Mission */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3.5">
              <div className="h-14 w-14 rounded-full bg-white p-1 shadow-lg ring-2 ring-sunset-400/60">
                <img
                  src={BRAND.logoPath}
                  alt="Exotic Travels Official Logo"
                  className="h-full w-full rounded-full object-contain"
                />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-wide text-white">
                  EXOTIC <span className="text-sunset-400">TRAVELS</span>
                </h2>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-lagoon-400">
                  &amp; Tours · Karachi
                </p>
              </div>
            </Link>

            <p className="mt-5 font-display text-xl italic text-sunset-300">{BRAND.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-sand-200/75">
              Serving pilgrims, families, honeymooners, and global explorers from our Shahra-e-Faisal
              headquarters in Karachi. Real hotels, transparent fares, and fast-track visa care.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-sand-100 transition hover:border-sunset-400 hover:bg-sunset-400 hover:text-navy-950"
              >
                <Instagram className="h-3.5 w-3.5" />
                {BRAND.instagramHandle}
              </a>
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-sand-100 transition hover:border-lagoon-400 hover:bg-lagoon-500 hover:text-white"
              >
                <Facebook className="h-3.5 w-3.5" />
                Facebook
              </a>
            </div>
          </div>

          {/* Column 2: Sacred & Signature Packages */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-sunset-400">
              Signature Journeys
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/80">
              <li>
                <Link to="/packages/umrah" className="transition hover:text-sunset-300">
                  Umrah &amp; Hajj 2027
                </Link>
              </li>
              <li>
                <Link to="/packages/honeymoon" className="transition hover:text-sunset-300">
                  Honeymoon &amp; Romance
                </Link>
              </li>
              <li>
                <Link to="/packages/seasonal-valentine" className="transition hover:text-sunset-300">
                  Seasonal &amp; Valentine
                </Link>
              </li>
              <li>
                <Link to="/packages/international" className="transition hover:text-sunset-300">
                  International Escapes
                </Link>
              </li>
              <li>
                <Link to="/packages/domestic" className="transition hover:text-sunset-300">
                  Domestic &amp; Regional
                </Link>
              </li>
              <li>
                <Link to="/packages/group-family" className="transition hover:text-sunset-300">
                  Group &amp; Family Tours
                </Link>
              </li>
              <li>
                <Link to="/visa-assistance" className="transition hover:text-sunset-300">
                  Visa &amp; Travel Assistance
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Agency Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-lagoon-400">
              Agency Journal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-sand-200/80">
              <li>
                <Link to="/packages" className="transition hover:text-white">
                  All Packages Hub
                </Link>
              </li>
              <li>
                <Link to="/why-us" className="transition hover:text-white">
                  Why Travel With Us
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-white">
                  About Exotic Travels
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-white">
                  Visual Journal &amp; Gallery
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="transition hover:text-white">
                  Traveler Stories
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-white">
                  Contact &amp; Inquiry Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Exact Verified Agency Contact Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-sunset-400">
                <ShieldCheck className="h-4 w-4" />
                Visit or Call Our Karachi Office
              </h3>

              <ul className="mt-4 space-y-3 text-sm text-sand-200/85">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lagoon-400" />
                  <span>
                    <strong className="text-white">{BRAND.address.line1}</strong>
                    <br />
                    {BRAND.address.line2}
                    <br />
                    {BRAND.address.line3}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sunset-400" />
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {BRAND.verifiedPhones.map((p) => (
                      <a
                        key={p.display}
                        href={p.href}
                        className="font-mono text-xs text-sand-100 transition hover:text-sunset-300"
                      >
                        {p.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-lagoon-400" />
                  <a
                    href={`mailto:${BRAND.primaryEmail}`}
                    className="text-sand-100 transition hover:text-sunset-300"
                  >
                    {BRAND.primaryEmail}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Globe className="h-4 w-4 shrink-0 text-sunset-400" />
                  <a
                    href={BRAND.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sand-100 transition hover:text-sunset-300"
                  >
                    {BRAND.website}
                  </a>
                </li>
                <li className="flex items-center gap-3 text-xs text-sand-200/70">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-lagoon-400" />
                  <span>{BRAND.officeHours}</span>
                </li>
              </ul>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-xs font-bold tracking-wide text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Chat Directly on WhatsApp: {BRAND.primaryWhatsAppDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Webhook Readiness Note */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-sand-200/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Exotic Travel &amp; Tours (@exotic_travelntours). All rights
            reserved. {BRAND.logoMotto}.
          </p>
          <p className="max-w-xl text-sand-200/55">
            Live email/webhook automation hooks on the Inquiry Form are ready to be connected post
            visual sign-off.
          </p>
        </div>
      </div>
    </footer>
  );
};
