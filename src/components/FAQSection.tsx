import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faqData';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] text-xs font-extrabold uppercase tracking-wider mb-3">
            <HelpCircle className="w-4 h-4" />
            <span>Parent FAQs</span>
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#123C78]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-[#123C78]/75 max-w-2xl mx-auto">
            Clear, helpful answers for parents seeking pediatric audiology, speech therapy,
            occupational therapy, sensory integration or special education in Nashik.
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-3xl border transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#F5FAFF] border-[#087CC1]/35 shadow-soft'
                    : 'bg-white border-[#087CC1]/15 hover:border-[#087CC1]/30'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display font-extrabold text-base sm:text-lg text-[#123C78]">
                    {item.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#087CC1] text-white'
                        : 'bg-[#DFF4FF] text-[#087CC1]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-[#123C78]/85 text-sm sm:text-base leading-relaxed">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
