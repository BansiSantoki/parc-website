import { DEFAULT_WHATSAPP_URL } from '../data/siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3">
      <a
        href={DEFAULT_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PARC on WhatsApp (+91 9175813525)"
        className="group relative flex items-center gap-2.5 rounded-full bg-[#25D366] text-white px-4 py-3.5 sm:px-5 sm:py-3.5 shadow-xl hover:bg-[#1EBE5D] transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#25D366]/40"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring -z-10"
        />
        <WhatsAppIcon className="w-6 h-6 shrink-0" />
        <span className="hidden sm:inline font-display font-extrabold text-sm tracking-wide">
          WhatsApp PARC
        </span>
      </a>
    </div>
  );
}
