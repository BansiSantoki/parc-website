import { useState, FormEvent } from 'react';
import { AlertCircle, ExternalLink, CheckCircle2 } from 'lucide-react';
import { MAIN_CONCERN_OPTIONS, buildWhatsAppUrl, SITE_CONFIG } from '../data/siteConfig';
import WhatsAppIcon from './WhatsAppIcon';

interface AppointmentFormProps {
  defaultConcern?: string;
  heading?: string;
  subheading?: string;
  compact?: boolean;
}

interface FormErrors {
  childName?: string;
  childAge?: string;
  parentName?: string;
  mobile?: string;
  concern?: string;
}

export default function AppointmentForm({
  defaultConcern = '',
  heading = 'Talk to Our Team',
  subheading = 'Share a few details below and send your enquiry directly to PARC on WhatsApp. Our team will guide you regarding the assessment.',
  compact = false,
}: AppointmentFormProps) {
  const [childName, setChildName] = useState('');
  const [childAge, setChildAge] = useState('');
  const [parentName, setParentName] = useState('');
  const [mobile, setMobile] = useState('');
  const [concern, setConcern] = useState(defaultConcern);
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!childName.trim()) next.childName = "Please enter your child's name.";
    if (!childAge.trim()) next.childAge = "Please enter your child's age (e.g., 3 years or 18 months).";
    if (!parentName.trim()) next.parentName = 'Please enter parent or guardian name.';
    const digitsOnly = mobile.replace(/\D/g, '');
    if (!digitsOnly) {
      next.mobile = 'Please enter your mobile number.';
    } else if (digitsOnly.length < 10) {
      next.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    if (!concern) next.concern = 'Please select your main concern.';
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = `Hello PARC Team,

I would like to book an appointment for my child.

Child's Name: ${childName.trim()}
Child's Age: ${childAge.trim()}
Parent Name: ${parentName.trim()}
Mobile: ${mobile.trim()}
Main Concern: ${concern}

Please guide me regarding the appointment.

Thank you.`;

    const url = buildWhatsAppUrl(message);
    setOpenedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`bg-white rounded-4xl border border-[#087CC1]/15 shadow-soft-lg ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="mb-6">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#DFF4FF] text-[#087CC1] text-xs font-extrabold uppercase tracking-wider mb-3">
          <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
          <span>WhatsApp Appointment Enquiry</span>
        </span>
        <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#123C78]">
          {heading}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-[#123C78]/75">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="parc-child-name"
              className="block text-sm font-bold text-[#123C78] mb-1.5"
            >
              Child&apos;s Name <span className="text-[#E91E8F]">*</span>
            </label>
            <input
              id="parc-child-name"
              type="text"
              value={childName}
              onChange={(e) => {
                setChildName(e.target.value);
                if (errors.childName) setErrors({ ...errors, childName: undefined });
              }}
              placeholder="e.g., Aarav"
              className={`w-full px-4 py-3 rounded-2xl border text-[#123C78] bg-[#F5FAFF] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.childName
                  ? 'border-[#E91E8F] focus:ring-[#E91E8F]/30'
                  : 'border-[#087CC1]/20 focus:border-[#087CC1] focus:ring-[#087CC1]/25'
              }`}
            />
            {errors.childName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#E91E8F]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.childName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="parc-child-age"
              className="block text-sm font-bold text-[#123C78] mb-1.5"
            >
              Child&apos;s Age <span className="text-[#E91E8F]">*</span>
            </label>
            <input
              id="parc-child-age"
              type="text"
              value={childAge}
              onChange={(e) => {
                setChildAge(e.target.value);
                if (errors.childAge) setErrors({ ...errors, childAge: undefined });
              }}
              placeholder="e.g., 3 years / 18 months"
              className={`w-full px-4 py-3 rounded-2xl border text-[#123C78] bg-[#F5FAFF] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.childAge
                  ? 'border-[#E91E8F] focus:ring-[#E91E8F]/30'
                  : 'border-[#087CC1]/20 focus:border-[#087CC1] focus:ring-[#087CC1]/25'
              }`}
            />
            {errors.childAge && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#E91E8F]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.childAge}</span>
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="parc-parent-name"
              className="block text-sm font-bold text-[#123C78] mb-1.5"
            >
              Parent / Guardian Name <span className="text-[#E91E8F]">*</span>
            </label>
            <input
              id="parc-parent-name"
              type="text"
              value={parentName}
              onChange={(e) => {
                setParentName(e.target.value);
                if (errors.parentName) setErrors({ ...errors, parentName: undefined });
              }}
              placeholder="e.g., Priya Kulkarni"
              className={`w-full px-4 py-3 rounded-2xl border text-[#123C78] bg-[#F5FAFF] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.parentName
                  ? 'border-[#E91E8F] focus:ring-[#E91E8F]/30'
                  : 'border-[#087CC1]/20 focus:border-[#087CC1] focus:ring-[#087CC1]/25'
              }`}
            />
            {errors.parentName && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#E91E8F]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.parentName}</span>
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="parc-mobile"
              className="block text-sm font-bold text-[#123C78] mb-1.5"
            >
              Mobile Number <span className="text-[#E91E8F]">*</span>
            </label>
            <input
              id="parc-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value);
                if (errors.mobile) setErrors({ ...errors, mobile: undefined });
              }}
              placeholder="e.g., 98XXXXXXXX"
              className={`w-full px-4 py-3 rounded-2xl border text-[#123C78] bg-[#F5FAFF] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.mobile
                  ? 'border-[#E91E8F] focus:ring-[#E91E8F]/30'
                  : 'border-[#087CC1]/20 focus:border-[#087CC1] focus:ring-[#087CC1]/25'
              }`}
            />
            {errors.mobile && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#E91E8F]">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                <span>{errors.mobile}</span>
              </p>
            )}
          </div>
        </div>

        {/* Main Concern Options */}
        <div>
          <span className="block text-sm font-bold text-[#123C78] mb-2">
            What is your main concern? <span className="text-[#E91E8F]">*</span>
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {MAIN_CONCERN_OPTIONS.map((option) => {
              const selected = concern === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setConcern(option);
                    if (errors.concern) setErrors({ ...errors, concern: undefined });
                  }}
                  className={`px-3 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-left border transition-all flex items-center gap-2 ${
                    selected
                      ? 'bg-[#087CC1] text-white border-[#087CC1] shadow-sm'
                      : 'bg-[#F5FAFF] text-[#123C78] border-[#087CC1]/15 hover:border-[#087CC1]/50 hover:bg-[#DFF4FF]/60'
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded border shrink-0 flex items-center justify-center ${
                      selected ? 'bg-[#FFC928] border-[#FFC928]' : 'border-[#087CC1]/40 bg-white'
                    }`}
                  >
                    {selected && <span className="w-1.5 h-1.5 rounded-full bg-[#123C78]" />}
                  </span>
                  <span className="leading-tight">{option}</span>
                </button>
              );
            })}
          </div>
          {errors.concern && (
            <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-[#E91E8F]">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.concern}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full mt-2 inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
        >
          <WhatsAppIcon className="w-6 h-6 shrink-0" />
          <span>SEND ENQUIRY ON WHATSAPP</span>
        </button>

        {openedUrl && (
          <div className="mt-3 p-4 rounded-2xl bg-[#DFF4FF] border border-[#087CC1]/25 text-sm text-[#123C78] space-y-2">
            <div className="flex items-start gap-2 font-bold">
              <CheckCircle2 className="w-5 h-5 text-[#087CC1] shrink-0 mt-0.5" />
              <span>
                Your WhatsApp enquiry message has been prepared for PARC ({SITE_CONFIG.phoneDisplay}
                ). Please tap Send inside WhatsApp to connect with our team.
              </span>
            </div>
            <a
              href={openedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#087CC1] underline"
            >
              <span>If WhatsApp did not open automatically, click here to open it</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </form>
    </div>
  );
}
