import { Link } from 'react-router-dom';
import { ArrowRight, CalendarCheck } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import { CONCERNS_LIST } from '../data/faqData';
import LeadGenerationBanner from '../components/LeadGenerationBanner';
import AppointmentForm from '../components/AppointmentForm';

export default function ConcernsPage() {
  return (
    <>
      <SEOHead
        title="Child Development Concerns We Support in Nashik | PARC"
        description="Explore child development concerns supported at PARC Nashik including hearing loss, speech delay, language delay, late talking, sensory processing, fine motor and learning difficulties."
        path="/concerns-we-support"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF]/80 to-[#F5FAFF] pt-10 pb-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Child Development Concerns We Support' }]} />
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
              Understanding Your Child
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
              Child Development Concerns We Support
            </h1>
            <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
              At PARC, we believe the first step is not to label the child—the first step is to
              understand the child. Explore the developmental areas our multidisciplinary team
              evaluates and supports in Nashik.
            </p>
            <div className="pt-2">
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

      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONCERNS_LIST.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="group rounded-4xl p-6 bg-[#F5FAFF] hover:bg-white border border-[#087CC1]/12 hover:border-[#087CC1]/40 shadow-sm hover:shadow-soft transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[11px] font-extrabold text-white mb-3"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.category}
                  </span>
                  <h2 className="font-display font-black text-lg text-[#123C78] group-hover:text-[#087CC1] transition-colors">
                    {item.name}
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#087CC1]">
                  <span>View Related Support</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LeadGenerationBanner ctaLabel="BOOK A CHILD DEVELOPMENT ASSESSMENT" />

      <section className="py-12 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm heading="Not Sure Where to Start? Talk to Our Team" />
        </div>
      </section>
    </>
  );
}
