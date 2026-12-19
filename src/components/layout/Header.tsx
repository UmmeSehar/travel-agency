import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  Compass,
  FileCheck2,
  Globe2,
  Heart,
  Home,
  Image as ImageIcon,
  Info,
  MapPin,
  Menu,
  MessageCircle,
  Package,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';

const PACKAGE_SUBROUTES = [
  {
    to: '/packages',
    label: 'All Packages Hub',
    desc: 'Master directory of every live deal & departure',
    icon: Package,
    accent: 'text-sunset-400',
  },
  {
    to: '/packages/umrah',
    label: 'Umrah & Hajj Packages',
    desc: 'Ramadan, New Year, Saudia Promo, Rabi Ul Awwal & Hajj 2027',
    icon: Compass,
    accent: 'text-lagoon-600',
  },
  {
    to: '/packages/honeymoon',
    label: 'Honeymoon & Romance',
    desc: 'Maldives overwater villas, Cappadocia & Baku getaways',
    icon: Heart,
    accent: 'text-rose-500',
  },
  {
    to: '/packages/seasonal-valentine',
    label: 'Seasonal & Valentine',
    desc: 'Valentine escapes, Ramadan & New Year specials',
    icon: Sparkles,
    accent: 'text-sunset-500',
  },
  {
    to: '/packages/international',
    label: 'International Escapes',
    desc: 'Dubai, Baku, Turkey & Southeast Asia multi-city tours',
    icon: Globe2,
    accent: 'text-lagoon-700',
  },
  {
    to: '/packages/domestic',
    label: 'Domestic & Regional Tours',
    desc: 'Hunza, Skardu, Swat, Fairy Meadows & Karachi coast',
    icon: MapPin,
    accent: 'text-emerald-600',
  },
  {
    to: '/packages/group-family',
    label: 'Group & Family Tours',
    desc: 'Multi-generational Umrah blocks & custom group departures',
    icon: Users,
    accent: 'text-navy-900',
  },
  {
    to: '/visa-assistance',
    label: 'Visa & Travel Assistance',
    desc: 'Saudi E-Visa Nusuk, UAE, Turkey, Azerbaijan & UK/Schengen',
    icon: FileCheck2,
    accent: 'text-lagoon-600',
  },
];

const WHY_US_SUBROUTES = [
  {
    to: '/why-us',
    label: 'Why Travel With Us',
    desc: 'Trust pillars, transparent inclusions & Karachi office standards',
    icon: ShieldCheck,
  },
  {
    to: '/reviews',
    label: 'Traveler Stories',
    desc: 'Real pilgrim, honeymoon & family journeys from Pakistan',
    icon: Sun,
  },
];

const ABOUT_SUBROUTES = [
  {
    to: '/about',
    label: 'Our Story & Standards',
    desc: 'Rooted in PECHS Karachi — One Stop For All Your Travel Needs',
    icon: Info,
  },
  {
    to: '/gallery',
    label: 'Visual Journal & Gallery',
    desc: '3D photo journal & authentic Instagram campaign visuals',
    icon: ImageIcon,
  },
];

