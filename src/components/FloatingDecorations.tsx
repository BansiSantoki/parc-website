import { motion } from 'framer-motion';

export function Floating3DShapes() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Soft Cloud Left */}
      <motion.div
        animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-[4%] hidden md:block opacity-80"
      >
        <svg width="92" height="54" viewBox="0 0 92 54" fill="none">
          <path
            d="M22 48H72C81.941 48 90 39.941 90 30C90 20.89 83.235 13.36 74.442 12.164C70.935 5.012 63.578 0 55 0C43.954 0 35 8.954 35 20C35 20.66 35.032 21.312 35.095 21.956C33.178 20.715 30.896 20 28.444 20C21.571 20 16 25.571 16 32.444C16 33.19 16.066 33.92 16.192 34.629C7.921 35.534 1.5 42.548 1.5 51.06C1.5 51.381 1.509 51.698 1.528 52.012C1.528 52.012 10.67 48 22 48Z"
            fill="#DFF4FF"
          />
        </svg>
      </motion.div>

      {/* 3D Puzzle Piece Pink */}
      <motion.div
        animate={{ y: [0, 14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 right-[6%] hidden lg:block drop-shadow-md"
      >
        <svg width="46" height="46" viewBox="0 0 48 48" fill="none">
          <rect x="6" y="10" width="30" height="30" rx="8" fill="#E91E8F" fillOpacity="0.18" />
          <path
            d="M12 14H20C20 11 22 9 24.5 9C27 9 29 11 29 14H36V21C39 21 41 23 41 25.5C41 28 39 30 36 30V38H12V14Z"
            fill="#E91E8F"
            fillOpacity="0.85"
          />
        </svg>
      </motion.div>

      {/* 3D Star Warm Yellow */}
      <motion.div
        animate={{ y: [0, -12, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-24 left-[8%] hidden md:block drop-shadow-sm"
      >
        <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 3L24.9 13.1L36 14.7L28 22.5L29.9 33.6L20 28.4L10.1 33.6L12 22.5L4 14.7L15.1 13.1L20 3Z"
            fill="#FFC928"
            stroke="#FF9638"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>

      {/* 3D Building Block Green & Blue */}
      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -6, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-20 right-[10%] hidden md:block"
      >
        <svg width="52" height="52" viewBox="0 0 52 52" fill="none">
          <rect x="6" y="16" width="24" height="24" rx="6" fill="#75C943" fillOpacity="0.85" />
          <rect x="22" y="6" width="22" height="22" rx="6" fill="#087CC1" fillOpacity="0.85" />
          <circle cx="33" cy="17" r="4" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      </motion.div>

      {/* Subtle Soft Gradient Orbs */}
      <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#DFF4FF]/70 blur-3xl" />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full bg-[#FFC928]/15 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-[#087CC1]/10 blur-3xl" />
    </div>
  );
}
