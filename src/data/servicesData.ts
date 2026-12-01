export interface ServicePageData {
  slug: string;
  route: string;
  number: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  shortDescription: string;
  introParagraphs: string[];
  listHeading: string;
  items: string[];
  highlightHeading?: string;
  highlightQuote: string;
  highlightBody?: string;
  ctaText: string;
  accentColor: string;
  softBg: string;
  badgeText: string;
  image: string;
  imageAlt: string;
  relatedConcern: string;
}

export const CORE_SERVICES: ServicePageData[] = [
  {
    slug: 'pediatric-audiology',
    route: '/services/pediatric-audiology',
    number: '01',
    title: 'Pediatric Audiology',
    shortTitle: 'Pediatric Audiology',
    seoTitle: 'Pediatric Audiologist in Nashik | Child Hearing Assessment | PARC',
    metaDescription:
      'Age-appropriate pediatric hearing assessment, OAE, Tympanometry, ABR/BERA, hearing aid evaluation, fitting and cochlear implant rehabilitation support in Nashik at PARC.',
    h1: 'Pediatric Audiology & Child Hearing Care in Nashik',
    shortDescription:
      'Hearing assessment, hearing rehabilitation and ongoing audiological management for children.',
    introParagraphs: [
      'Hearing plays an important role in communication, speech and language development and learning.',
      'At PARC, pediatric audiology focuses on age-appropriate hearing assessment, interpretation, rehabilitation and ongoing monitoring.',
      'Our approach considers not only whether a child can hear, but how hearing may be affecting communication and everyday participation.'
    ],
    listHeading: 'Services may include:',
    items: [
      'Newborn and infant hearing assessment',
      'Pediatric hearing evaluation',
      'Behavioural audiometry',
      'Play audiometry',
      'OAE',
      'Tympanometry',
      'ABR / BERA',
      'Hearing aid evaluation',
      'Hearing aid fitting and programming',
      'Hearing aid verification and follow-up',
      'Cochlear implant rehabilitation support',
      'Auditory skill development',
      'Listening and communication support',
      'School-age hearing assessment'
    ],
    highlightHeading: 'Child-Friendly Hearing Care',
    highlightQuote:
      'Understanding how hearing supports speech, listening and classroom participation.',
    highlightBody:
      'Every pediatric hearing evaluation is tailored to the child’s developmental age, ensuring calm, accurate and parent-guided assessment.',
    ctaText: 'BOOK A PEDIATRIC HEARING ASSESSMENT',
    accentColor: '#087CC1',
    softBg: '#DFF4FF',
    badgeText: 'Hear Better',
    image: '/images/pediatric-audiology.webp',
    imageAlt:
      'Indian pediatric audiologist and therapist conducting a child-friendly hearing assessment with headphones while Indian parents observe warmly at PARC Nashik',
    relatedConcern: 'Hearing'
  },
  {
    slug: 'speech-language-therapy',
    route: '/services/speech-language-therapy',
    number: '02',
    title: 'Speech & Language Therapy',
    shortTitle: 'Speech & Language',
    seoTitle: 'Child Speech Therapy in Nashik | Pediatric Speech & Language Therapy | PARC',
    metaDescription:
      'Individualised pediatric speech and language therapy in Nashik for speech delay, late talking, articulation, receptive & expressive language, fluency and auditory-verbal communication.',
    h1: 'Pediatric Speech & Language Therapy in Nashik',
    shortDescription:
      'Individualised therapy for speech, language, communication, articulation, fluency and related communication needs.',
    introParagraphs: [
      'When a child has difficulty communicating, early support can make an important difference.',
      'At PARC, speech-language intervention begins with understanding how the child communicates, what they understand, what they can express and what may be affecting their communication development.'
    ],
    listHeading: 'Areas we support',
    items: [
      'Speech delay',
      'Language delay',
      'Late talking',
      'Articulation difficulties',
      'Speech sound disorders',
      'Receptive language difficulties',
      'Expressive language difficulties',
      'Social communication',
      'Pragmatic language',
      'Fluency difficulties',
      'Voice-related concerns',
      'Communication difficulties associated with developmental conditions',
      'AAC / alternative communication support where appropriate',
      'Auditory-verbal communication support for children with hearing loss'
    ],
    highlightHeading: 'Our therapy philosophy',
    highlightQuote: 'Communication is more than speaking.',
    highlightBody:
      'We work toward meaningful communication that helps a child participate at home, at school and in the community.',
    ctaText: 'BOOK A SPEECH & LANGUAGE ASSESSMENT',
    accentColor: '#E91E8F',
    softBg: '#FCE7F3',
    badgeText: 'Communicate Better',
    image: '/images/speech-therapy.webp',
    imageAlt:
      'Indian female speech therapist guiding an Indian toddler with mirror play and picture cards while parents watch lovingly at PARC Nashik',
    relatedConcern: 'Speech'
  },
  {
    slug: 'occupational-therapy',
    route: '/services/occupational-therapy',
    number: '03',
    title: 'Occupational Therapy',
    shortTitle: 'Occupational Therapy',
    seoTitle: 'Pediatric Occupational Therapy in Nashik | Child OT Centre | PARC',
    metaDescription:
      'Pediatric occupational therapy in Nashik supporting fine motor skills, handwriting readiness, self-care, motor planning, bilateral coordination and school readiness at PARC.',
    h1: 'Pediatric Occupational Therapy in Nashik',
    shortDescription:
      'Support for functional skills, fine motor development, self-care, school participation and everyday activities.',
    introParagraphs: [
      'Occupational therapy for children focuses on helping them participate more successfully in the activities that matter in everyday life.',
      'These may include playing, learning, dressing, eating, writing, interacting and participating at school.'
    ],
    listHeading: 'OT may address:',
    items: [
      'Fine motor skills',
      'Gross motor coordination',
      'Handwriting readiness',
      'Visual-motor integration',
      'Self-care skills',
      'Dressing skills',
      'Feeding-related functional skills',
      'Attention and participation',
      'Motor planning',
      'Bilateral coordination',
      'School readiness',
      'Functional independence',
      'Developmental skill delays'
    ],
    highlightHeading: 'Our goal',
    highlightQuote: 'Helping Children Participate, Not Just Perform Exercises.',
    highlightBody:
      'Therapy is structured around meaningful everyday childhood tasks—play, classroom readiness and growing independence at home.',
    ctaText: 'BOOK AN OCCUPATIONAL THERAPY ASSESSMENT',
    accentColor: '#FF9638',
    softBg: '#FFF1E2',
    badgeText: 'Develop Skills',
    image: '/images/occupational-therapy.webp',
    imageAlt:
      'Indian occupational therapist working with an Indian child stacking colourful rings with parents present in PARC Occupational Therapy room in Nashik',
    relatedConcern: 'Occupational Therapy'
  },
  {
    slug: 'sensory-integration',
    route: '/services/sensory-integration',
    number: '04',
    title: 'Sensory Integration',
    shortTitle: 'Sensory Integration',
    seoTitle: 'Sensory Integration Therapy in Nashik | Pediatric Sensory OT | PARC',
    metaDescription:
      'Structured occupational therapy-based sensory integration in Nashik supporting sensory modulation, sensory sensitivity, motor planning, attention and classroom participation.',
    h1: 'Sensory Integration & Sensory Processing Support',
    shortDescription:
      'Structured occupational therapy-based intervention addressing sensory processing and functional participation.',
    introParagraphs: [
      'Children experience and respond to sensory information in different ways.',
      'Sound, touch, movement, visual information, body position and other sensory experiences can influence how a child participates in everyday activities.',
      'At PARC, sensory-based intervention is incorporated within a functional occupational therapy framework, based on the child’s assessment and individual needs.'
    ],
    listHeading: 'We may support children experiencing difficulties with:',
    items: [
      'Sensory modulation',
      'Sensory seeking behaviours',
      'Sensory sensitivity',
      'Body awareness',
      'Motor planning',
      'Movement processing',
      'Attention during activities',
      'Participation in classroom routines',
      'Dressing and grooming',
      'Play',
      'Transitions between activities'
    ],
    highlightHeading: 'Important message',
    highlightQuote:
      "We don't aim to simply make a child tolerate sensory input. We aim to help the child participate more comfortably and effectively in meaningful everyday activities.",
    ctaText: 'BOOK A SENSORY PROCESSING ASSESSMENT',
    accentColor: '#75C943',
    softBg: '#ECF9E2',
    badgeText: 'Comfort & Regulation',
    image: '/images/sensory-integration-play.webp',
    imageAlt:
      'Indian child playing with tactile sensory balls alongside an Indian therapist and parents in PARC sensory integration playroom in Nashik',
    relatedConcern: 'Sensory'
  },
  {
    slug: 'special-education',
    route: '/services/special-education',
    number: '05',
    title: 'Special Education',
    shortTitle: 'Special Education',
    seoTitle: 'Special Education Centre in Nashik | Individualised Learning Support | PARC',
    metaDescription:
      'Individualised special education and learning support in Nashik for pre-literacy, reading, writing, mathematics, classroom readiness and functional academics at PARC.',
    h1: 'Special Education & Learning Support',
    shortDescription:
      'Individualised educational support for children who require additional assistance with learning, academic skills and classroom participation.',
    introParagraphs: [
      'Every child learns differently.',
      'Special education at PARC focuses on identifying the child’s learning profile and developing structured educational support around their abilities and needs.'
    ],
    listHeading: 'Areas may include:',
    items: [
      'Early academic skills',
      'Pre-literacy',
      'Pre-numeracy',
      'Reading',
      'Writing',
      'Mathematics',
      'Attention to learning',
      'Classroom readiness',
      'Learning strategies',
      'Individualised educational planning',
      'Functional academics',
      'School participation',
      'Study skills'
    ],
    highlightHeading: 'Our philosophy',
    highlightQuote: 'Different learning needs require different learning approaches.',
    highlightBody:
      'We build individualized educational plans aligned with the child’s pace, communication style and school environment.',
    ctaText: 'BOOK A LEARNING ASSESSMENT',
    accentColor: '#087CC1',
    softBg: '#DFF4FF',
    badgeText: 'Learn Better',
    image: '/images/special-education.jpg',
    imageAlt:
      'Indian special educator guiding an Indian child with alphabet blocks and learning activities at PARC Nashik',
    relatedConcern: 'Learning'
  },
  {
    slug: 'early-intervention',
    route: '/services/early-intervention',
    number: '06',
    title: 'Early Intervention',
    shortTitle: 'Early Intervention',
    seoTitle: 'Early Intervention Centre in Nashik | Infant & Toddler Development | PARC',
    metaDescription:
      'Development-focused early intervention in Nashik for infants and toddlers. Coordinated developmental, hearing, speech, OT and sensory assessments with parent guidance at PARC.',
    h1: 'Early Intervention: Start Early. Support Development.',
    shortDescription:
      'Development-focused support for infants and young children when concerns are identified early.',
    introParagraphs: [
      'The early years provide important opportunities for development.',
      'If parents notice concerns related to hearing, speech, language, communication, motor skills, sensory processing, attention or learning, professional assessment can help identify appropriate next steps.'
    ],
    listHeading: 'Early intervention at PARC may involve:',
    items: [
      'Developmental assessment',
      'Hearing assessment',
      'Speech & language evaluation',
      'Occupational therapy assessment',
      'Sensory processing assessment',
      'Individualised intervention plan',
      'Parent guidance',
      'Progress monitoring'
    ],
    highlightHeading: 'Why Early Support Matters',
    highlightQuote:
      'Early identification and timely intervention can provide children with greater opportunities to develop communication, learning and functional skills.',
    ctaText: 'BOOK AN EARLY INTERVENTION ASSESSMENT',
    accentColor: '#FFC928',
    softBg: '#FFF8DF',
    badgeText: 'Start Early',
    image: '/images/early-intervention.jpg',
    imageAlt:
      'Indian developmental therapist and Indian mother engaging an infant toddler on a play mat at PARC Early Intervention centre in Nashik',
    relatedConcern: 'Development'
  }
];

