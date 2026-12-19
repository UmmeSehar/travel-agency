import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../../data/brand';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const isSubpage = location.pathname !== '/';

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else if (location.pathname.startsWith('/packages/')) {
      navigate('/packages');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-sand-100 text-navy-900">
      <ScrollToTop />
      <Header />

      {/* Subtle Page-Level Quick Return Bar on Subpages (appears neatly below fixed header) */}
      {isSubpage && (
        <div className="border-b border-navy-900/8 bg-sand-200/60 pt-[68px]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slateink-700 transition hover:text-lagoon-700"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Page
            </button>
            <div className="flex items-center gap-4 text-xs text-slateink-500">
              <Link to="/" className="transition hover:text-navy-900">
                Return Home
              </Link>
              <span className="text-navy-900/20">•</span>
              <Link to="/packages" className="transition hover:text-navy-900">
                All Packages
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Smooth GPU-Accelerated Route Transition (zero compositor blur lag) */}
      <main className={`flex-1 ${isSubpage ? '' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      {/* Persistent Floating WhatsApp CTA (+92 324 1282633) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with Exotic Travel & Tours on WhatsApp at ${BRAND.primaryWhatsAppDisplay}`}
        className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-emerald-600 px-4 py-3 text-white shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-500 sm:bottom-7 sm:right-7"
      >
        <span className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-200 opacity-75" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-white" />
        </span>
        <MessageCircle className="h-4 w-4 shrink-0" />
        <span className="text-xs font-bold tracking-wide">
          WhatsApp <span className="hidden sm:inline">{BRAND.primaryWhatsAppDisplay}</span>
        </span>
      </a>
    </div>
  );
};
