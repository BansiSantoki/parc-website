import { Link } from 'react-router-dom';
import { CalendarCheck, Sparkles, MapPin, Phone } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import WhyChoosePARC from '../components/home/WhyChoosePARC';
import ServicesSection from '../components/home/ServicesSection';
import MultidisciplinarySection from '../components/home/MultidisciplinarySection';
import AssessmentSection from '../components/home/AssessmentSection';
import ParentFirstSection from '../components/home/ParentFirstSection';
import PrinciplesSection from '../components/home/PrinciplesSection';
import LeadGenerationBanner from '../components/LeadGenerationBanner';
import BlogSection from '../components/home/BlogSection';
import FAQSection from '../components/FAQSection';
import AppointmentForm from '../components/AppointmentForm';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { DEFAULT_WHATSAPP_URL, SITE_CONFIG } from '../data/siteConfig';

export default function HomePage() {
  return (
    <>
      <SEOHead
        title="Pediatric Audiology, Speech & OT Centre in Nashik | PARC"
        description="PARC Pediatric Audiological Rehabilitation Center is a multidisciplinary pediatric rehabilitation centre in Nashik offering audiology, speech therapy, occupational therapy, sensory integration, special education and early intervention."
        path="/"
        includeLocalBusiness
      />

      <HeroSection />
      <AboutSection />
      <WhyChoosePARC />
      <ServicesSection />
      <MultidisciplinarySection />
      <AssessmentSection />
      <ParentFirstSection />
      <PrinciplesSection />
      <LeadGenerationBanner />
      <BlogSection />
      <FAQSection />

      {/* Strong Local SEO Homepage Section (from DOCX Section 28) */}
      <section className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-6xl mx-auto rounded-[2.6rem] bg-white p-8 sm:p-12 border border-[#087CC1]/15 shadow-soft">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-[#FFC928]" />
              <span>Multidisciplinary Care in Nashik</span>
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78]">
              Looking for the Right Child Therapy in Nashik?
            </h2>
            <p className="text-base sm:text-lg text-[#123C78]/80 leading-relaxed">
              Whether your child needs support with hearing, speech, language, communication,
              sensory processing, occupational skills or learning, knowing where to begin can be
              difficult. At PARC, you can start with an appropriate assessment and understand which
              areas may require support.
            </p>
            <p className="font-display font-black text-xl sm:text-2xl text-[#087CC1]">
              One Centre. Multiple Specialities. A Connected Plan.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#123C78]">
              <Link to="/services/pediatric-audiology" className="px-3.5 py-1.5 rounded-full bg-[#DFF4FF] hover:bg-[#087CC1] hover:text-white transition-colors">
                Pediatric Audiology
              </Link>
              <Link to="/services/speech-language-therapy" className="px-3.5 py-1.5 rounded-full bg-[#FCE7F3] hover:bg-[#E91E8F] hover:text-white transition-colors">
                Speech &amp; Language Therapy
              </Link>
              <Link to="/services/occupational-therapy" className="px-3.5 py-1.5 rounded-full bg-[#FFF1E2] hover:bg-[#FF9638] hover:text-white transition-colors">
                Occupational Therapy
              </Link>
              <Link to="/services/sensory-integration" className="px-3.5 py-1.5 rounded-full bg-[#ECF9E2] hover:bg-[#75C943] hover:text-white transition-colors">
                Sensory Integration
              </Link>
              <Link to="/services/special-education" className="px-3.5 py-1.5 rounded-full bg-[#DFF4FF] hover:bg-[#087CC1] hover:text-white transition-colors">
                Special Education
              </Link>
              <Link to="/services/early-intervention" className="px-3.5 py-1.5 rounded-full bg-[#FFF8DF] hover:bg-[#FFC928] transition-colors">
                Early Intervention
              </Link>
            </div>
            <div className="pt-3">
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm sm:text-base shadow-glow-blue transition-all hover:-translate-y-0.5"
              >
                <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                <span>BOOK YOUR CHILD&apos;S ASSESSMENT</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Booking & Location Strip */}
      <section className="py-12 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC928]/25 text-[#123C78] font-extrabold text-xs uppercase tracking-wider">
              Book Via WhatsApp
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78] leading-tight">
              Start Your Child&apos;s Assessment Enquiry Today
            </h2>
            <p className="text-base text-[#123C78]/80 leading-relaxed">
              Share your child&apos;s name, age and main concern using the enquiry form. WhatsApp
              will open with your message ready to send directly to our Nashik centre team.
            </p>
            <div className="space-y-3 bg-[#F5FAFF] rounded-3xl p-5 border border-[#087CC1]/10">
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-3 font-display font-extrabold text-lg text-[#123C78] hover:text-[#087CC1]"
              >
                <Phone className="w-5 h-5 text-[#087CC1]" />
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-sm font-semibold text-[#123C78]/80 hover:text-[#087CC1]"
              >
                <MapPin className="w-5 h-5 text-[#E91E8F] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.addressFull}</span>
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <AppointmentForm compact />
          </div>
        </div>
      </section>

      {/* Homepage Closing Section (Section 18 / DOCX 30) */}
      <section className="py-16 px-4 sm:px-6 bg-gradient-to-b from-white to-[#DFF4FF]/60">
        <div className="max-w-5xl mx-auto text-center space-y-5">
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[44px] text-[#123C78] leading-tight">
            Every Child Has a Voice. Every Child Has Potential.
          </h2>
          <div className="space-y-3 text-base sm:text-lg text-[#123C78]/85 max-w-3xl mx-auto leading-relaxed">
            <p>
              At PARC, our role is to understand where your child is today, identify areas that
              may need support and work together with your family toward meaningful developmental
              goals.
            </p>
            <p className="font-semibold text-[#123C78]">
              Because progress isn&apos;t just about therapy sessions.
            </p>
            <p>
              It&apos;s about helping a child communicate at home, participate at school, play with
              confidence and become increasingly independent in everyday life.
            </p>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/book-appointment"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-base shadow-glow-blue transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
              <span>BOOK AN ASSESSMENT</span>
            </Link>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-base shadow-lg transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>WHATSAPP PARC</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
