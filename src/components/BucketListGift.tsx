import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Plus, Sparkles, X } from 'lucide-react';
import { giftData, type BucketListItem } from '../data/giftData';

type ItemStatus = 'done' | 'skipped' | null;

const STORAGE_KEY = 'our-firsts-2027-bucket-list';
const CUSTOM_ITEMS_KEY = 'our-firsts-2027-bucket-list-custom';

function loadStatuses(): Record<string, ItemStatus> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, ItemStatus>;
  } catch {
    return {};
  }
}

function loadCustomItems(): BucketListItem[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_ITEMS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as BucketListItem[]) : [];
  } catch {
    return [];
  }
}

export function BucketListGift() {
  const { title, subtitle, items } = giftData.bucketList;
  const [statuses, setStatuses] = useState<Record<string, ItemStatus>>(loadStatuses);
  const [customItems, setCustomItems] = useState<BucketListItem[]>(loadCustomItems);
  const [draft, setDraft] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
    } catch {
      // Ignore storage quota errors
    }
  }, [statuses]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_ITEMS_KEY, JSON.stringify(customItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [customItems]);

  const allItems = [...items, ...customItems];

  const toggleStatus = (id: string, next: 'done' | 'skipped') => {
    setStatuses((prev) => ({
      ...prev,
      [id]: prev[id] === next ? null : next,
    }));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    const newItem: BucketListItem = {
      id: `custom-${Date.now()}`,
      text: trimmed,
    };
    setCustomItems((prev) => [...prev, newItem]);
    setDraft('');
  };

  const completedCount = allItems.filter((item) => statuses[item.id] === 'done').length;

  return (
    <div className="flex-1 flex flex-col py-1">
      {/* Header */}
      <div className="text-center mb-3.5">
        <h2 className="font-[var(--font-script)] text-[2.35rem] leading-none text-[#2D4A6B]">
          {title}
        </h2>
        <p className="font-[var(--font-typewriter)] text-[11.5px] text-[#C77492] mt-1.5">
          {subtitle}
        </p>
        <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#DCECFB] text-[#2D4A6B] font-[var(--font-typewriter)] text-[10px] font-bold tracking-wider uppercase">
          <span>{completedCount}</span>
          <span>/</span>
          <span>{allItems.length} unlocked</span>
        </div>
      </div>

      {/* Scrollable pill rows alternating pastel blue & blush tones */}
      <div className="custom-scroll flex-1 overflow-y-auto pr-0.5 space-y-2.5 max-h-[54dvh]">
        {allItems.map((item, idx) => {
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
              transition={{ duration: 0.28, delay: Math.min(idx * 0.03, 0.24) }}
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

        {/* Soft dashed input to add future firsts together */}
        <motion.form
          onSubmit={handleAddItem}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="flex items-center gap-2 rounded-full border-2 border-dashed border-[#7FB1DC]/70 bg-gradient-to-r from-[#F2F8FE]/90 to-[#FDF1F6]/90 pl-3.5 pr-1.5 py-1.5 mt-3 focus-within:border-[#D98DA8] transition-colors"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a future first together..."
            aria-label="Add a future first together"
            maxLength={64}
            className="flex-1 min-w-0 bg-transparent font-[var(--font-typewriter)] text-[11.5px] text-[#2D4A6B] placeholder:text-[#2D4A6B]/45 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Add goal"
            className="w-7 h-7 rounded-full bg-gradient-to-br from-[#4B76A2] to-[#D98DA8] text-white flex items-center justify-center shrink-0 shadow-sm transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 focus:outline-none"
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2.8} />
          </button>
        </motion.form>

        {/* Sweet intentional empty-space note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-col items-center justify-center text-center py-6 px-4 rounded-2xl border border-dashed border-[#D98DA8]/45 bg-[#FCEBF1]/35 mt-3"
        >
          <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center mb-2 shadow-sm">
            <Sparkles className="w-4 h-4 text-[#C77492]" />
          </div>
          <p className="font-[var(--font-typewriter)] text-[11.5px] italic text-[#2D4A6B]/75 leading-relaxed">
            More to fill out together soon...
          </p>
        </motion.div>
      </div>
    </div>
  );
}
