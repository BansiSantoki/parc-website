import SEOHead from '../components/SEOHead';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactSection from '../components/ContactSection';

export default function ContactPage() {
  return (
    <>
      <SEOHead
        title="Contact PARC Nashik | Book Child Assessment via WhatsApp"
        description="Contact PARC – Pediatric Audiological Rehabilitation Center at Roongtha Shopping Hub, Indira Nagar, Nashik. Call or WhatsApp +91 9175813525."
        path="/contact"
        includeLocalBusiness
      />

      <section className="bg-gradient-to-b from-[#DFF4FF] to-[#F5FAFF] pt-10 pb-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          <div className="max-w-3xl space-y-3">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
              Contact PARC Nashik
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-[#123C78] leading-tight">
              Connect With PARC in Indira Nagar, Nashik
            </h1>
            <p className="text-base sm:text-lg text-[#123C78]/85">
              Reach out to our team by phone, WhatsApp, or visit us at Roongtha Shopping Hub,
              Indira Nagar, Nashik.
            </p>
          </div>
        </div>
      </section>

      <div className="bg-[#F5FAFF]">
        <ContactSection />
      </div>
    </>
  );
}
