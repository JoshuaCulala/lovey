import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

interface KeepsakeCardProps {
  children: ReactNode;
  showBack?: boolean;
  onBack?: () => void;
  backLabel?: string;
  className?: string;
}

export function KeepsakeCard({
  children,
  showBack = false,
  onBack,
  backLabel = 'Back to Gifts',
  className = '',
}: KeepsakeCardProps) {
  return (
    <div className="stamp-shadow w-full max-w-[400px] mx-auto">
      <div
        className={`postage-stamp-card relative w-full min-h-[82dvh] flex flex-col overflow-hidden ${className}`}
      >
        {/* Subtle inner paper grain layer */}
        <div className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

        {/* Persistent top-edge rounded pastel-slate pill/handle indicator */}
        <div className="relative z-10 flex flex-col items-center shrink-0 mb-3">
          <div className="w-16 h-1.5 rounded-full bg-[#3C618A]/55 shadow-inner" />
        </div>

        {/* Optional subtle "Back to Gifts" circular button */}
        {showBack && onBack && (
          <div className="relative z-20 flex items-center justify-between mb-1 -mt-1">
            <motion.button
              type="button"
              onClick={onBack}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              aria-label={backLabel}
              className="group inline-flex items-center gap-1.5 text-[#2D4A6B] focus:outline-none cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-[#3C618A] text-[#FFF9FB] flex items-center justify-center shadow-sm transition-colors group-hover:bg-[#C77492]">
                <ArrowLeft className="w-4 h-4" strokeWidth={2.5} />
              </span>
              <span className="font-[var(--font-typewriter)] text-[11px] font-bold uppercase tracking-[0.14em] text-[#2D4A6B]/85 group-hover:text-[#C77492]">
                Gifts
              </span>
            </motion.button>
            <span className="font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.2em] text-[#C77492]/80 font-bold">
              2027
            </span>
          </div>
        )}

        {/* Inner vintage border frame */}
        <div className="relative z-10 flex-1 flex flex-col rounded-2xl vintage-inner-border px-4 py-5 sm:px-5 sm:py-6">
          {children}
        </div>
      </div>
    </div>
  );
}
