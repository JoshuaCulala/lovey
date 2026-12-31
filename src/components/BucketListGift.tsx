import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, X } from 'lucide-react';
import { giftData } from '../data/giftData';

type ItemStatus = 'done' | 'skipped' | null;

const STORAGE_KEY = 'our-firsts-2027-bucket-list';

function loadStatuses(): Record<string, ItemStatus> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ItemStatus>;
  } catch {
    return {};
  }
}

export function BucketListGift() {
  const { title, subtitle, items } = giftData.bucketList;
  const [statuses, setStatuses] = useState<Record<string, ItemStatus>>(loadStatuses);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
    } catch {
      // Ignore storage quota errors
    }
  }, [statuses]);

  const toggleStatus = (id: string, next: 'done' | 'skipped') => {
    setStatuses((prev) => ({
      ...prev,
      [id]: prev[id] === next ? null : next,
    }));
  };

  return (
    <div className="flex-1 flex flex-col py-1">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="font-[var(--font-script)] text-[2.35rem] leading-none text-[#2D4A6B]">
          {title}
        </h2>
        <p className="font-[var(--font-typewriter)] text-[11.5px] text-[#C77492] mt-1.5">
          {subtitle}
        </p>
      </div>

      {/* Pill rows alternating pastel blue & blush tones */}
      <div className="flex-1 flex flex-col gap-3">
        <div className="space-y-2.5">
          {items.map((item, idx) => {
            const status = statuses[item.id] ?? null;
            const isEven = idx % 2 === 0;

            const rowBg =
              status === 'done'
                ? 'bg-[#3C618A]'
                : status === 'skipped'
                ? 'bg-[#C99CAE]'
                : isEven
                ? 'bg-[#4B76A2]'
                : 'bg-[#D98DA8]';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className={`flex items-center justify-between gap-2.5 rounded-full px-3.5 py-2.5 shadow-[0_3px_10px_rgba(45,74,107,0.14)] transition-colors ${rowBg}`}
              >
                <span
                  className={`font-[var(--font-typewriter)] text-[11.5px] leading-snug text-white flex-1 ${
                    status === 'done'
                      ? 'line-through decoration-white/75 opacity-90'
                      : status === 'skipped'
                      ? 'opacity-80'
                      : ''
                  }`}
                >
                  {item.text}
                </span>

                {/* Right circular buttons: Check & Cross */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleStatus(item.id, 'done')}
                    aria-label={`Mark "${item.text}" as completed`}
                    aria-pressed={status === 'done'}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                      status === 'done'
                        ? 'bg-white text-[#2D4A6B] scale-105 shadow-sm'
                        : 'border border-white/65 text-white hover:bg-white/20'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" strokeWidth={2.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleStatus(item.id, 'skipped')}
                    aria-label={`Mark "${item.text}" as not yet`}
                    aria-pressed={status === 'skipped'}
                    className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                      status === 'skipped'
                        ? 'bg-[#FADCE6] text-[#2D4A6B] scale-105 shadow-sm'
                        : 'border border-white/65 text-white hover:bg-white/20'
                    }`}
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={2.8} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Soft intentional note below the pill */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-col items-center justify-center text-center py-7 px-5 rounded-2xl border border-dashed border-[#D98DA8]/50 bg-[#FCEBF1]/40 mt-2"
        >
          <div className="w-8 h-8 rounded-full bg-white/85 flex items-center justify-center mb-2.5 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#C77492]" />
          </div>
          <p className="font-[var(--font-typewriter)] text-[11.5px] italic text-[#2D4A6B]/75 leading-relaxed">
            More firsts to plan together after New Year...
          </p>
        </motion.div>
      </div>
    </div>
  );
}
