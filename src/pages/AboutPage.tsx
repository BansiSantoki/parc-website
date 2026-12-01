import { Link } from 'react-router-dom';
import { Eye, Compass, CheckCircle2, ArrowRight, CalendarCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import PrinciplesSection from '../components/home/PrinciplesSection';
import LeadGenerationBanner from '../components/LeadGenerationBanner';
import { CORE_BRAND_FLOW } from '../data/siteConfig';

const INTERCONNECTED = [
  { text: 'Hearing affects communication.', color: '#087CC1' },
  { text: 'Communication affects learning.', color: '#E91E8F' },
  { text: 'Sensory processing can affect participation.', color: '#75C943' },
  { text: 'Motor skills influence everyday independence.', color: '#FF9638' },
  { text: 'Learning influences school participation.', color: '#123C78' },
];

const MISSION_PILLARS = [
  'Early identification',
  'Accurate assessment',
  'Individualised intervention',
  'Family involvement',
  'Progress monitoring',
  'Functional outcomes',
];

export default function AboutPage() {
  return (
    <>
      <SEOHead
        title="About PARC Pediatric Audiological Rehabilitation Center Nashik"
        description="Learn about PARC – Pediatric Audiological Rehabilitation Center in Nashik. A multidisciplinary child development centre bringing audiology, speech, OT, sensory integration and special education together."
        path="/about"
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#DFF4FF]/80 to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'About PARC' }]} />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
                About Us &bull; Nashik, Maharashtra
              </span>
              <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
                PARC – Pediatric Audiological Rehabilitation Center
              </h1>
              <p className="text-lg sm:text-xl font-bold text-[#087CC1]">
                PARC is a multidisciplinary pediatric rehabilitation centre in Nashik created around
                one simple idea:
              </p>
              <blockquote className="p-5 rounded-3xl bg-white border-l-4 border-[#FFC928] shadow-soft font-display font-black text-xl sm:text-2xl text-[#123C78]">
                Children do not develop in separate departments. Their development is
                interconnected.
              </blockquote>
              <p className="text-base text-[#123C78]/85 leading-relaxed">
                Therefore, our approach brings different professionals and developmental areas
                together—so families receive coordinated care instead of fragmented advice.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
                <img
                  src="/images/multidisciplinary-team.webp"
                  alt="PARC multidisciplinary pediatric team collaborating with a happy Indian child in Nashik"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Interconnected Development Matters */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-[2.5rem] overflow-hidden border-4 border-[#DFF4FF] shadow-soft bg-white">
              <img
                src="/images/hero-family-reading.webp"
                alt="Indian family reading with a pediatric therapist at PARC Nashik"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78]">
              How Developmental Areas Connect
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {INTERCONNECTED.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 p-4 rounded-3xl bg-[#F5FAFF] border border-[#087CC1]/10"
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="font-display font-bold text-[#123C78]">{item.text}</span>
                </div>
              ))}
            </div>

            {/* Vision & Mission */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
              <div className="rounded-4xl p-6 bg-gradient-to-br from-[#DFF4FF] to-white border border-[#087CC1]/15 shadow-soft">
                <div className="w-11 h-11 rounded-2xl bg-[#087CC1] text-white flex items-center justify-center mb-3">
                  <Eye className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-xl text-[#123C78] mb-2">Our Vision</h3>
                <p className="text-sm sm:text-base text-[#123C78]/85 leading-relaxed">
                  To create a child-centred environment where every child receives the opportunity
                  to hear, communicate, learn, participate and grow.
                </p>
              </div>

              <div className="rounded-4xl p-6 bg-gradient-to-br from-[#FFF8DF] to-white border border-[#FFC928]/30 shadow-soft">
                <div className="w-11 h-11 rounded-2xl bg-[#FFC928] text-[#123C78] flex items-center justify-center mb-3">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-xl text-[#123C78] mb-2">Our Mission</h3>
                <p className="text-sm sm:text-base text-[#123C78]/85 leading-relaxed">
                  To provide accessible, evidence-informed and individualised pediatric
                  rehabilitation services through a coordinated multidisciplinary approach.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Support Pillars + Core Brand Message */}
      <section className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="bg-white rounded-[2.5rem] p-7 sm:p-10 border border-[#087CC1]/15 shadow-soft">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78] mb-6">
              We Aim to Support Children and Families Through:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {MISSION_PILLARS.map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-[#F5FAFF] border border-[#087CC1]/10"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#75C943] shrink-0" />
                  <span className="font-display font-extrabold text-[#123C78]">{pillar}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Brand Message */}
          <div className="text-center space-y-6">
            <h2 className="font-display font-black text-2xl sm:text-3xl text-[#123C78]">
              Hear Better. Communicate Better. Learn Better. Live Better.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {CORE_BRAND_FLOW.map((item) => (
                <Link
                  key={item.step}
                  to={item.link}
                  className="rounded-3xl p-5 text-left border border-white shadow-soft hover:-translate-y-1 transition-all"
                  style={{ backgroundColor: item.bg }}
                >
                  <p
                    className="font-display font-black text-lg"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </p>
                  <p className="text-sm font-bold text-[#123C78] mt-1">{item.subtitle}</p>
                  <span
                    className="mt-3 inline-flex items-center gap-1 text-xs font-extrabold"
                    style={{ color: item.color }}
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
            <div>
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-glow-blue transition-all"
              >
                <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                <span>BOOK A CHILD DEVELOPMENT ASSESSMENT</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PrinciplesSection />
      <LeadGenerationBanner />
    </>
  );
}
