import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import AssessmentSection from '../components/home/AssessmentSection';
import AboutSection from '../components/home/AboutSection';
import AppointmentForm from '../components/AppointmentForm';
import FAQSection from '../components/FAQSection';

export default function AssessmentPage() {
  return (
    <>
      <SEOHead
        title="Child Development Assessment in Nashik | PARC"
        description="Instead of guessing, start with an appropriate child development assessment at PARC Nashik across hearing, speech, language, motor skills, sensory processing and school readiness."
        path="/child-development-assessment"
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-white pt-10 pb-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Child Development Assessment' }]} />
          <div className="max-w-3xl space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
              Child Development Assessment in Nashik
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
              Understand Before You Intervene.
            </h1>
            <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
              Parents often ask: <strong>&ldquo;Is my child&apos;s development on track?&rdquo;</strong>{' '}
              Instead of guessing, start with an appropriate assessment. The assessment plan at
              PARC is selected according to the child&apos;s age and presenting concerns.
            </p>
          </div>
        </div>
      </section>

      <AssessmentSection />
      <AboutSection />

      <section className="py-14 px-4 sm:px-6 bg-[#F5FAFF]">
        <div className="max-w-4xl mx-auto">
          <AppointmentForm
            defaultConcern="Development"
            heading="Book a Child Development Assessment"
            subheading="Send your child's details to PARC Nashik on WhatsApp and our team will guide you regarding the assessment."
          />
        </div>
      </section>

      <FAQSection />
    </>
  );
}
