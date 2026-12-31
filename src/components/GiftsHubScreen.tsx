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
  digit: string;
  label: string;
  hint: string;
  tone: 'blue' | 'pink';
}> = [
  { id: 'wrapped', digit: '2', label: 'Wrapped', hint: 'Our 2026 recap', tone: 'blue' },
  { id: 'firsts', digit: '0', label: 'Our Firsts', hint: 'Photo memories', tone: 'pink' },
  { id: 'bucket', digit: '2', label: 'Bucket List', hint: 'Next firsts', tone: 'pink' },
  { id: 'letter', digit: '7', label: 'The Letter', hint: 'Song & love note', tone: 'blue' },
];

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

      {/* 2x2 Tile Grid forming "2" "0" "2" "7" in pastel blue & light pink */}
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

              {/* Big bold digit */}
              <span className="font-[var(--font-display)] font-black text-[3.8rem] leading-none tracking-tight drop-shadow-[0_2px_0_rgba(0,0,0,0.08)]">
                {tile.digit}
              </span>

              {/* Subtle label underneath */}
              <span className="font-[var(--font-typewriter)] text-[10.5px] font-bold uppercase tracking-[0.14em] opacity-95 mt-1">
                {tile.label}
              </span>
              <span className="font-[var(--font-typewriter)] text-[9.5px] opacity-80 mt-0.5 leading-tight">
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
        <p className="font-[var(--font-typewriter)] text-[11px] uppercase tracking-[0.18em] text-[#2D4A6B]/65">
          {openedGifts.length === 4
            ? 'All 4 keepsakes opened ♥'
            : `Tap any tile • ${openedGifts.length}/4 opened`}
        </p>
      </motion.div>
    </div>
  );
}
