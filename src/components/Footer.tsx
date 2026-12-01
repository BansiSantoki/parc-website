import { Link } from 'react-router-dom';
import { Phone, MapPin, ArrowUpRight, BookOpen, HeartHandshake } from 'lucide-react';
import { SITE_CONFIG, DEFAULT_WHATSAPP_URL } from '../data/siteConfig';
import { CORE_SERVICES } from '../data/servicesData';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  return (
    <footer className="relative mt-16 text-white overflow-hidden">
      {/* Organic Top Wave */}
      <div className="w-full overflow-hidden leading-none bg-transparent -mb-1" aria-hidden="true">
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-20"
          preserveAspectRatio="none"
        >
          <path
            d="M0 45C240 95 480 0 720 45C960 90 1200 10 1440 48V90H0V45Z"
            fill="#123C78"
          />
        </svg>
      </div>

      <div className="relative bg-gradient-to-br from-[#123C78] via-[#0F4B8E] to-[#087CC1] pt-12 pb-10 px-4 sm:px-6">
        {/* Decorative background blobs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-10 w-64 h-64 rounded-full bg-[#FFC928]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 w-72 h-72 rounded-full bg-[#DFF4FF]/10 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <Link to="/" className="inline-block bg-white rounded-3xl p-2.5 shadow-soft">
                <img
                  src="/images/parc-logo.webp"
                  alt="PARC – Pediatric Audiological Rehabilitation Center Logo"
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <div>
                <p className="font-display font-extrabold text-lg text-[#FFC928]">
                  {SITE_CONFIG.tagline}
                </p>
                <p className="mt-2.5 text-sm text-[#DFF4FF]/90 leading-relaxed">
                  PARC – Pediatric Audiological Rehabilitation Center is a multidisciplinary
                  pediatric rehabilitation centre in Nashik bringing audiology, speech &amp; language
                  therapy, occupational therapy, sensory integration, special education and early
                  intervention together under one coordinated care model.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp PARC</span>
                </a>
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFC928] hover:bg-[#FFD858] text-[#123C78] font-extrabold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <span>Book Assessment</span>
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-extrabold text-base text-[#FFC928] mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DFF4FF]">
                <li>
                  <Link to="/" className="hover:text-white hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white hover:underline">
                    About PARC
                  </Link>
                </li>
                <li>
                  <Link
                    to="/child-development-assessment"
                    className="hover:text-white hover:underline"
                  >
                    Child Development Assessment
                  </Link>
                </li>
                <li>
                  <Link to="/concerns-we-support" className="hover:text-white hover:underline">
                    Concerns We Support
                  </Link>
                </li>
                <li>
                  <Link to="/parent-guidance" className="hover:text-white hover:underline">
                    Parent Guidance
                  </Link>
                </li>
                <li>
                  <Link to="/book-appointment" className="hover:text-white hover:underline">
                    Book an Appointment
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white hover:underline">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Core Services */}
            <div className="lg:col-span-3">
              <h3 className="font-display font-extrabold text-base text-[#FFC928] mb-4">
                Core Services
              </h3>
              <ul className="space-y-2.5 text-sm text-[#DFF4FF]">
                {CORE_SERVICES.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      to={svc.route}
                      className="inline-flex items-center gap-2 hover:text-white hover:underline"
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: svc.accentColor }}
                      />
                      <span>{svc.title}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/hearing-aids-cochlear-implant-rehabilitation"
                    className="inline-flex items-center gap-2 hover:text-white hover:underline"
                  >
                    <span className="w-2 h-2 rounded-full shrink-0 bg-[#FFC928]" />
                    <span>Hearing Aids &amp; Cochlear Implant Rehab</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Parent Education & Contact */}
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h3 className="font-display font-extrabold text-base text-[#FFC928] mb-3">
                  Parent Resources &amp; Blogs
                </h3>
                <ul className="space-y-2 text-sm text-[#DFF4FF]">
                  <li>
                    <Link
                      to="/parent-resources"
                      className="inline-flex items-center gap-2 hover:text-white hover:underline"
                    >
                      <HeartHandshake className="w-4 h-4 text-[#FFC928]" />
                      <span>Parent Education Centre</span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blogs"
                      className="inline-flex items-center gap-2 hover:text-white hover:underline"
                    >
                      <BookOpen className="w-4 h-4 text-[#FFC928]" />
                      <span>All 25 Parent Guides &amp; Blogs</span>
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-display font-extrabold text-base text-[#FFC928] mb-3">
                  Visit PARC Nashik
                </h3>
                <div className="space-y-3 text-sm text-[#DFF4FF]">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-center gap-2.5 font-bold text-white hover:text-[#FFC928] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#FFC928] shrink-0" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#FFC928] shrink-0 mt-1" />
                    <address className="not-italic leading-relaxed">
                      {SITE_CONFIG.addressLines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </address>
                  </div>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FFC928] hover:text-white transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DFF4FF]/80">
            <p>
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandFull}, Nashik. All rights
              reserved.
            </p>
            <p className="text-center sm:text-right">
              Pediatric Audiology &bull; Speech &amp; Language &bull; Occupational Therapy &bull;
              Sensory Integration &bull; Special Education
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
