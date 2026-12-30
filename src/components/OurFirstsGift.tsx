import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { CalendarDays, ChevronLeft, ChevronRight, Expand, MapPin, X } from 'lucide-react';
import { giftData } from '../data/giftData';
import { SafeImage } from './SafeImage';

export function OurFirstsGift() {
  const { title, subtitle, milestones } = giftData.ourFirsts;
  const [[index, direction], setSlide] = useState<[number, number]>([0, 0]);
  const [subPhotoIndex, setSubPhotoIndex] = useState(0);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const current = milestones[index];
  const hasMultiple = current.imageUrls.length > 1;
  const isSwitchLayout = hasMultiple && current.collageLayout === 'switch';
  const activeSubIndex = isSwitchLayout ? subPhotoIndex % current.imageUrls.length : 0;

  const paginate = (newDirection: number) => {
    setSubPhotoIndex(0);
    setSlide(([prev]) => {
      const next = (prev + newDirection + milestones.length) % milestones.length;
      return [next, newDirection];
    });
  };

  const goTo = (target: number) => {
    setSubPhotoIndex(0);
    setSlide(([prev]) => [target, target > prev ? 1 : -1]);
  };

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      paginate(1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      paginate(-1);
    }
  };

  const openLightbox = (src: string, alt: string) => {
    setLightbox({ src, alt });
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-1">
      {/* Header */}
      <div className="text-center mb-3">
        <h2 className="font-[var(--font-script)] text-[2.35rem] leading-none text-[#2D4A6B]">
          {title}
        </h2>
        <p className="font-[var(--font-typewriter)] text-[11.5px] text-[#C77492] mt-1.5">
          {subtitle}
        </p>
      </div>

      {/* Polaroid-style pastel slate-blue milestone frame */}
      <div className="relative flex-1 flex flex-col justify-center my-1">
        <div className="relative overflow-hidden rounded-[1.35rem] bg-gradient-to-b from-[#4B76A2] to-[#3C618A] p-3.5 pb-4 shadow-[0_12px_24px_rgba(45,74,107,0.22)] border border-[#7FB1DC]/40">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.id}
              custom={direction}
              initial={{ opacity: 0, x: direction >= 0 ? 48 : -48 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -48 : 48 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={handleDragEnd}
              className="cursor-grab active:cursor-grabbing select-none"
            >
              {/* Photo frame — uses object-contain fallback via lightbox & tuned focal points */}
              <div className="relative aspect-[4/3.6] w-full rounded-xl overflow-hidden bg-[#1F2D3D]/12 border-2 border-white shadow-inner">
                {hasMultiple && !isSwitchLayout ? (
                  <div className="grid grid-cols-2 gap-1 w-full h-full bg-white p-0.5">
                    {current.imageUrls.slice(0, 2).map((url, photoIdx) => {
                      const alt =
                        current.imageAlts?.[photoIdx] || `${current.title} photo ${photoIdx + 1}`;
                      return (
                        <button
                          key={url}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            openLightbox(url, alt);
                          }}
                          aria-label={`View full photo: ${alt}`}
                          className="relative w-full h-full overflow-hidden rounded-[0.45rem] cursor-zoom-in focus:outline-none group"
                        >
                          <SafeImage
                            src={url}
                            alt={alt}
                            fallbackLabel={alt}
                            className="w-full h-full object-cover pointer-events-none transition-transform duration-300 group-hover:scale-[1.03]"
                            style={{
                              objectPosition: current.imagePositions?.[photoIdx] || '50% 45%',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const src = current.imageUrls[activeSubIndex];
                      const alt = current.imageAlts?.[activeSubIndex] || current.title;
                      openLightbox(src, alt);
                    }}
                    aria-label={`View full photo: ${current.title}`}
                    className="relative w-full h-full block cursor-zoom-in focus:outline-none bg-[#EBF3FB]"
                  >
                    <SafeImage
                      src={current.imageUrls[activeSubIndex]}
                      alt={current.imageAlts?.[activeSubIndex] || current.title}
                      fallbackLabel={current.imageAlts?.[activeSubIndex] || current.title}
                      className="w-full h-full object-contain pointer-events-none"
                    />
                  </button>
                )}

                {/* Milestone badge */}
                <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#D98DA8] text-white font-[var(--font-display)] font-black text-[9px] tracking-[0.14em] uppercase shadow-sm">
                  {current.badge}
                </span>

                {/* Tap-to-expand hint button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openLightbox(
                      current.imageUrls[activeSubIndex],
                      current.imageAlts?.[activeSubIndex] || current.title
                    );
                  }}
                  aria-label="Open full photo"
                  className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-[#2D4A6B]/75 text-white flex items-center justify-center shadow-sm hover:bg-[#2D4A6B] cursor-pointer focus:outline-none"
                >
                  <Expand className="w-3.5 h-3.5" />
                </button>

                {/* Photo switcher pills for wide multi-photo slides (e.g. FIRST #5 with Mom) */}
                {isSwitchLayout && (
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-[#2D4A6B]/75 backdrop-blur-sm rounded-full p-1 shadow-sm">
                    {current.imageUrls.map((url, idx) => (
                      <button
                        key={url}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSubPhotoIndex(idx);
                        }}
                        className={`px-2.5 py-0.5 rounded-full font-[var(--font-display)] font-bold text-[9px] transition-colors cursor-pointer ${
                          idx === activeSubIndex
                            ? 'bg-white text-[#2D4A6B]'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        Photo {idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Caption area inside Polaroid */}
              <div className="pt-3.5 px-1 text-center text-white">
                <h3 className="font-[var(--font-display)] font-extrabold text-[15px] leading-snug tracking-tight">
                  {current.title}
                </h3>

                {/* Date & optional location tag */}
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-1.5 text-[#FCEBF1]/90">
                  <span className="inline-flex items-center gap-1 font-[var(--font-typewriter)] text-[10px]">
                    <CalendarDays className="w-3 h-3 text-[#F7D4E0]" />
                    {current.date}
                  </span>
                  {current.location && (
                    <span className="inline-flex items-center gap-1 font-[var(--font-typewriter)] text-[10px]">
                      <MapPin className="w-3 h-3 text-[#F7D4E0]" />
                      {current.location}
                    </span>
                  )}
                </div>

                {/* Sweet monospace caption */}
                <p className="font-[var(--font-typewriter)] text-[11.5px] leading-[1.6] text-white/95 mt-2.5 min-h-[3.4rem]">
                  {current.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Left / Right circular arrows + Pagination dots */}
        <div className="flex items-center justify-between gap-2 mt-4 px-1">
          <motion.button
            type="button"
            onClick={() => paginate(-1)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Previous milestone"
            className="w-9 h-9 rounded-full bg-[#4B76A2] text-white flex items-center justify-center shadow-sm cursor-pointer focus:outline-none hover:bg-[#3C618A]"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {milestones.map((item, i) => {
              const active = i === index;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to ${item.title}`}
                  className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus:outline-none ${
                    active ? 'w-5 bg-[#D98DA8]' : 'w-2 bg-[#7FB1DC]/60 hover:bg-[#4B76A2]'
                  }`}
                />
              );
            })}
          </div>

          <motion.button
            type="button"
            onClick={() => paginate(1)}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Next milestone"
            className="w-9 h-9 rounded-full bg-[#D98DA8] text-white flex items-center justify-center shadow-sm cursor-pointer focus:outline-none hover:bg-[#C77492]"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>

        <p className="text-center font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.16em] text-[#2D4A6B]/55 mt-2">
          Tap photo for full view • {index + 1} / {milestones.length}
        </p>
      </div>

      {/* Full-size uncropped lightbox modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A2B3D]/85 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.alt}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-[92vw] max-h-[88dvh] flex flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close full photo"
                className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-[#2D4A6B] flex items-center justify-center shadow-lg cursor-pointer hover:bg-[#FCEBF1]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="max-w-full max-h-[82dvh] rounded-2xl object-contain border-4 border-white shadow-2xl bg-white"
              />
              <span className="mt-2.5 px-3 py-1 rounded-full bg-white/90 text-[#2D4A6B] font-[var(--font-typewriter)] text-[11px] font-bold">
                {lightbox.alt}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
