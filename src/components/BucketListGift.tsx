import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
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
                    className={`min-w-[40px] min-h-[40px] w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                      status === 'done'
                        ? 'bg-white text-[#2D4A6B] scale-105 shadow-sm'
                        : 'border border-white/65 text-white hover:bg-white/20'
                    }`}
                  >
                    <Check className="w-4 h-4" strokeWidth={2.8} />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleStatus(item.id, 'skipped')}
                    aria-label={`Mark "${item.text}" as not yet`}
                    aria-pressed={status === 'skipped'}
                    className={`min-w-[40px] min-h-[40px] w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer focus:outline-none ${
                      status === 'skipped'
                        ? 'bg-[#FADCE6] text-[#2D4A6B] scale-105 shadow-sm'
                        : 'border border-white/65 text-white hover:bg-white/20'
                    }`}
                  >
                    <X className="w-4 h-4" strokeWidth={2.8} />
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
            {/* Minimal thin-line tulip-heart SVG icon */}
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-4.5 h-4.5"
              aria-hidden="true"
            >
              {/* Heart shaped like a blooming tulip */}
              <path
                d="M12 13.4C9.2 11.7 6.8 9.6 6.8 7.1C6.8 5.4 8 4.2 9.5 4.2C10.5 4.2 11.4 4.7 12 5.6C12.6 4.7 13.5 4.2 14.5 4.2C16 4.2 17.2 5.4 17.2 7.1C17.2 9.6 14.8 11.7 12 13.4Z"
                stroke="#C77492"
                strokeWidth="1.4"
                strokeLinejoin="round"
                fill="#FADCE6"
                fillOpacity="0.6"
              />
              {/* Fine center petal fold */}
              <path
                d="M12 5.8C11.4 7.7 11.4 9.8 12 12.8"
                stroke="#C77492"
                strokeWidth="1.1"
                strokeLinecap="round"
                strokeOpacity="0.65"
              />
              {/* Delicate stem */}
              <path
                d="M12 13.4V20.2"
                stroke="#C77492"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Two delicate base leaves */}
              <path
                d="M12 19.6C9.6 19.5 7.9 18.1 7.4 16.2C9.6 16.2 11.2 17.3 12 19.6Z"
                stroke="#C77492"
                strokeWidth="1.2"
                strokeLinejoin="round"
                fill="#FADCE6"
                fillOpacity="0.4"
              />
              <path
                d="M12 19.6C14.4 19.5 16.1 18.1 16.6 16.2C14.4 16.2 12.8 17.3 12 19.6Z"
                stroke="#C77492"
                strokeWidth="1.2"
                strokeLinejoin="round"
                fill="#FADCE6"
                fillOpacity="0.4"
              />
            </svg>
          </div>
          <p className="font-[var(--font-typewriter)] text-[11.5px] italic text-[#2D4A6B]/75 leading-relaxed">
            More firsts to plan together after New Year... 🫶
          </p>
        </motion.div>
      </div>
    </div>
  );
}
