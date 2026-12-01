export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'What age children does PARC support?',
    answer:
      'PARC provides pediatric services for infants, toddlers, children and adolescents, with assessment and intervention tailored to age and individual needs.'
  },
  {
    question: 'My child is not speaking. Should I wait?',
    answer:
      'If you have concerns about your child’s communication development, it is reasonable to seek an assessment rather than relying only on “wait and see.” An assessment can help determine whether further monitoring, intervention or additional evaluation is appropriate.'
  },
  {
    question: 'Does every child with speech delay need a hearing test?',
    answer:
      'Hearing can influence speech and language development, so hearing assessment may be recommended when clinically appropriate.'
  },
  {
    question: 'What is sensory integration therapy?',
    answer:
      'Sensory integration is an occupational therapy approach concerned with how children process and respond to sensory information and how this affects functional participation.'
  },
  {
    question: 'Does PARC provide occupational therapy?',
    answer:
      'Yes, pediatric occupational therapy can address areas such as fine motor skills, self-care, school participation, motor coordination and other functional skills, depending on assessment.'
  },
  {
    question: 'Can speech therapy help children with hearing loss?',
    answer:
      'Yes. Speech-language and auditory rehabilitation can be important components of a child’s overall rehabilitation plan following appropriate hearing assessment and access to suitable hearing technology when indicated.'
  },
  {
    question: 'Does PARC provide special education?',
    answer:
      'Yes. Individualised educational support can address learning, academic and classroom participation needs.'
  },
  {
    question: 'Can different therapies be taken at the same centre?',
    answer:
      'Yes. PARC’s multidisciplinary model brings pediatric audiology, speech-language therapy, occupational therapy, sensory integration and special education together, allowing coordination across developmental areas.'
  },
  {
    question: 'How do I know which therapy my child needs?',
    answer:
      'You don’t have to decide this yourself. Start with an appropriate assessment. Based on the findings, the relevant professional can recommend the next steps.'
  }
];

export const CONCERNS_LIST = [
  { name: 'Hearing loss', category: 'Hearing & Listening', color: '#087CC1', link: '/services/pediatric-audiology' },
  { name: 'Speech delay', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Language delay', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Late talking', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Communication difficulties', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Speech sound difficulties', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Developmental delays', category: 'Early Development', color: '#FFC928', link: '/services/early-intervention' },
  { name: 'Autism-related communication and functional needs', category: 'Multidisciplinary', color: '#087CC1', link: '/child-development-assessment' },
  { name: 'Attention-related concerns', category: 'Participation & Learning', color: '#FF9638', link: '/services/occupational-therapy' },
  { name: 'Sensory processing difficulties', category: 'Sensory & Regulation', color: '#75C943', link: '/services/sensory-integration' },
  { name: 'Fine motor difficulties', category: 'Motor & Function', color: '#FF9638', link: '/services/occupational-therapy' },
  { name: 'Gross motor coordination difficulties', category: 'Motor & Function', color: '#FF9638', link: '/services/occupational-therapy' },
  { name: 'Learning difficulties', category: 'Learning & School', color: '#087CC1', link: '/services/special-education' },
  { name: 'School readiness difficulties', category: 'Learning & School', color: '#75C943', link: '/services/special-education' },
  { name: 'Social communication difficulties', category: 'Communication', color: '#E91E8F', link: '/services/speech-language-therapy' },
  { name: 'Auditory development concerns', category: 'Hearing & Listening', color: '#087CC1', link: '/hearing-aids-cochlear-implant-rehabilitation' }
];
