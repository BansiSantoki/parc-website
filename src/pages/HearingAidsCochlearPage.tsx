import { CheckCircle2, ArrowRight, CalendarCheck, Radio } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AppointmentForm from '../components/AppointmentForm';
import FAQSection from '../components/FAQSection';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { HEARING_REHAB_DATA } from '../data/servicesData';
import { buildWhatsAppUrl } from '../data/siteConfig';

export default function HearingAidsCochlearPage() {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello PARC Team,\n\nI would like to enquire about Hearing Aids / Cochlear Implant Rehabilitation for my child at PARC, Nashik.\n\nPlease guide me.\n\nThank you.'
  );

  return (
    <>
      <SEOHead
        title={HEARING_REHAB_DATA.seoTitle}
        description={HEARING_REHAB_DATA.metaDescription}
        path="/hearing-aids-cochlear-implant-rehabilitation"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[
              { label: 'Pediatric Audiology', to: '/services/pediatric-audiology' },
              { label: 'Hearing Aids & Cochlear Implant Rehabilitation' },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#087CC1] text-white font-extrabold text-xs uppercase tracking-wider">
                <Radio className="w-3.5 h-3.5 text-[#FFC928]" />
                <span>Hearing Aid &amp; Cochlear Implant Rehabilitation</span>
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
                {HEARING_REHAB_DATA.h1}
              </h1>
              <div className="space-y-3 text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                {HEARING_REHAB_DATA.intro.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {/* 6-Stage Rehabilitation Progression */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {HEARING_REHAB_DATA.journeyFlow.map((step, idx) => (
                  <div key={step} className="inline-flex items-center gap-2">
                    <span className="px-4 py-2 rounded-full bg-white border border-[#087CC1]/20 shadow-sm font-display font-extrabold text-xs sm:text-sm text-[#123C78]">
                      {step}
                    </span>
                    {idx < HEARING_REHAB_DATA.journeyFlow.length - 1 && (
                      <ArrowRight className="w-4 h-4 text-[#087CC1]" />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
                <a
                  href="#book-hearing-rehab"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-glow-blue transition-all"
                >
                  <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                  <span>BOOK A HEARING REHABILITATION CONSULTATION</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-sm shadow-lg transition-all"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WHATSAPP PARC</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
                <img
                  src={HEARING_REHAB_DATA.image}
                  alt={HEARING_REHAB_DATA.imageAlt}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78] mb-6 text-center">
            PARC Can Provide Support With:
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HEARING_REHAB_DATA.supportList.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 p-4 rounded-3xl bg-[#F5FAFF] border border-[#087CC1]/15"
              >
                <CheckCircle2 className="w-5 h-5 text-[#087CC1] shrink-0 mt-0.5" />
                <span className="font-bold text-sm sm:text-base text-[#123C78]">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="book-hearing-rehab" className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm
            defaultConcern="Hearing Aid / Cochlear Implant"
            heading="Enquire About Hearing Aids & Cochlear Implant Rehabilitation"
          />
        </div>
      </section>

      <FAQSection />
    </>
  );
}
