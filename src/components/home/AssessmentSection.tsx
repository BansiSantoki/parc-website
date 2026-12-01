import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ear,
  Mic,
  MessageSquareText,
  Users,
  Brain,
  PenTool,
  Activity,
  Sparkles,
  Shirt,
  Smile,
  GraduationCap,
  CalendarCheck,
  ArrowRight,
} from 'lucide-react';

const ASSESSMENT_AREAS = [
  {
    name: 'Hearing',
    icon: Ear,
    color: '#087CC1',
    note: 'Age-appropriate pediatric hearing evaluation to check listening access and middle/inner ear function.',
  },
  {
    name: 'Speech',
    icon: Mic,
    color: '#E91E8F',
    note: 'Evaluating speech sound clarity, articulation, voice and fluency patterns.',
  },
  {
    name: 'Language',
    icon: MessageSquareText,
    color: '#087CC1',
    note: 'Understanding what your child comprehends (receptive) and expresses (expressive).',
  },
  {
    name: 'Communication',
    icon: Users,
    color: '#E91E8F',
    note: 'Looking at gestures, eye contact, turn-taking and meaningful social communication.',
  },
  {
    name: 'Cognition / Learning',
    icon: Brain,
    color: '#123C78',
    note: 'Exploring problem-solving, attention, pre-literacy, pre-numeracy and learning profile.',
  },
  {
    name: 'Fine Motor Skills',
    icon: PenTool,
    color: '#FF9638',
    note: 'Assessing hand strength, grasp, finger dexterity and pre-writing coordination.',
  },
  {
    name: 'Gross Motor Skills',
    icon: Activity,
    color: '#75C943',
    note: 'Evaluating balance, posture, bilateral coordination and motor planning.',
  },
  {
    name: 'Sensory Processing',
    icon: Sparkles,
    color: '#75C943',
    note: 'Understanding how your child responds to sound, touch, movement and everyday sensory input.',
  },
  {
    name: 'Self-Care',
    icon: Shirt,
    color: '#FF9638',
    note: 'Observing everyday independence in dressing, feeding and daily personal routines.',
  },
  {
    name: 'Social Participation',
    icon: Smile,
    color: '#E91E8F',
    note: 'Looking at peer play, group interaction and comfort in everyday social spaces.',
  },
  {
    name: 'School Readiness',
    icon: GraduationCap,
    color: '#087CC1',
    note: 'Assessing classroom routines, attention, pre-academics and readiness for school transition.',
  },
];

export default function AssessmentSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selected = ASSESSMENT_AREAS[selectedIdx];

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-[2.8rem] bg-gradient-to-br from-[#DFF4FF]/80 via-[#F5FAFF] to-[#FFF8DF]/70 border border-[#087CC1]/15 p-6 sm:p-10 lg:p-12 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block px-4 py-1.5 rounded-full bg-white text-[#087CC1] font-extrabold text-xs uppercase tracking-wider shadow-sm">
                Child Development Assessment
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78] leading-tight">
                Understand Before You Intervene.
              </h2>
              <div className="p-4 rounded-3xl bg-white/90 border border-[#FFC928]/40">
                <p className="font-display font-extrabold text-lg text-[#123C78]">
                  &ldquo;Is my child&apos;s development on track?&rdquo;
                </p>
                <p className="mt-1.5 text-sm sm:text-base text-[#123C78]/80">
                  Instead of guessing, start with an appropriate assessment. At PARC, assessment
                  may explore multiple developmental areas selected according to the child&apos;s
                  age and presenting concerns.
                </p>
              </div>

              {/* Active Domain Detail Box */}
              <motion.div
                key={selected.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-3xl bg-white border-2 shadow-soft"
                style={{ borderColor: selected.color }}
              >
                <p
                  className="text-xs font-black uppercase tracking-wider mb-1"
                  style={{ color: selected.color }}
                >
                  Area Evaluated
                </p>
                <h3 className="font-display font-black text-xl text-[#123C78]">
                  {selected.name}
                </h3>
                <p className="mt-1.5 text-sm text-[#123C78]/80 leading-relaxed">{selected.note}</p>
              </motion.div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/book-appointment"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm shadow-glow-blue transition-all hover:-translate-y-0.5"
                >
                  <CalendarCheck className="w-4 h-4 text-[#FFC928]" />
                  <span>BOOK AN ASSESSMENT</span>
                </Link>
                <Link
                  to="/child-development-assessment"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white hover:bg-[#DFF4FF] text-[#123C78] font-display font-extrabold text-sm border border-[#087CC1]/20 transition-all"
                >
                  <span>Full Assessment Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Interactive 11 Assessment Areas Grid */}
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#123C78]/65 mb-3">
                Tap any developmental area to explore what PARC evaluates:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {ASSESSMENT_AREAS.map((area, idx) => {
                  const Icon = area.icon;
                  const active = idx === selectedIdx;
                  return (
                    <motion.button
                      key={area.name}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      whileHover={{ y: -3 }}
                      className={`p-4 rounded-3xl text-left border-2 transition-all flex flex-col gap-3 ${
                        active
                          ? 'bg-white shadow-soft-lg'
                          : 'bg-white/80 border-transparent hover:bg-white hover:shadow-soft'
                      }`}
                      style={{
                        borderColor: active ? area.color : 'rgba(255,255,255,0.9)',
                      }}
                    >
                      <span
                        className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-sm"
                        style={{ backgroundColor: area.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-display font-extrabold text-sm text-[#123C78] leading-snug">
                        {area.name}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
