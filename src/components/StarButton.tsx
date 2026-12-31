import { motion } from 'framer-motion';

interface StarButtonProps {
  onClick: () => void;
  ariaLabel: string;
  size?: 'md' | 'lg';
}

export function StarButton({ onClick, ariaLabel, size = 'lg' }: StarButtonProps) {
  const dimensions = size === 'lg' ? 'w-16 h-16' : 'w-12 h-12';
  const iconSize = size === 'lg' ? 'w-8 h-8' : 'w-6 h-6';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ scale: 1.09, rotate: 6 }}
      whileTap={{ scale: 0.92, rotate: -4 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      className={`${dimensions} tulip-breathe relative rounded-full bg-gradient-to-br from-[#4E76A1] to-[#D98DA8] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(60,97,138,0.28)] ring-2 ring-white ring-offset-2 ring-offset-[#F7D4E0]/70 cursor-pointer select-none focus:outline-none focus-visible:ring-[#3C618A]`}
    >
      {/* Minimalist tulip SVG icon */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`${iconSize} drop-shadow-sm`}
        aria-hidden="true"
      >
        {/* Tulip petals */}
        <path
          d="M12 13.5C8.5 13.5 6.5 11.2 6.5 7.8C6.5 6.1 7 4.7 7.6 3.9C8.8 4.4 9.9 5.3 10.6 6.4C11 5.1 11.5 4 12 3.2C12.5 4 13 5.1 13.4 6.4C14.1 5.3 15.2 4.4 16.4 3.9C17 4.7 17.5 6.1 17.5 7.8C17.5 11.2 15.5 13.5 12 13.5Z"
          fill="#FFF9FB"
        />
        {/* Stem */}
        <path
          d="M12 13.3V20.5"
          stroke="#FFF9FB"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Delicate side leaves */}
        <path
          d="M12 19.6C9.6 19.5 8 18.2 7.5 16.3C9.6 16.2 11.2 17.3 12 19.6Z"
          fill="#FFF9FB"
          fillOpacity="0.92"
        />
        <path
          d="M12 19.6C14.4 19.5 16 18.2 16.5 16.3C14.4 16.2 12.8 17.3 12 19.6Z"
          fill="#FFF9FB"
          fillOpacity="0.92"
        />
      </svg>
    </motion.button>
  );
}
