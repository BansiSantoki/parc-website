import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ArrowRight, HeartHandshake } from 'lucide-react';

const PARENT_QUESTIONS = [
  {
    q: "Why isn't my child speaking?",
    a: 'Speech can be influenced by hearing clarity, receptive language understanding, oral-motor readiness or broader communication development. A developmental and communication assessment helps pinpoint why and what helps next.',
    link: '/services/speech-language-therapy',
    linkLabel: 'Explore Speech & Language Therapy',
  },
  {
    q: 'Does my child need a hearing test?',
    a: 'Because clear hearing is foundational for spoken speech and listening in noise, an age-appropriate pediatric hearing evaluation is often recommended when speech or attention concerns arise.',
    link: '/services/pediatric-audiology',
    linkLabel: 'Explore Pediatric Audiology',
  },
  {
    q: 'Should we start speech therapy?',
    a: 'Rather than guessing, start with a speech-language evaluation. Our clinicians assess what your child understands, how they communicate and whether speech therapy or coordinated support is appropriate.',
    link: '/child-development-assessment',
    linkLabel: 'Book a Developmental Assessment',
  },
  {
    q: 'Why does my child avoid certain sounds or touch?',
    a: 'Covering ears, avoiding messy textures, haircuts or specific clothing can relate to sensory processing sensitivity. Sensory integration within occupational therapy helps children feel calmer and participate more comfortably.',
    link: '/services/sensory-integration',
    linkLabel: 'Explore Sensory Integration',
  },
  {
    q: 'Why is writing difficult?',
    a: 'Writing relies on fine motor strength, visual-motor integration, posture, motor planning and attention. Pediatric occupational therapy evaluates these foundations to support handwriting readiness.',
    link: '/services/occupational-therapy',
    linkLabel: 'Explore Occupational Therapy',
  },
  {
    q: 'Is my child ready for school?',
    a: 'School readiness involves communication, following instructions, fine motor tasks, sensory regulation, early pre-literacy/numeracy and social participation—all of which PARC can assess together.',
    link: '/services/special-education',
    linkLabel: 'Explore Special Education',
  },
  {
    q: 'Which therapy should we start first?',
    a: "You don't have to decide this alone. Begin with an assessment at PARC—our multidisciplinary team recommends the right starting point and coordinates across specialists if needed.",
    link: '/book-appointment',
    linkLabel: 'Talk to PARC Team',
  },
];

export default function ParentFirstSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5FAFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Uploaded Indian Parents & Child Thinking Photo + Reassurance Card */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
              <img
                src="/images/parent-child-thinking.webp"
                alt="Indian parents and young child thinking together with colourful question marks"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="rounded-4xl bg-gradient-to-r from-[#123C78] to-[#087CC1] p-6 text-white shadow-soft">
              <div className="flex items-start gap-3">
                <HeartHandshake className="w-6 h-6 text-[#FFC928] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-[#DFF4FF]">
                    At PARC, we believe the first step is not to label the child.
                  </p>
                  <p className="font-display font-black text-lg sm:text-xl text-[#FFC928] mt-1">
                    The first step is to understand the child.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Heading + Interactive Parent Questions */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC928]/25 text-[#123C78] font-extrabold text-xs uppercase tracking-wider mb-3">
                For Parents &amp; Families
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78] leading-tight">
                You Know Your Child Best. We Help You Understand What Comes Next.
              </h2>
              <p className="mt-2.5 text-base text-[#123C78]/80">
                Searching for therapy can be overwhelming. Tap any question below to see how PARC
                supports parents with clarity:
              </p>
            </div>

            {/* Interactive Question Bubbles */}
            <div className="flex flex-wrap gap-2.5">
              {PARENT_QUESTIONS.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all border ${
                      isSelected
                        ? 'bg-[#087CC1] text-white border-[#087CC1] shadow-glow-blue'
                        : 'bg-white text-[#123C78] border-[#087CC1]/15 hover:border-[#087CC1] hover:bg-[#DFF4FF]/60'
                    }`}
                  >
                    <HelpCircle
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#FFC928]' : 'text-[#E91E8F]'
                      }`}
                    />
                    <span>&ldquo;{item.q}&rdquo;</span>
                  </button>
                );
              })}
            </div>

            {/* Answer Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="bg-white rounded-4xl p-6 sm:p-8 border border-[#087CC1]/15 shadow-soft"
              >
                <h3 className="font-display font-black text-xl text-[#123C78] mb-2">
                  &ldquo;{PARENT_QUESTIONS[activeIdx].q}&rdquo;
                </h3>
                <p className="text-sm sm:text-base text-[#123C78]/85 leading-relaxed mb-4">
                  {PARENT_QUESTIONS[activeIdx].a}
                </p>
                <Link
                  to={PARENT_QUESTIONS[activeIdx].link}
                  className="inline-flex items-center gap-2 text-sm font-extrabold text-[#087CC1] hover:text-[#123C78]"
                >
                  <span>{PARENT_QUESTIONS[activeIdx].linkLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
