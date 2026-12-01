import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Ear,
  MessageCircle,
  Hand,
  Sparkles,
  BookOpenCheck,
  Baby,
  ArrowRight,
  Radio,
} from 'lucide-react';
import { CORE_SERVICES } from '../../data/servicesData';

const SERVICE_ICONS = [Ear, MessageCircle, Hand, Sparkles, BookOpenCheck, Baby];

export default function ServicesSection() {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DFF4FF] text-[#087CC1] font-extrabold text-xs uppercase tracking-wider mb-3">
            Our Core Services
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-[42px] text-[#123C78] leading-tight">
            Comprehensive Pediatric Development &amp; Rehabilitation Services
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#123C78]/75">
            Six specialised disciplines working seamlessly together under one child-friendly roof
            in Nashik.
          </p>
        </div>

        {/* Creative Staggered Service Showcase */}
        <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:flex-col md:gap-0 md:overflow-visible md:px-0 md:pb-0 md:space-y-8">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx];
            const isEven = idx % 2 === 0;

            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45 }}
                className="group w-[78vw] max-w-sm shrink-0 snap-center rounded-[2.5rem] border border-[#087CC1]/10 p-5 shadow-soft transition-all duration-300 hover:shadow-soft-lg sm:p-8 md:w-auto md:max-w-none"
                style={{ backgroundColor: service.softBg }}
              >
                <div
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Image Block */}
                  <div
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:order-1' : 'lg:order-2'
                    } relative overflow-hidden rounded-[2rem] border-4 border-white shadow-soft bg-white`}
                  >
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      loading="lazy"
                      className="w-full h-60 sm:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute top-3 left-3 px-3.5 py-1 rounded-full text-xs font-black text-white shadow-md"
                      style={{ backgroundColor: service.accentColor }}
                    >
                      {service.number} &bull; {service.badgeText}
                    </span>
                  </div>

                  {/* Content Block */}
                  <div
                    className={`lg:col-span-7 ${
                      isEven ? 'lg:order-2' : 'lg:order-1'
                    } space-y-4 sm:px-2`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="w-14 h-14 rounded-2xl clay-pill flex items-center justify-center text-white shrink-0"
                        style={{ backgroundColor: service.accentColor }}
                      >
                        <Icon className="w-7 h-7" />
                      </div>
                      <div>
                        <span
                          className="text-xs font-black uppercase tracking-widest"
                          style={{ color: service.accentColor }}
                        >
                          Service {service.number}
                        </span>
                        <h3 className="font-display font-black text-2xl sm:text-3xl text-[#123C78]">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-base sm:text-lg text-[#123C78]/85 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    {/* Preview Pills */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {service.items.slice(0, 5).map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1.5 rounded-full bg-white/90 text-[#123C78] text-xs font-bold border border-white shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                      {service.items.length > 5 && (
                        <span className="px-3 py-1.5 rounded-full bg-white/60 text-[#123C78]/75 text-xs font-bold">
                          +{service.items.length - 5} more areas
                        </span>
                      )}
                    </div>

                    <div className="pt-2">
                      <Link
                        to={service.route}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-white font-display font-extrabold text-sm shadow-md transition-all duration-300 hover:gap-3.5 hover:-translate-y-0.5"
                        style={{ backgroundColor: service.accentColor }}
                      >
                        <span>
                          Explore{' '}
                          {service.shortTitle === 'Speech & Language'
                            ? 'Speech Therapy'
                            : service.shortTitle}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Dedicated Hearing Aids & Cochlear Implant Rehab Feature Bar */}
        <div className="mt-10 rounded-[2.2rem] bg-gradient-to-r from-[#123C78] to-[#087CC1] p-6 sm:p-8 text-white shadow-soft-lg flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFC928] text-[#123C78] flex items-center justify-center shrink-0">
              <Radio className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#FFC928]">
                Specialized Hearing Rehabilitation
              </span>
              <h3 className="font-display font-black text-xl sm:text-2xl">
                Hearing Aids &amp; Cochlear Implant Rehabilitation
              </h3>
              <p className="text-sm text-[#DFF4FF] mt-1">
                From hearing technology to listening, auditory skills, speech perception, language
                and school communication.
              </p>
            </div>
          </div>
          <Link
            to="/hearing-aids-cochlear-implant-rehabilitation"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FFC928] hover:bg-[#FFD858] text-[#123C78] font-display font-extrabold text-sm shrink-0 transition-transform hover:-translate-y-0.5"
          >
            <span>Explore Hearing Rehabilitation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
