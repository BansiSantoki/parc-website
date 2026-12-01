import { Link } from 'react-router-dom';
import { CheckCircle2, CalendarCheck, ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AppointmentForm from '../components/AppointmentForm';
import FAQSection from '../components/FAQSection';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { CORE_SERVICES, EARLY_INTERVENTION_STEPS, ServicePageData } from '../data/servicesData';
import { buildWhatsAppUrl } from '../data/siteConfig';

interface ServiceDetailPageProps {
  slug: string;
}

export default function ServiceDetailPage({ slug }: ServiceDetailPageProps) {
  const service: ServicePageData =
    CORE_SERVICES.find((s) => s.slug === slug) ?? CORE_SERVICES[0];

  const otherServices = CORE_SERVICES.filter((s) => s.slug !== service.slug);

  const serviceWhatsAppUrl = buildWhatsAppUrl(
    `Hello PARC Team,\n\nI would like to enquire about ${service.title} for my child at PARC, Nashik.\n\nPlease guide me regarding an assessment.\n\nThank you.`
  );

  return (
    <>
      <SEOHead
        title={service.seoTitle}
        description={service.metaDescription}
        path={service.route}
      />

      {/* Hero */}
      <section
        className="pt-10 pb-14 px-4 sm:px-6"
        style={{
          background: `linear-gradient(180deg, ${service.softBg} 0%, #F5FAFF 100%)`,
        }}
      >
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs
            items={[{ label: 'Services', to: '/child-development-assessment' }, { label: service.title }]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-white font-extrabold text-xs uppercase tracking-wider shadow-sm"
                style={{ backgroundColor: service.accentColor }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {service.title} &bull; PARC Nashik
                </span>
              </span>

              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
                {service.h1}
              </h1>

              <div className="space-y-3 text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                {service.introParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
                <a
                  href="#book-service"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-white font-display font-extrabold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: service.accentColor }}
                >
                  <CalendarCheck className="w-5 h-5" />
                  <span>{service.ctaText}</span>
                </a>
                <a
                  href={serviceWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-sm shadow-lg transition-transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-5 h-5" />
                  <span>WHATSAPP PARC</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas / Services Included + Philosophy Highlight */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78] mb-6">
              {service.listHeading}
            </h2>

            {service.slug === 'early-intervention' ? (
              /* Interactive Vertical 8-Step Early Intervention Process */
              <div className="space-y-3">
                {EARLY_INTERVENTION_STEPS.map((step, idx) => (
                  <div key={step.title} className="flex flex-col items-stretch">
                    <div className="flex items-center gap-4 p-4 rounded-3xl bg-[#F5FAFF] border border-[#087CC1]/15 shadow-sm">
                      <span
                        className="w-10 h-10 rounded-2xl text-white font-display font-black text-sm flex items-center justify-center shrink-0"
                        style={{ backgroundColor: step.color }}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display font-extrabold text-base sm:text-lg text-[#123C78]">
                        {step.title}
                      </span>
                    </div>
                    {idx < EARLY_INTERVENTION_STEPS.length - 1 && (
                      <div className="pl-8 py-1 text-[#087CC1]">
                        <ArrowDown className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.items.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-4 rounded-3xl bg-[#F5FAFF] border border-[#087CC1]/10"
                  >
                    <CheckCircle2
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: service.accentColor }}
                    />
                    <span className="font-semibold text-sm sm:text-base text-[#123C78]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: Philosophy / Goal Card + Related Services */}
          <div className="lg:col-span-5 space-y-6">
            <div
              className="rounded-[2.2rem] p-7 sm:p-8 border-2 shadow-soft"
              style={{
                backgroundColor: service.softBg,
                borderColor: service.accentColor,
              }}
            >
              {service.highlightHeading && (
                <p
                  className="text-xs font-black uppercase tracking-wider mb-2"
                  style={{ color: service.accentColor }}
                >
                  {service.highlightHeading}
                </p>
              )}
              <blockquote className="font-display font-black text-2xl text-[#123C78] leading-snug">
                &ldquo;{service.highlightQuote}&rdquo;
              </blockquote>
              {service.highlightBody && (
                <p className="mt-3 text-sm sm:text-base text-[#123C78]/85 leading-relaxed">
                  {service.highlightBody}
                </p>
              )}
            </div>

            {service.slug === 'pediatric-audiology' && (
              <div className="rounded-4xl p-6 bg-gradient-to-br from-[#123C78] to-[#087CC1] text-white space-y-3 shadow-soft">
                <h3 className="font-display font-black text-xl">
                  Hearing Aids &amp; Cochlear Implant Rehabilitation
                </h3>
                <p className="text-sm text-[#DFF4FF]">
                  Looking for dedicated auditory training, hearing aid follow-up or cochlear implant
                  rehabilitation?
                </p>
                <Link
                  to="/hearing-aids-cochlear-implant-rehabilitation"
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#FFC928] hover:underline"
                >
                  <span>Explore Hearing Rehabilitation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            <div className="rounded-4xl p-6 bg-[#F5FAFF] border border-[#087CC1]/15">
              <h3 className="font-display font-black text-lg text-[#123C78] mb-3">
                Other Multidisciplinary Services at PARC
              </h3>
              <div className="space-y-2">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    to={other.route}
                    className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white hover:bg-[#DFF4FF] text-sm font-bold text-[#123C78] transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: other.accentColor }}
                      />
                      <span>{other.title}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#087CC1]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Booking Form */}
      <section id="book-service" className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm
            defaultConcern={service.relatedConcern}
            heading={`Enquire About ${service.title}`}
            subheading={`Complete the form below to send a ${service.title} appointment enquiry to PARC Nashik on WhatsApp.`}
          />
        </div>
      </section>

      <FAQSection />
    </>
  );
}
