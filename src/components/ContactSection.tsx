import { Phone, MapPin, Navigation, ExternalLink } from 'lucide-react';
import { SITE_CONFIG, DEFAULT_WHATSAPP_URL } from '../data/siteConfig';
import WhatsAppIcon from './WhatsAppIcon';
import AppointmentForm from './AppointmentForm';

export default function ContactSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Clinic Location Details & Embedded Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-4xl p-6 sm:p-8 border border-[#087CC1]/15 shadow-soft space-y-6">
            <div>
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#DFF4FF] text-[#087CC1] text-xs font-extrabold uppercase tracking-wider mb-3">
                Visit PARC in Nashik
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78]">
                {SITE_CONFIG.brandFull}
              </h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-3xl bg-[#F5FAFF]">
                <span className="w-11 h-11 rounded-2xl bg-[#087CC1] text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#123C78]/65">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="font-display font-black text-xl text-[#123C78] hover:text-[#087CC1] transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-3xl bg-[#F5FAFF]">
                <span className="w-11 h-11 rounded-2xl bg-[#FFC928] text-[#123C78] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#123C78]/65">
                    Centre Address
                  </p>
                  <address className="not-italic text-sm sm:text-base font-semibold text-[#123C78] leading-relaxed mt-0.5">
                    {SITE_CONFIG.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </address>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-sm shadow-md transition-all"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>WhatsApp PARC</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-md transition-all"
              >
                <Navigation className="w-4 h-4 text-[#FFC928]" />
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-4xl overflow-hidden border-4 border-white shadow-soft-lg bg-white">
            <iframe
              title="PARC Pediatric Audiological Rehabilitation Center Location Map in Indira Nagar, Nashik"
              src={SITE_CONFIG.googleMapsEmbedUrl}
              className="w-full h-72 sm:h-80 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>

        {/* Right: WhatsApp Appointment & Contact Form */}
        <div className="lg:col-span-7">
          <AppointmentForm
            heading="Send an Appointment or Enquiry on WhatsApp"
            subheading="Fill in your child's details and main concern below to open WhatsApp with your prefilled enquiry message for PARC, Nashik."
          />
        </div>
      </div>
    </section>
  );
}
