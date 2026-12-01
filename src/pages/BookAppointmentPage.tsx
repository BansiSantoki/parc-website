import { Phone, MapPin, ShieldCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AppointmentForm from '../components/AppointmentForm';
import FAQSection from '../components/FAQSection';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { DEFAULT_WHATSAPP_URL, SITE_CONFIG } from '../data/siteConfig';

export default function BookAppointmentPage() {
  return (
    <>
      <SEOHead
        title="Book a Child Development Assessment in Nashik | PARC"
        description="Book a child development, hearing, speech, occupational therapy, sensory integration or special education assessment enquiry with PARC Nashik on WhatsApp (+91 9175813525)."
        path="/book-appointment"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Book an Appointment' }]} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
                Appointment Enquiry
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-[44px] text-[#123C78] leading-tight">
                Book a Child Development Assessment
              </h1>
              <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                Not sure which therapy your child needs? You don&apos;t have to decide alone.
                Start with an assessment enquiry on WhatsApp and our PARC team will guide you.
              </p>

              <div className="bg-white rounded-4xl p-6 border border-[#087CC1]/15 shadow-soft space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#75C943] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#123C78]/85">
                    <strong>Direct WhatsApp Connection:</strong> Submitting this form prepares your
                    enquiry message and opens WhatsApp directly with PARC ({SITE_CONFIG.phoneDisplay}).
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#E91E8F] shrink-0 mt-0.5" />
                  <p className="text-sm text-[#123C78]/85">{SITE_CONFIG.addressFull}</p>
                </div>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DFF4FF] text-[#123C78] font-bold text-sm hover:bg-[#087CC1] hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{SITE_CONFIG.phoneDisplay}</span>
                  </a>
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-bold text-sm hover:bg-[#1EBE5D] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Direct WhatsApp Chat</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AppointmentForm />
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
