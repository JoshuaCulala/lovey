import { useState } from 'react';
import { motion } from 'framer-motion';
import { Disc3 } from 'lucide-react';
import { giftData } from '../data/giftData';

export function WrappedGift() {
  const { title, subtitle, stats, soundtrackHeading, soundtracks } = giftData.wrapped;
  const featured = soundtracks[0];
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <div className="flex-1 flex flex-col gap-5 py-1">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-[var(--font-script)] text-[2.4rem] leading-none text-[#2D4A6B]">
          {title}
        </h2>
        <p className="font-[var(--font-typewriter)] text-[12px] text-[#C77492] mt-1.5 tracking-wide">
          {subtitle}
        </p>
      </div>

      {/* 2x2 Framed Stat Cards */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat, idx) => {
          const isPinkHeader = idx === 1 || idx === 2;
          return (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`flex flex-col rounded-2xl border-2 bg-white/85 overflow-hidden shadow-[0_4px_12px_rgba(45,74,107,0.1)] ${
                isPinkHeader ? 'border-[#D98DA8]' : 'border-[#5A84B0]'
              }`}
            >
              {/* Pastel pill header */}
              <div
                className={`px-2 py-2 text-center min-h-[42px] flex items-center justify-center ${
                  isPinkHeader ? 'bg-[#D98DA8]' : 'bg-[#4B76A2]'
                }`}
              >
                <span className="font-[var(--font-display)] font-extrabold text-[8.5px] leading-[1.25] tracking-[0.11em] text-white uppercase">
                  {stat.label}
                </span>
              </div>

              {/* Soft body */}
              <div className="flex-1 flex items-center justify-center p-2.5 sm:p-3 text-center min-h-[74px] sm:min-h-[78px]">
                <span className="font-[var(--font-typewriter)] font-bold text-[11.5px] sm:text-[12.5px] leading-snug text-[#2D4A6B]">
                  {stat.value}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Single Featured Soundtrack Section */}
      {featured && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="rounded-2xl border-2 border-[#5A84B0] bg-[#F2F8FE]/85 overflow-hidden shadow-[0_4px_12px_rgba(45,74,107,0.1)] mt-1"
        >
          <div className="bg-gradient-to-r from-[#4B76A2] to-[#D98DA8] px-3 py-2 flex items-center justify-center gap-1.5">
            <Disc3 className="w-3.5 h-3.5 text-white/95 shrink-0" />
            <span className="font-[var(--font-display)] font-extrabold text-[8.5px] leading-tight tracking-[0.1em] text-white uppercase text-center">
              {soundtrackHeading}
            </span>
          </div>

          <div className="flex items-center justify-center gap-3.5 p-4">
            {/* Square cover artwork with delicate vinyl fallback */}
            <div className="relative w-20 h-20 sm:w-22 sm:h-22 shrink-0 rounded-xl overflow-hidden border border-[#7FB1DC]/45 bg-gradient-to-br from-[#DCECFB] to-[#FADCE6] shadow-sm flex items-center justify-center">
              {!coverFailed && featured.coverUrl ? (
                <img
                  src={featured.coverUrl}
                  alt={`${featured.title} by ${featured.artist}`}
                  onError={() => setCoverFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Disc3 className="w-9 h-9 text-[#C77492]" strokeWidth={1.5} />
              )}
            </div>

            {/* Song title & artist with full breathing room */}
            <div className="flex-1 min-w-0 text-left">
              <p className="font-[var(--font-typewriter)] font-bold text-[12.5px] sm:text-[13px] leading-snug text-[#2D4A6B]">
                {featured.title}
              </p>
              <p className="font-[var(--font-typewriter)] text-[11px] leading-tight text-[#C77492] mt-1">
                {featured.artist}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
