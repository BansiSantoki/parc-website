import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CalendarCheck,
  Ear,
  MessageCircleHeart,
  Puzzle,
  BookOpen,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { CORE_BRAND_FLOW, DEFAULT_WHATSAPP_URL } from '../../data/siteConfig';
import WhatsAppIcon from '../WhatsAppIcon';
import { Floating3DShapes } from '../FloatingDecorations';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#F5FAFF] via-[#FFFFFF] to-[#DFF4FF]/80 pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-6">
      <Floating3DShapes />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 xl:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#087CC1]/20 shadow-soft">
              <span className="flex h-2.5 w-2.5 rounded-full bg-[#75C943]" />
              <span className="text-xs sm:text-sm font-extrabold text-[#087CC1] tracking-wide">
                PARC &bull; Multidisciplinary Child Development Centre, Nashik
              </span>
            </div>

            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-[46px] xl:text-[52px] text-[#123C78] leading-[1.12] tracking-tight">
              Every Child Deserves the Opportunity to{' '}
              <span className="text-[#087CC1]">Communicate</span>,{' '}
              <span className="text-[#E91E8F]">Learn</span> &amp;{' '}
              <span className="inline-block relative">
                <span className="relative z-10 text-[#123C78]">Thrive.</span>
                <span
                  aria-hidden="true"
                  className="absolute left-0 bottom-1 w-full h-3 bg-[#FFC928]/70 rounded-full -z-0"
                />
              </span>
            </h1>

            <p className="font-display font-bold text-lg sm:text-xl text-[#087CC1] leading-snug">
              Comprehensive Pediatric Audiology, Speech Therapy, Occupational Therapy, Sensory
              Integration &amp; Special Education in Nashik.
            </p>

            <div className="space-y-3 text-sm sm:text-base text-[#123C78]/85 leading-relaxed max-w-2xl">
              <p>
                At <strong className="text-[#123C78]">PARC – Pediatric Audiological Rehabilitation Center</strong>,
                we bring different areas of child development together under one coordinated care
                model.
              </p>
              <p>
                From hearing and communication to speech, language, learning, sensory processing
                and functional skills, our multidisciplinary approach is designed around the
                individual needs of every child.
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 pt-2">
              <Link
                to="/book-appointment"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#087CC1] hover:bg-[#123C78] text-white font-display font-extrabold text-sm sm:text-base shadow-glow-blue transition-all duration-300 hover:-translate-y-1"
              >
                <CalendarCheck className="w-5 h-5 text-[#FFC928]" />
                <span>BOOK AN ASSESSMENT</span>
              </Link>

              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-display font-extrabold text-sm sm:text-base shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>WHATSAPP PARC</span>
              </a>
            </div>
          </motion.div>

          {/* Right Visual Composition (Asymmetrical Layered Imagery + Floating 3D Badges) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 xl:col-span-6 relative pt-4 pb-8 sm:px-4"
          >
            {/* Organic Backdrop Blob */}
            <div
              aria-hidden="true"
              className="absolute inset-4 bg-gradient-to-tr from-[#087CC1]/20 via-[#DFF4FF] to-[#FFC928]/25 rounded-[3rem] -rotate-3 scale-105"
            />

            {/* Main Hero Photograph */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-soft-lg bg-white">
              <img
                src="/images/hero-family-reading.webp"
                alt="Happy Indian child with Indian parents and female pediatric therapist reading a picture book at PARC Nashik"
                className="w-full h-[300px] sm:h-[400px] lg:h-[430px] object-cover object-center"
              />
              <div className="bg-gradient-to-r from-[#123C78] to-[#087CC1] px-5 py-3.5 text-white flex items-center justify-between gap-3">
                <div>
                  <p className="font-display font-extrabold text-sm sm:text-base">
                    Hear Better. Communicate Better. Learn Better.
                  </p>
                  <p className="text-xs text-[#DFF4FF]">
                    Coordinated Pediatric Care in Indira Nagar, Nashik
                  </p>
                </div>
                <span className="hidden sm:inline-flex px-3 py-1 rounded-full bg-[#FFC928] text-[#123C78] font-extrabold text-xs shrink-0">
                  Child-First
                </span>
              </div>
            </div>

            {/* Overlapping Secondary Photo Card (Bottom Left) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -bottom-2 -left-2 lg:-left-6 z-20 w-48 md:w-56 rounded-3xl overflow-hidden border-4 border-white shadow-soft-lg bg-white"
            >
              <img
                src="/images/sensory-integration-play.webp"
                alt="Indian child engaged in sensory play with parents and therapist at PARC"
                className="w-full h-32 object-cover"
              />
            </motion.div>

            {/* Floating 3D Pill: Hearing & Audiology */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-3 right-2 sm:right-6 z-20 clay-pill bg-white rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 border border-[#087CC1]/15"
            >
              <span className="w-9 h-9 rounded-xl bg-[#DFF4FF] text-[#087CC1] flex items-center justify-center">
                <Ear className="w-5 h-5" />
              </span>
              <div className="text-left">
                <p className="font-display font-extrabold text-xs text-[#123C78]">
                  Pediatric Audiology
                </p>
                <p className="text-[11px] text-[#087CC1] font-semibold">Hearing &amp; Listening</p>
              </div>
            </motion.div>

            {/* Floating 3D Pill: Speech & Communication */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden md:flex absolute top-1/2 -left-6 z-20 clay-pill bg-white rounded-2xl px-3.5 py-2.5 items-center gap-2.5 border border-[#E91E8F]/20"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FCE7F3] text-[#E91E8F] flex items-center justify-center">
                <MessageCircleHeart className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display font-extrabold text-xs text-[#123C78]">
                  Speech &amp; Language
                </p>
                <p className="text-[11px] text-[#E91E8F] font-semibold">Communication</p>
              </div>
            </motion.div>

            {/* Floating 3D Pill: OT & Sensory */}
            <motion.div
              animate={{ y: [0, -9, 0] }}
              transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-3 right-2 sm:right-6 z-20 clay-pill bg-white rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 border border-[#FF9638]/25"
            >
              <span className="w-9 h-9 rounded-xl bg-[#FFF1E2] text-[#FF9638] flex items-center justify-center">
                <Puzzle className="w-5 h-5" />
              </span>
              <div>
                <p className="font-display font-extrabold text-xs text-[#123C78]">
                  OT &amp; Sensory
                </p>
                <p className="text-[11px] text-[#75C943] font-bold">Play &bull; Learn &bull; Grow</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Core Brand Message Bar: HEAR -> COMMUNICATE -> DEVELOP -> LEARN -> THRIVE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-12 sm:mt-16 bg-white/95 backdrop-blur rounded-4xl p-4 sm:p-6 border border-[#087CC1]/15 shadow-soft"
        >
          <div className="flex items-center justify-between gap-2 mb-4 px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FFC928]" />
              <span className="font-display font-extrabold text-xs sm:text-sm uppercase tracking-wider text-[#123C78]">
                The Connected PARC Pathway
              </span>
            </div>
            <Link
              to="/about"
              className="text-xs font-extrabold text-[#087CC1] hover:underline inline-flex items-center gap-1"
            >
              <span>About Our Model</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CORE_BRAND_FLOW.map((item, idx) => (
              <Link
                key={item.step}
                to={item.link}
                className="group relative flex items-center lg:flex-col lg:items-start gap-3 p-3.5 rounded-3xl border border-transparent hover:border-[#087CC1]/25 transition-all hover:-translate-y-0.5"
                style={{ backgroundColor: item.bg }}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-7 h-7 rounded-full text-white font-display font-black text-xs flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.color }}
                  >
                    {idx + 1}
                  </span>
                  <span
                    className="font-display font-black text-sm tracking-wide"
                    style={{ color: item.color }}
                  >
                    {item.step}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#123C78]/85 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 hidden" />
                  <span>{item.subtitle}</span>
                </p>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
