import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { giftData } from '../data/giftData';

export type GiftId = 'wrapped' | 'firsts' | 'bucket' | 'letter';

interface GiftsHubScreenProps {
  openedGifts: GiftId[];
  onOpenGift: (id: GiftId) => void;
}

const TILES: Array<{
  id: GiftId;
  label: string;
  hint: string;
  tone: 'blue' | 'pink';
}> = [
  { id: 'wrapped', label: 'Wrapped', hint: 'Our 2026 recap', tone: 'blue' },
  { id: 'firsts', label: 'Our Firsts', hint: 'Photo memories', tone: 'pink' },
  { id: 'bucket', label: 'Bucket List', hint: 'Next firsts', tone: 'pink' },
  { id: 'letter', label: 'The Letter', hint: 'A note for my lovey', tone: 'blue' },
];

function TileIcon({ id }: { id: GiftId }) {
  const baseProps = {
    viewBox: '0 0 36 36',
    fill: 'none',
    className: 'w-11 h-11 mb-2.5 drop-shadow-[0_1px_0_rgba(0,0,0,0.06)]',
    'aria-hidden': true as const,
  };

  if (id === 'wrapped') {
    // Minimal vinyl record / music disc line-art icon
    return (
      <svg {...baseProps}>
        <circle cx="18" cy="18" r="12.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="18" cy="18" r="4.2" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="18" cy="18" r="1.2" fill="currentColor" />
        <path
          d="M11 13.5C12.3 11.4 14.5 9.9 17 9.6"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
        <path
          d="M25 22.5C23.7 24.6 21.5 26.1 19 26.4"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeOpacity="0.8"
        />
      </svg>
    );
  }

  if (id === 'firsts') {
    // Minimal camera / polaroid line-art icon
    return (
      <svg {...baseProps}>
        <rect
          x="6.5"
          y="10.5"
          width="23"
          height="17"
          rx="3.2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M13 10.5L14.8 7.5H21.2L23 10.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="19" r="4.8" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="25.2" cy="14.6" r="1.1" fill="currentColor" />
      </svg>
    );
  }

  if (id === 'bucket') {
    // Minimal tulip line-art icon
    return (
      <svg {...baseProps}>
        <path
          d="M18 19.5C13.6 19.5 11 16.5 11 12.2C11 9.9 11.7 8.1 12.6 7C14.1 7.6 15.5 8.8 16.3 10.2C16.8 8.5 17.4 7.1 18 6.1C18.6 7.1 19.2 8.5 19.7 10.2C20.5 8.8 21.9 7.6 23.4 7C24.3 8.1 25 9.9 25 12.2C25 16.5 22.4 19.5 18 19.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M18 19.5V29.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M18 28.4C14.6 28.2 12.2 26.2 11.6 23.6C14.6 23.5 16.9 25.1 18 28.4Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M18 28.4C21.4 28.2 23.8 26.2 24.4 23.6C21.4 23.5 19.1 25.1 18 28.4Z"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 'letter' — minimal envelope with heart line-art icon
  return (
    <svg {...baseProps}>
      <rect
        x="6"
        y="9.5"
        width="24"
        height="17"
        rx="2.8"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M6.8 11.2L15.2 18.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M29.2 11.2L20.8 18.1"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M18 22.8C18 22.8 14.3 20.1 14.3 17.5C14.3 16.1 15.3 15.1 16.5 15.1C17.2 15.1 17.7 15.5 18 16.1C18.3 15.5 18.8 15.1 19.5 15.1C20.7 15.1 21.7 16.1 21.7 17.5C21.7 20.1 18 22.8 18 22.8Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.22"
      />
    </svg>
  );
}

export function GiftsHubScreen({ openedGifts, onOpenGift }: GiftsHubScreenProps) {
  return (
    <div className="flex-1 flex flex-col justify-between py-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center mb-5"
      >
        <h2 className="font-[var(--font-display)] font-black text-[2.15rem] sm:text-[2.35rem] leading-none tracking-[0.06em] text-[#2D4A6B]">
          {giftData.hub.title}
        </h2>
        <p className="font-[var(--font-script)] italic text-[1.12rem] text-[#C77492] mt-1.5">
          {giftData.hub.subtitle}
        </p>
      </motion.div>

      {/* 2x2 Tile Grid with cohesive thin-line icons */}
      <div className="grid grid-cols-2 gap-3.5 my-auto">
        {TILES.map((tile, index) => {
          const isOpened = openedGifts.includes(tile.id);

          const surfaceClass = isOpened
            ? tile.tone === 'blue'
              ? 'bg-[#7DA6CB] text-white'
              : 'bg-[#E2AEC1] text-[#2D4A6B]'
            : tile.tone === 'blue'
            ? 'bg-[#4B76A2] text-white hover:bg-[#3C618A]'
            : 'bg-[#D98DA8] text-white hover:bg-[#C77492]';

          return (
            <motion.button
              key={tile.id}
              type="button"
              onClick={() => onOpenGift(tile.id)}
              initial={{ opacity: 0, scale: 0.9, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Open ${tile.label}`}
              className={`group relative aspect-square rounded-[1.35rem] flex flex-col items-center justify-center p-3 text-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A6B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF9FB] shadow-[0_10px_20px_rgba(45,74,107,0.18)] ${surfaceClass}`}
            >
              {/* Inner dashed border detail */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-2 rounded-[0.95rem] border border-dashed ${
                  isOpened && tile.tone === 'pink'
                    ? 'border-[#2D4A6B]/25'
                    : 'border-white/45'
                }`}
              />

              {/* Opened check badge */}
              {isOpened && (
                <span
                  aria-label="Opened"
                  className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-white text-[#2D4A6B] flex items-center justify-center shadow-sm"
                >
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
              )}

              {/* Thin-line motif icon */}
              <TileIcon id={tile.id} />

              {/* Tile label & clearer subtitle */}
              <span className="font-[var(--font-typewriter)] text-[11px] font-bold uppercase tracking-[0.13em] leading-tight">
                {tile.label}
              </span>
              <span className="font-[var(--font-typewriter)] text-[10.5px] font-medium opacity-95 mt-1 leading-tight">
                {tile.hint}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Footer note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center pt-5"
      >
        <p className="font-[var(--font-typewriter)] text-[11px] font-bold uppercase tracking-[0.16em] text-[#2D4A6B]/90">
          {openedGifts.length === 4
            ? 'All 4 keepsakes opened ❤️'
            : `Tap any tile • ${openedGifts.length}/4 opened`}
        </p>
      </motion.div>
    </div>
  );
}