export const Header: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<'packages' | 'why' | 'about' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const isHome = location.pathname === '/';
  const isSubpage = !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isDarkBar = isHome && !scrolled;

  const handleSubpageBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else if (location.pathname.startsWith('/packages/')) {
      navigate('/packages');
    } else {
      navigate('/');
    }
  };

  const isPackagesActive =
    location.pathname.startsWith('/packages') || location.pathname === '/visa-assistance';
  const isWhyActive = location.pathname === '/why-us' || location.pathname === '/reviews';
  const isAboutActive = location.pathname === '/about' || location.pathname === '/gallery';

  const navItemBase =
    'relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200';

  const navTone = (active: boolean) => {
    if (isDarkBar) {
      return active
        ? 'bg-white/15 text-sunset-300'
        : 'text-sand-100/90 hover:bg-white/10 hover:text-white';
    }
    return active
      ? 'bg-navy-900/8 text-navy-900 font-semibold'
      : 'text-slateink-700 hover:bg-navy-900/5 hover:text-navy-900';
  };

  return (
    <header
      ref={navRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isDarkBar
          ? 'border-b border-white/10 bg-navy-950/45 backdrop-blur-md'
          : 'border-b border-navy-900/10 bg-sand-100/92 shadow-sm backdrop-blur-xl'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo + Subtle Back Control on Subpages */}
        <div className="flex items-center gap-3">
          {isSubpage && (
            <button
              type="button"
              onClick={handleSubpageBack}
              aria-label="Go back to previous page"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-navy-900/15 bg-white px-3 text-xs font-semibold text-navy-900 shadow-sm transition hover:border-lagoon-600 hover:bg-lagoon-600 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          <Link to="/" className="group flex items-center gap-3">
            <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-md ring-2 ring-sunset-400/60 transition-transform duration-300 group-hover:scale-105">
              <img
                src={BRAND.logoPath}
                alt="Exotic Travels Official Logo"
                className="h-full w-full rounded-full object-contain"
              />
            </div>
            <div className="flex flex-col leading-tight">
              <span
                className={`font-display text-lg font-bold tracking-wide transition-colors sm:text-xl ${
                  isDarkBar ? 'text-white' : 'text-navy-900'
                }`}
              >
                EXOTIC <span className={isDarkBar ? 'text-sunset-400' : 'text-lagoon-600'}>TRAVELS</span>
              </span>
              <span
                className={`hidden text-[10px] font-medium uppercase tracking-[0.22em] sm:block ${
                  isDarkBar ? 'text-sand-200/75' : 'text-slateink-500'
                }`}
              >
                &amp; Tours · Karachi
              </span>
            </div>
          </Link>
        </div>

        {/* STRICTLY 5 Clean Top-Level Desktop Items (NO FAQ in header!) */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {/* 1. Home */}
          <Link to="/" className={`${navItemBase} ${navTone(isHome)}`}>
            <Home className="h-3.5 w-3.5 opacity-75" />
            Home
          </Link>

          {/* 2. Packages (Mega-Menu revealing ALL 8 sub-routes) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('packages')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'packages' ? null : 'packages')}
              aria-expanded={openMenu === 'packages'}
              className={`${navItemBase} ${navTone(isPackagesActive)}`}
            >
              Packages
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'packages' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'packages' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-1/2 top-full z-50 w-[660px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-3xl border border-navy-900/10 bg-sand-50/98 p-5 shadow-depth-deep backdrop-blur-2xl">
                    <div className="mb-3 flex items-center justify-between border-b border-navy-900/8 pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-lagoon-600">
                          Explore Every Travel Division
                        </p>
                        <p className="font-display text-xl font-semibold text-navy-900">
                          Dedicated Long-Form Packages &amp; Visa Routes
                        </p>
                      </div>
                      <Link
                        to="/packages"
                        className="rounded-full bg-navy-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-lagoon-600"
                      >
                        View All Deals
                      </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {PACKAGE_SUBROUTES.map((item) => {
                        const Icon = item.icon;
                        const active = location.pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={`group flex items-start gap-3 rounded-2xl p-3 transition ${
                              active
                                ? 'bg-navy-900 text-white'
                                : 'hover:bg-sand-200/80 text-navy-900'
                            }`}
                          >
                            <div
                              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                                active ? 'bg-white/15 text-sunset-300' : 'bg-white shadow-sm ' + item.accent
                              }`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <div>
                              <p className={`text-sm font-semibold ${active ? 'text-white' : 'text-navy-900 group-hover:text-lagoon-700'}`}>
                                {item.label}
                              </p>
                              <p className={`mt-0.5 text-xs leading-relaxed ${active ? 'text-sand-200/80' : 'text-slateink-500'}`}>
                                {item.desc}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Why Us (Dropdown: Why Travel With Us + Traveler Stories) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('why')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'why' ? null : 'why')}
              aria-expanded={openMenu === 'why'}
              className={`${navItemBase} ${navTone(isWhyActive)}`}
            >
              Why Us
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'why' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'why' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full z-50 w-80 pt-3"
                >
                  <div className="rounded-3xl border border-navy-900/10 bg-sand-50/98 p-3 shadow-depth-deep backdrop-blur-2xl">
                    {WHY_US_SUBROUTES.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-sand-200/80"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-lagoon-600 shadow-sm">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-navy-900 group-hover:text-lagoon-700">
                              {sub.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slateink-500">{sub.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. About Us (Dropdown: Our Story + Visual Journal / Gallery) */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('about')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'about' ? null : 'about')}
              aria-expanded={openMenu === 'about'}
              className={`${navItemBase} ${navTone(isAboutActive)}`}
            >
              About Us
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  openMenu === 'about' ? 'rotate-180' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'about' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-0 top-full z-50 w-80 pt-3"
                >
                  <div className="rounded-3xl border border-navy-900/10 bg-sand-50/98 p-3 shadow-depth-deep backdrop-blur-2xl">
                    {ABOUT_SUBROUTES.map((sub) => {
                      const Icon = sub.icon;
                      return (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          className="group flex items-start gap-3 rounded-2xl p-3 transition hover:bg-sand-200/80"
                        >
                          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-sunset-500 shadow-sm">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-navy-900 group-hover:text-lagoon-700">
                              {sub.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slateink-500">{sub.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 5. Contact */}
          <Link
            to="/contact"
            className={`${navItemBase} ${navTone(location.pathname === '/contact')}`}
          >
            Contact
          </Link>
        </nav>

        {/* Right Action: WhatsApp Inquiry + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-sunset-400 px-4 py-2 text-xs font-bold tracking-wide text-navy-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-sunset-300 sm:inline-flex"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              isDarkBar
                ? 'border-white/20 bg-white/10 text-white'
                : 'border-navy-900/15 bg-white text-navy-900'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Over Navigation Drawer (Clean Grouped Routes) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="max-h-[82vh] overflow-y-auto border-t border-navy-900/10 bg-sand-100 px-5 py-5 shadow-depth-deep lg:hidden"
          >
            <div className="mx-auto flex max-w-lg flex-col gap-4">
              <Link
                to="/"
                className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-navy-900 shadow-sm"
              >
                <span>Home</span>
                <Home className="h-4 w-4 text-lagoon-600" />
              </Link>

              <div>
                <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.22em] text-lagoon-600">
                  Packages &amp; Visas
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {PACKAGE_SUBROUTES.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-navy-900 shadow-sm"
                      >
                        <Icon className="h-4 w-4 shrink-0 text-lagoon-600" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.22em] text-lagoon-600">
                    Why Us
                  </p>
                  {WHY_US_SUBROUTES.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="mb-1.5 block rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-navy-900 shadow-sm"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
                <div>
                  <p className="mb-2 px-1 text-[11px] font-bold uppercase tracking-[0.22em] text-lagoon-600">
                    About Us
                  </p>
                  {ABOUT_SUBROUTES.map((s) => (
                    <Link
                      key={s.to}
                      to={s.to}
                      className="mb-1.5 block rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-navy-900 shadow-sm"
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-navy-900 px-4 py-3 text-xs font-semibold text-white"
                >
                  Contact &amp; Inquiry
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-emerald-600 px-4 py-3 text-xs font-semibold text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
