import { Link } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../data/siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

interface LeadGenerationBannerProps {
  ctaLabel?: string;
}

export default function LeadGenerationBanner({
  ctaLabel = 'BOOK AN ASSESSMENT',
}: LeadGenerationBannerProps) {
  return (
    <section className="py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto relative overflow-hidden rounded-5xl bg-gradient-to-br from-[#087CC1] via-[#0B66A6] to-[#123C78] p-8 sm:p-12 text-white shadow-soft-lg">
        {/* Decorative background bubbles */}
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-12 w-56 h-56 rounded-full bg-[#FFC928]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#DFF4FF]/15 blur-2xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFC928] text-[#123C78] font-extrabold text-xs uppercase tracking-wider mb-4">
              Start With Understanding
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight">
              Concerned About Your Child&apos;s Development?
            </h2>
            <p className="mt-3 text-[#DFF4FF] text-base sm:text-lg leading-relaxed">
              You don&apos;t have to figure everything out alone. If you have concerns about your
              child&apos;s <strong className="text-white">hearing, speech, language, communication,
              learning, sensory processing, motor skills or development</strong>, start with an
              assessment.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3.5 shrink-0">
            <Link
              to="/book-appointment"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#FFC928] hover:bg-[#FFD858] text-[#123C78] font-display font-extrabold text-sm sm:text-base shadow-glow-yellow transition-all hover:-translate-y-0.5"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>{ctaLabel}</span>
            </Link>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-sm sm:text-base shadow-lg transition-all hover:-translate-y-0.5"
            >
              <WhatsAppIcon className="w-5 h-5" />
              <span>CHAT WITH PARC ON WHATSAPP</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
