import { motion } from 'framer-motion';
import {
  Baby,
  Users,
  SlidersHorizontal,
  Heart,
  LineChart,
  Sunrise,
} from 'lucide-react';

const FEATURES = [
  {
    title: 'Pediatric-Focused Care',
    desc: 'Our services are designed specifically around the needs of infants, toddlers, children and adolescents.',
    icon: Baby,
    color: '#087CC1',
    bgClass: 'bg-gradient-to-br from-[#DFF4FF] to-[#FFFFFF]',
    spanClass: 'lg:col-span-5',
    badge: 'Infants to Adolescents',
  },
  {
    title: 'Multidisciplinary Team',
    desc: 'Audiology, speech-language therapy, occupational therapy, sensory integration and special education work together to address different aspects of development.',
    icon: Users,
    color: '#E91E8F',
    bgClass: 'bg-gradient-to-br from-[#FCE7F3]/80 to-[#FFFFFF]',
    spanClass: 'lg:col-span-7',
    badge: 'Connected Specialists',
  },
  {
    title: 'Individualised Programs',
    desc: "There is no single therapy plan that works for every child. Goals are developed according to the child's assessment and functional needs.",
    icon: SlidersHorizontal,
    color: '#FF9638',
    bgClass: 'bg-gradient-to-br from-[#FFF1E2] to-[#FFFFFF]',
    spanClass: 'lg:col-span-4',
    badge: 'Tailored Goals',
  },
  {
    title: 'Family-Centred Approach',
    desc: 'Parents are an important part of the intervention process. We provide practical strategies that can be incorporated into everyday routines.',
    icon: Heart,
    color: '#75C943',
    bgClass: 'bg-gradient-to-br from-[#ECF9E2] to-[#FFFFFF]',
    spanClass: 'lg:col-span-4',
    badge: 'Parent Partnership',
  },
  {
    title: 'Progress Monitoring',
    desc: 'Therapy should have measurable goals. We monitor development and modify intervention plans as appropriate.',
    icon: LineChart,
    color: '#087CC1',
    bgClass: 'bg-gradient-to-br from-[#E8F0FA] to-[#FFFFFF]',
    spanClass: 'lg:col-span-4',
    badge: 'Measurable Review',
  },
  {
    title: 'Early Intervention Focus',
    desc: 'Early identification and timely intervention can provide children with greater opportunities to develop communication, learning and functional skills.',
    icon: Sunrise,
    color: '#123C78',
    bgClass: 'bg-gradient-to-r from-[#FFF8DF] via-[#FFFFFF] to-[#DFF4FF]/60',
    spanClass: 'lg:col-span-12',
    badge: 'Start Early',
  },
];

export default function WhyChoosePARC() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5FAFF] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC928]/25 text-[#123C78] font-extrabold text-xs uppercase tracking-wider mb-3">
              Why Choose PARC
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#123C78] leading-tight">
              More Than Therapy. A Complete Developmental Support System.
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-3 bg-white px-5 py-3 rounded-3xl shadow-soft border border-[#087CC1]/10">
            <img
              src="/images/child-first-journey.webp"
              alt="PARC Child-first journey: Assessment, Listen, Therapy, Grow, Progress, Thrive"
              className="h-14 w-auto object-contain rounded-xl"
            />
          </div>
        </div>

        {/* Creative Varied Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className={`${feat.spanClass} ${feat.bgClass} clay-card rounded-[2.2rem] p-7 border border-white transition-all duration-300 flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div
                    className="w-14 h-14 rounded-2xl clay-pill flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: feat.color }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <span
                    className="px-3 py-1 rounded-full text-xs font-extrabold bg-white/90 shadow-sm"
                    style={{ color: feat.color }}
                  >
                    {feat.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-[#123C78] mb-2">
                    {feat.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#123C78]/80 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
