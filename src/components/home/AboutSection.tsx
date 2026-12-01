import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Brain,
  Target,
  Sparkles,
  TrendingUp,
  HeartHandshake,
  Eye,
} from 'lucide-react';

const SIX_STAGES = [
  {
    step: '01',
    title: 'Assess',
    summary: 'Age-appropriate assessment across relevant developmental areas.',
    detail:
      'We begin by carefully observing and evaluating your child across hearing, speech, language, motor, sensory or learning areas—depending on your child’s age and concerns.',
    color: '#E91E8F',
    softBg: '#FCE7F3',
    icon: ClipboardCheck,
  },
  {
    step: '02',
    title: 'Understand',
    summary: 'Interpret findings in the context of the child’s daily life.',
    detail:
      'Rather than looking at isolated scores, our clinicians connect assessment findings to how your child communicates, plays and participates at home and school.',
    color: '#087CC1',
    softBg: '#DFF4FF',
    icon: Brain,
  },
  {
    step: '03',
    title: 'Plan',
    summary: 'Set individualised, functional goals with the family.',
    detail:
      'Together with parents, we build a clear, personalised plan focused on meaningful, achievable everyday goals rather than a one-size-fits-all package.',
    color: '#75C943',
    softBg: '#ECF9E2',
    icon: Target,
  },
  {
    step: '04',
    title: 'Intervene',
    summary: 'Structured intervention delivered by the relevant disciplines.',
    detail:
      'Our pediatric audiologists, speech-language therapists, occupational therapists and special educators deliver coordinated, child-friendly sessions.',
    color: '#FF9638',
    softBg: '#FFF1E2',
    icon: Sparkles,
  },
  {
    step: '05',
    title: 'Monitor',
    summary: 'Review progress against goals and adjust as appropriate.',
    detail:
      'Development is dynamic. We track measurable progress over time and refine therapy strategies as your child acquires new skills.',
    color: '#123C78',
    softBg: '#E8F0FA',
    icon: TrendingUp,
  },
  {
    step: '06',
    title: 'Support',
    summary: 'Guide parents, caregivers and schools beyond the therapy room.',
    detail:
      'Because children spend most of their time outside the clinic, we empower parents with practical strategies for home routines, play and classroom participation.',
    color: '#087CC1',
    softBg: '#DFF4FF',
    icon: HeartHandshake,
  },
];

export default function AboutSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [showVisualRef, setShowVisualRef] = useState(false);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Intro Heading & Narrative */}
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] font-extrabold text-xs uppercase tracking-wider">
            Our Coordinated Approach
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#123C78] leading-tight">
            One Child. One Team. One Coordinated Approach.
          </h2>
          <div className="space-y-3 text-base sm:text-lg text-[#123C78]/80 leading-relaxed pt-2">
            <p className="font-bold text-[#087CC1]">Every child develops at their own pace.</p>
            <p>
              Some children may need support with hearing. Others may experience difficulties with
              speech, language, communication, attention, sensory processing, motor skills, learning
              or classroom participation.
            </p>
            <p>
              <strong className="text-[#123C78]">At PARC, we look beyond a single symptom.</strong>{' '}
              Our multidisciplinary pediatric team works across different developmental areas to
              understand the child&apos;s strengths, challenges and functional needs.
            </p>
          </div>
        </div>

        {/* Interactive Animated 6-Stage Process */}
        <div className="relative bg-gradient-to-b from-[#F5FAFF] to-white rounded-5xl p-6 sm:p-10 border border-[#087CC1]/15 shadow-soft">
          {/* Animated Curved Connecting SVG Line (Desktop) */}
          <svg
            aria-hidden="true"
            className="hidden lg:block absolute left-10 right-10 top-[82px] w-[calc(100%-5rem)] h-12 pointer-events-none"
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
          >
            <motion.path
              d="M 40 30 Q 140 5, 220 30 T 400 30 T 580 30 T 760 30 T 960 30"
              fill="none"
              stroke="url(#parcWaveGrad)"
              strokeWidth="4"
              strokeDasharray="10 8"
              initial={{ opacity: 0, strokeDashoffset: 36 }}
              whileInView={{ opacity: 1, strokeDashoffset: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="parcWaveGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E91E8F" />
                <stop offset="25%" stopColor="#087CC1" />
                <stop offset="50%" stopColor="#75C943" />
                <stop offset="75%" stopColor="#FF9638" />
                <stop offset="100%" stopColor="#123C78" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {SIX_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = activeStage === idx;
              return (
                <motion.button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`group text-left rounded-4xl p-5 border-2 transition-all duration-300 flex flex-col items-start ${
                    isSelected
                      ? 'bg-white shadow-soft-lg scale-[1.02]'
                      : 'bg-white/85 border-transparent hover:bg-white hover:shadow-soft'
                  }`}
                  style={{
                    borderColor: isSelected ? stage.color : 'rgba(8,124,193,0.1)',
                  }}
                >
                  <div className="flex items-center justify-between w-full mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-white font-display font-black text-xs shadow-sm"
                      style={{ backgroundColor: stage.color }}
                    >
                      {stage.step}
                    </span>
                    <span
                      className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{ backgroundColor: stage.softBg, color: stage.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <h3 className="font-display font-black text-lg text-[#123C78] mb-1.5">
                    {stage.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#123C78]/75 leading-relaxed">
                    {stage.summary}
                  </p>
                </motion.button>
              );
            })}
          </div>

          {/* Active Stage Detail Bar */}
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="mt-8 rounded-3xl p-5 sm:p-6 bg-white border border-[#087CC1]/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <span
                className="w-12 h-12 rounded-2xl text-white font-display font-black text-lg flex items-center justify-center shrink-0 shadow-sm"
                style={{ backgroundColor: SIX_STAGES[activeStage].color }}
              >
                {SIX_STAGES[activeStage].step}
              </span>
              <div>
                <h4 className="font-display font-extrabold text-lg text-[#123C78]">
                  Stage {SIX_STAGES[activeStage].step}: {SIX_STAGES[activeStage].title}
                </h4>
                <p className="mt-1 text-sm sm:text-base text-[#123C78]/80">
                  {SIX_STAGES[activeStage].detail}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowVisualRef((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#DFF4FF] hover:bg-[#087CC1] text-[#087CC1] hover:text-white font-bold text-xs shrink-0 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>{showVisualRef ? 'Hide Visual Chart' : 'View Process Visual'}</span>
            </button>
          </motion.div>

          {showVisualRef && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 rounded-3xl overflow-hidden border border-[#087CC1]/15 bg-white p-3"
            >
              <img
                src="/images/six-stage-process.webp"
                alt="PARC 6-stage process: 01 Assess, 02 Understand, 03 Plan, 04 Intervene, 05 Monitor, 06 Support"
                className="w-full h-auto rounded-2xl object-contain"
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
