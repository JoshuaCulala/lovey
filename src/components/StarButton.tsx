import { motion } from 'framer-motion';

interface StarButtonProps {
  onClick: () => void;
  ariaLabel: string;
  size?: 'md' | 'lg';
}

export function StarButton({ onClick, ariaLabel, size = 'lg' }: StarButtonProps) {
  const dimensions = size === 'lg' ? 'w-14 h-14 text-2xl' : 'w-12 h-12 text-xl';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.09, rotate: 12 }}
      whileTap={{ scale: 0.92, rotate: -6 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      className={`${dimensions} relative rounded-full bg-gradient-to-br from-[#4E76A1] to-[#D98DA8] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(60,97,138,0.28)] ring-2 ring-white ring-offset-2 ring-offset-[#F7D4E0]/70 cursor-pointer select-none focus:outline-none focus-visible:ring-[#3C618A]`}
    >
      <span className="leading-none -mt-0.5 drop-shadow-sm" aria-hidden="true">
        ★
      </span>
    </motion.button>
  );
}
