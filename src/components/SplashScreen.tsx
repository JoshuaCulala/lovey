import { motion } from 'framer-motion';
import { giftData } from '../data/giftData';
import { SparkleBurst, VintageFlourish } from './SparkleMark';
import { StarButton } from './StarButton';

interface SplashScreenProps {
  onNext: () => void;
}

export function SplashScreen({ onNext }: SplashScreenProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-between py-6 text-center">
      {/* Top tiny postmark label */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#7FB1DC]/45 bg-[#FCEBF1]/80"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#D98DA8]" />
        <span className="font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.26em] text-[#2D4A6B]/85 font-bold">
          {giftData.splash.subtitle}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#7FB1DC]" />
      </motion.div>

      {/* Center vintage script title */}
      <div className="flex flex-col items-center my-auto px-2">
        <motion.div
          initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: 'spring', bounce: 0.35 }}
          className="mb-3"
        >
          <SparkleBurst className="w-11 h-11" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="font-[var(--font-script)] text-[3.35rem] sm:text-[3.7rem] leading-[0.95] text-[#2D4A6B] tracking-wide drop-shadow-[0_2px_0_rgba(255,255,255,0.95)] select-none"
        >
          happy
          <br />
          new year
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.5 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.65, delay: 0.35 }}
          className="mt-5 mb-2"
        >
          <VintageFlourish className="w-48 h-7" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-[var(--font-display)] font-black text-sm tracking-[0.35em] text-[#C77492] mt-1"
        >
          {giftData.year}
        </motion.p>
      </div>

      {/* Bottom star CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55 }}
        className="flex flex-col items-center gap-3 pt-4"
      >
        <StarButton onClick={onNext} ariaLabel="Open New Year message" />
        <span className="font-[var(--font-typewriter)] text-[11px] tracking-[0.16em] uppercase text-[#2D4A6B]/65">
          Tap the tulip to open
        </span>
      </motion.div>
    </div>
  );
}
