import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Menu, X, CalendarCheck } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../data/siteConfig';
import { CORE_SERVICES } from '../data/servicesData';
import WhatsAppIcon from './WhatsAppIcon';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setResourcesOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 w-full">
      <nav
        aria-label="Main navigation"
        className={`transition-all duration-300 border-b ${
          scrolled
            ? 'glass-nav border-[#087CC1]/15 shadow-soft py-2'
            : 'bg-white/95 border-transparent py-2.5'
        }`}
      >
        <div className="w-full px-2 sm:px-3 flex items-center justify-between gap-3">
          {/* Official PARC Logo - Preserving Original Proportions */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 group focus:outline-none"
            aria-label="PARC – Pediatric Audiological Rehabilitation Center Home"
          >
            <img
              src="/images/parc-logo.webp"
              alt="PARC – Pediatric Audiological Rehabilitation Center Official Logo"
              className="h-12 sm:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1">
            <Link
              to="/about"
              className={`px-3 py-2 rounded-full text-sm font-bold transition-all ${
                isActive('/about')
                  ? 'bg-[#DFF4FF] text-[#087CC1]'
                  : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
              }`}
            >
              About PARC
            </Link>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-bold transition-all ${
                  isActive('/services') || isActive('/hearing-aids')
                    ? 'bg-[#DFF4FF] text-[#087CC1]'
                    : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-80 z-50"
                  >
                    <div className="bg-white rounded-3xl shadow-soft-lg border border-[#087CC1]/15 p-3 space-y-1">
                      {CORE_SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={svc.route}
                          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-colors ${
                            location.pathname === svc.route
                              ? 'bg-[#DFF4FF] text-[#087CC1]'
                              : 'hover:bg-[#F5FAFF] text-[#123C78]'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: svc.accentColor }}
                          />
                          <span className="text-sm font-bold">{svc.title}</span>
                        </Link>
                      ))}
                      <div className="my-1.5 border-t border-slate-100" />
                      <Link
                        to="/hearing-aids-cochlear-implant-rehabilitation"
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-colors ${
                          isActive('/hearing-aids')
                            ? 'bg-[#DFF4FF] text-[#087CC1]'
                            : 'hover:bg-[#F5FAFF] text-[#123C78]'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0 bg-[#123C78]" />
                        <span className="text-sm font-bold">
                          Hearing Aids &amp; Cochlear Implant Rehab
                        </span>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/child-development-assessment"
              className={`px-3 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                isActive('/child-development-assessment')
                  ? 'bg-[#DFF4FF] text-[#087CC1]'
                  : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
              }`}
            >
              Child Development Assessment
            </Link>

            {/* Parent Resources Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setResourcesOpen(true)}
              onMouseLeave={() => setResourcesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setResourcesOpen((prev) => !prev)}
                aria-expanded={resourcesOpen}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  isActive('/parent') || isActive('/concerns')
                    ? 'bg-[#DFF4FF] text-[#087CC1]'
                    : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
                }`}
              >
                <span>Parent Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    resourcesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {resourcesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-2 w-72 z-50"
                  >
                    <div className="bg-white rounded-3xl shadow-soft-lg border border-[#087CC1]/15 p-3 space-y-1">
                      <Link
                        to="/parent-resources"
                        className="block px-3.5 py-2.5 rounded-2xl text-sm font-bold text-[#123C78] hover:bg-[#F5FAFF] hover:text-[#087CC1]"
                      >
                        Parent Resource Centre
                      </Link>
                      <Link
                        to="/parent-guidance"
                        className="block px-3.5 py-2.5 rounded-2xl text-sm font-bold text-[#123C78] hover:bg-[#F5FAFF] hover:text-[#087CC1]"
                      >
                        Parent Guidance &amp; Home Routines
                      </Link>
                      <Link
                        to="/concerns-we-support"
                        className="block px-3.5 py-2.5 rounded-2xl text-sm font-bold text-[#123C78] hover:bg-[#F5FAFF] hover:text-[#087CC1]"
                      >
                        Child Development Concerns We Support
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/blogs"
              className={`px-3 py-2 rounded-full text-sm font-bold transition-all ${
                isActive('/blogs')
                  ? 'bg-[#DFF4FF] text-[#087CC1]'
                  : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
              }`}
            >
              Blogs
            </Link>

            <Link
              to="/contact"
              className={`px-3 py-2 rounded-full text-sm font-bold transition-all ${
                isActive('/contact')
                  ? 'bg-[#DFF4FF] text-[#087CC1]'
                  : 'text-[#123C78] hover:text-[#087CC1] hover:bg-[#F5FAFF]'
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Right Side CTAs */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#25D366]/12 text-[#128C43] hover:bg-[#25D366] hover:text-white font-bold text-sm transition-all duration-200"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp Us</span>
            </a>

            <Link
              to="/book-appointment"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-extrabold text-sm shadow-glow-blue transition-all duration-300 hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-4 h-4 text-[#FFC928]" />
              <span>BOOK AN ASSESSMENT</span>
            </Link>
          </div>

          {/* Mobile Hamburger & Quick CTA */}
          <div className="flex xl:hidden items-center gap-2">
            <Link
              to="/book-appointment"
              className="hidden sm:inline-flex lg:hidden items-center gap-1.5 px-4 py-2 rounded-full bg-[#087CC1] text-white font-extrabold text-xs shadow-sm"
            >
              <span>BOOK ASSESSMENT</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="p-2.5 rounded-2xl bg-[#DFF4FF] text-[#123C78] hover:bg-[#087CC1] hover:text-white transition-colors"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="xl:hidden overflow-hidden bg-white border-t border-[#087CC1]/10 shadow-lg"
            >
              <div className="w-full px-2 py-4 space-y-2 max-h-[80vh] overflow-y-auto">
                <Link
                  to="/about"
                  className="block px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                >
                  About PARC
                </Link>

                {/* Mobile Services Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileServicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileServicesOpen && (
                    <div className="pl-4 mt-1 space-y-1 border-l-2 border-[#DFF4FF] ml-4">
                      {CORE_SERVICES.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={svc.route}
                          className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#123C78] hover:bg-[#F5FAFF]"
                        >
                          {svc.title}
                        </Link>
                      ))}
                      <Link
                        to="/hearing-aids-cochlear-implant-rehabilitation"
                        className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#123C78] hover:bg-[#F5FAFF]"
                      >
                        Hearing Aids &amp; Cochlear Implant Rehab
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/child-development-assessment"
                  className="block px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                >
                  Child Development Assessment
                </Link>

                {/* Mobile Parent Resources Accordion */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileResourcesOpen((prev) => !prev)}
                    className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                  >
                    <span>Parent Resources</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileResourcesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {mobileResourcesOpen && (
                    <div className="pl-4 mt-1 space-y-1 border-l-2 border-[#DFF4FF] ml-4">
                      <Link
                        to="/parent-resources"
                        className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#123C78] hover:bg-[#F5FAFF]"
                      >
                        Parent Resource Centre
                      </Link>
                      <Link
                        to="/parent-guidance"
                        className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#123C78] hover:bg-[#F5FAFF]"
                      >
                        Parent Guidance
                      </Link>
                      <Link
                        to="/concerns-we-support"
                        className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#123C78] hover:bg-[#F5FAFF]"
                      >
                        Child Development Concerns We Support
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/blogs"
                  className="block px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                >
                  Blogs
                </Link>

                <Link
                  to="/contact"
                  className="block px-4 py-2.5 rounded-2xl font-bold text-[#123C78] hover:bg-[#DFF4FF]"
                >
                  Contact
                </Link>

                <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#25D366] text-white font-extrabold text-sm"
                  >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>WhatsApp Us</span>
                  </a>
                  <Link
                    to="/book-appointment"
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-[#087CC1] text-white font-extrabold text-sm"
                  >
                    <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                    <span>BOOK AN ASSESSMENT</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