export const EARLY_INTERVENTION_STEPS = [
  { title: 'Developmental assessment', color: '#087CC1' },
  { title: 'Hearing assessment', color: '#E91E8F' },
  { title: 'Speech & language evaluation', color: '#FF9638' },
  { title: 'Occupational therapy assessment', color: '#75C943' },
  { title: 'Sensory processing assessment', color: '#123C78' },
  { title: 'Individualised intervention plan', color: '#087CC1' },
  { title: 'Parent guidance', color: '#E91E8F' },
  { title: 'Progress monitoring', color: '#75C943' },
];

export const HEARING_REHAB_DATA = {
  seoTitle: 'Cochlear Implant Rehabilitation & Hearing Aids in Nashik | PARC',
  metaDescription:
    'Pediatric hearing aid evaluation, fitting, programming, verification, auditory training and cochlear implant rehabilitation in Nashik at PARC.',
  h1: 'From Hearing Technology to Meaningful Communication',
  intro: [
    'For children with hearing loss, providing access to sound is only one part of the journey.',
    'Successful rehabilitation may involve developing:'
  ],
  journeyFlow: [
    'Listening',
    'Auditory skills',
    'Speech perception',
    'Language',
    'Communication',
    'Learning'
  ],
  supportList: [
    'Pediatric hearing aid evaluation',
    'Hearing aid selection support',
    'Hearing aid fitting and programming',
    'Hearing aid follow-up',
    'Hearing aid orientation',
    'Auditory training',
    'Listening skill development',
    'Speech and language support',
    'Cochlear implant rehabilitation',
    'Parent counselling',
    'School-related hearing support'
  ],
  image: '/images/cochlear-rehab.jpg',
  imageAlt:
    'Indian pediatric audiologist and speech therapist engaging an Indian child wearing a pediatric hearing device in auditory play at PARC Nashik'
};
