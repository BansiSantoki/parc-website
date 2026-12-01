import { motion } from 'framer-motion';

const PRINCIPLES = [
  {
    num: '01',
    title: 'Child-Centred',
    desc: 'The child comes before the diagnosis.',
    color: '#E91E8F',
    softBg: '#FCE7F3',
  },
  {
    num: '02',
    title: 'Multidisciplinary',
    desc: 'Different professionals work toward connected developmental goals.',
    color: '#087CC1',
    softBg: '#DFF4FF',
  },
  {
    num: '03',
    title: 'Individualised',
    desc: 'Therapy goals are based on assessment rather than a standard package.',
    color: '#75C943',
    softBg: '#ECF9E2',
  },
  {
    num: '04',
    title: 'Family Involvement',
    desc: 'Parents receive guidance to support development beyond the clinic.',
    color: '#FF9638',
    softBg: '#FFF1E2',
  },
  {
    num: '05',
    title: 'Functional Goals',
    desc: 'We focus on meaningful participation in everyday life.',
    color: '#123C78',
    softBg: '#E8F0FA',
  },
  {
    num: '06',
    title: 'Progress Focused',
    desc: 'Goals and intervention plans can be reviewed as the child develops.',
    color: '#087CC1',
    softBg: '#DFF4FF',
  },
];

export default function PrinciplesSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] font-extrabold text-xs uppercase tracking-wider mb-3">
            The PARC Difference
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#123C78] leading-tight">
            Six Principles That Shape Our Care
          </h2>
          <p className="mt-3 text-base text-[#123C78]/75">
            Every assessment, therapy session and parent conversation at PARC is anchored in these
            six commitments.
          </p>
        </div>

        {/* Connected Stepping-Stone 3D Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINCIPLES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              whileHover={{ y: -6 }}
              className="relative rounded-[2.2rem] p-7 border-2 border-white clay-card transition-all"
              style={{ backgroundColor: item.softBg }}
            >
              <div className="flex items-center justify-between mb-4">
                <span
                  className="px-4 py-1.5 rounded-full text-white font-display font-black text-sm shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  {item.num}
                </span>
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <h3 className="font-display font-black text-xl text-[#123C78] mb-2">
                {item.title}
              </h3>
              <p className="text-sm sm:text-base text-[#123C78]/85 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual Inspiration Graphic */}
        <div className="mt-10 rounded-4xl overflow-hidden border border-[#087CC1]/15 bg-[#F5FAFF] p-3 sm:p-4 shadow-soft">
          <img
            src="/images/six-principles.webp"
            alt="Six Principles That Shape Our Care at PARC: Child-Centred, Multidisciplinary, Individualised, Family Involvement, Functional Goals, Progress Focused"
            loading="lazy"
            className="w-full h-auto rounded-3xl object-contain"
          />
        </div>
      </div>
    </section>
  );
}
