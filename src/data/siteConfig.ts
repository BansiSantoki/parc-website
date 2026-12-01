export const SITE_CONFIG = {
  brandShort: 'PARC',
  brandFull: 'PARC – Pediatric Audiological Rehabilitation Center',
  tagline: 'Hear Better. Communicate Better. Learn Better. Live Better.',
  positioning:
    'Comprehensive Pediatric Audiology, Speech, Occupational Therapy, Special Education & Sensory Integration in Nashik',
  phoneDisplay: '+91 9175813525',
  phoneHref: 'tel:+919175813525',
  whatsappNumber: '919175813525',
  whatsappBaseUrl: 'https://wa.me/919175813525',
  addressLines: [
    'Shop No. 7040, 7th Floor,',
    'Roongtha Shopping Hub,',
    'Indira Nagar, Agra-Mumbai Highway,',
    'Nashik, Maharashtra 422009, India.'
  ],
  addressFull:
    'Shop No. 7040, 7th Floor, Roongtha Shopping Hub, Indira Nagar, Agra-Mumbai Highway, Nashik, Maharashtra 422009, India',
  googleMapsUrl: 'https://maps.app.goo.gl/4WWYQcaRed2tqJEA?g_st=awb',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Roongtha+Shopping+Hub,+Indira+Nagar,+Agra-Mumbai+Highway,+Nashik,+Maharashtra+422009&output=embed',
  gbpDescription:
    "PARC – Pediatric Audiological Rehabilitation Center is a multidisciplinary pediatric rehabilitation centre in Nashik offering pediatric audiology, child hearing assessment, speech and language therapy, occupational therapy, sensory integration, special education, early intervention and hearing rehabilitation services. Our child-centred approach focuses on understanding each child's individual strengths and needs and developing personalised intervention plans with family involvement.",
  canonicalBase: 'https://parcrehabnashik.com',
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello PARC Team,\n\nI would like to enquire about a child development assessment / therapy consultation at PARC, Nashik.\n\nPlease guide me regarding the next steps.\n\nThank you.'
);

export const CORE_BRAND_FLOW = [
  {
    step: 'HEAR',
    subtitle: 'Pediatric Audiology',
    color: '#087CC1',
    bg: '#DFF4FF',
    link: '/services/pediatric-audiology',
  },
  {
    step: 'COMMUNICATE',
    subtitle: 'Speech & Language',
    color: '#E91E8F',
    bg: '#FCE7F3',
    link: '/services/speech-language-therapy',
  },
  {
    step: 'DEVELOP',
    subtitle: 'Occupational & Sensory Skills',
    color: '#FF9638',
    bg: '#FFF1E2',
    link: '/services/occupational-therapy',
  },
  {
    step: 'LEARN',
    subtitle: 'Special Education',
    color: '#75C943',
    bg: '#ECF9E2',
    link: '/services/special-education',
  },
  {
    step: 'THRIVE',
    subtitle: 'Functional Participation & Independence',
    color: '#123C78',
    bg: '#E8F0FA',
    link: '/child-development-assessment',
  },
];

export const MAIN_CONCERN_OPTIONS = [
  'Hearing',
  'Speech',
  'Language',
  'Development',
  'Sensory',
  'Occupational Therapy',
  'Learning',
  'Behaviour / Participation',
  'Hearing Aid / Cochlear Implant',
  'Other',
];
