import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ear, MessageCircle, Hand, Sparkles, BookOpen, ArrowRight } from 'lucide-react';

const DISCIPLINES = [
  {
    name: 'Audiology',
    role: 'Hearing & Listening',
    color: '#087CC1',
    bg: '#DFF4FF',
    icon: Ear,
    route: '/services/pediatric-audiology',
  },
  {
    name: 'Speech & Language',
    role: 'Communication',
    color: '#E91E8F',
    bg: '#FCE7F3',
    icon: MessageCircle,
    route: '/services/speech-language-therapy',
  },
  {
    name: 'Occupational Therapy',
    role: 'Function & Participation',
    color: '#FF9638',
    bg: '#FFF1E2',
    icon: Hand,
    route: '/services/occupational-therapy',
  },
  {
    name: 'Sensory Integration',
    role: 'Sensory Processing & Regulation',
    color: '#75C943',
    bg: '#ECF9E2',
    icon: Sparkles,
    route: '/services/sensory-integration',
  },
  {
    name: 'Special Education',
    role: 'Learning & Academic Development',
    color: '#123C78',
    bg: '#E8F0FA',
    icon: BookOpen,
    route: '/services/special-education',
  },
];

export default function MultidisciplinarySection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-[#F5FAFF] to-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Narrative + Connected 3D Discipline Hub */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] font-extrabold text-xs uppercase tracking-wider mb-3">
                The Multidisciplinary Model
              </span>
              <h2 className="font-display font-black text-3xl sm:text-4xl text-[#123C78] leading-tight">
                When Professionals Work Together, Children Get a More Connected Plan.
              </h2>
            </div>

            <div className="space-y-3 text-base text-[#123C78]/85 leading-relaxed">
              <p>
                A child may have difficulty communicating because of hearing, language, speech,
                developmental or other factors. Similarly, classroom difficulties may involve
                learning, attention, communication, sensory processing or motor skills.
              </p>
              <p className="font-bold text-[#087CC1]">
                That is why PARC brings multiple disciplines together—creating a more connected
                view of the child.
              </p>
            </div>

            {/* Connected 3D Diagram Grid with Child & Family Hub */}
            <div className="relative bg-white rounded-[2.5rem] p-5 sm:p-7 border border-[#087CC1]/15 shadow-soft-lg">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-5 mb-5 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FFC928] to-[#FF9638] text-[#123C78] font-display font-black text-xs flex items-center justify-center shadow-md text-center leading-tight p-1">
                    Child &amp; Family
                  </div>
                  <div>
                    <p className="font-display font-black text-base text-[#123C78]">
                      Child &amp; Family at the Centre
                    </p>
                    <p className="text-xs text-[#123C78]/70">
                      Connected disciplines collaborating toward shared developmental goals
                    </p>
                  </div>
                </div>
                <span className="px-3.5 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] text-xs font-extrabold">
                  The Result: Connected Care
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {DISCIPLINES.map((disc, idx) => {
                  const Icon = disc.icon;
                  return (
                    <motion.div
                      key={disc.name}
                      whileHover={{ y: -3, scale: 1.01 }}
                      className={idx === 4 ? 'sm:col-span-2' : ''}
                    >
                      <Link
                        to={disc.route}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-3xl border border-transparent hover:border-[#087CC1]/25 transition-all"
                        style={{ backgroundColor: disc.bg }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-11 h-11 rounded-2xl clay-pill flex items-center justify-center text-white shrink-0"
                            style={{ backgroundColor: disc.color }}
                          >
                            <Icon className="w-5 h-5" />
                          </span>
                          <div>
                            <h3 className="font-display font-black text-sm sm:text-base text-[#123C78]">
                              {disc.name}
                            </h3>
                            <p
                              className="text-xs font-bold"
                              style={{ color: disc.color }}
                            >
                              {disc.role}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#123C78]/50 shrink-0" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Uploaded Multidisciplinary Teamwork Image */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white"
            >
              <img
                src="/images/multidisciplinary-team.webp"
                alt="PARC multidisciplinary pediatric team: Audiologist, Speech Therapist, Occupational Therapist, Special Educator and Developmental Therapist collaborating around an Indian child"
                loading="lazy"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
