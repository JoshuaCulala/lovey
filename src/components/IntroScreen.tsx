import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { giftData } from '../data/giftData';
import { StarButton } from './StarButton';
import { BotanicalDivider } from './SparkleMark';

interface IntroScreenProps {
  onNext: () => void;
}

export function IntroScreen({ onNext }: IntroScreenProps) {
  const fullText = giftData.intro.message;
  const [displayedCount, setDisplayedCount] = useState(0);
  const isDone = displayedCount >= fullText.length;

  useEffect(() => {
    if (isDone) return;
    const timer = window.setTimeout(() => {
      setDisplayedCount((prev) => Math.min(prev + 1, fullText.length));
    }, 28);
    return () => window.clearTimeout(timer);
  }, [displayedCount, fullText.length, isDone]);

  const handleSkip = () => {
    if (!isDone) {
      setDisplayedCount(fullText.length);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between py-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-4"
      >
        <span className="inline-block font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.26em] text-[#C77492] font-bold mb-1">
          A Note For You
        </span>
        <h2 className="font-[var(--font-script)] text-[2.15rem] leading-[1.08] text-[#2D4A6B]">
          {giftData.intro.heading}
        </h2>
        <div className="flex justify-center mt-2">
          <BotanicalDivider className="w-40 h-6" />
        </div>
      </motion.div>

      {/* Typewriter message box — tap anywhere to finish typing */}
      <motion.button
        type="button"
        onClick={handleSkip}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="relative flex-1 flex flex-col justify-center text-left w-full rounded-xl bg-gradient-to-br from-[#F0F7FE] to-[#FDF1F6] border border-[#7FB1DC]/35 p-5 my-2 shadow-inner cursor-pointer focus:outline-none"
        aria-label={isDone ? 'Intro message' : 'Tap to skip typewriter animation'}
      >
        <p className="font-[var(--font-typewriter)] text-[13.5px] leading-[1.78] text-[#2D4A6B] whitespace-pre-wrap">
          {fullText.slice(0, displayedCount)}
          {!isDone && <span className="typewriter-cursor" aria-hidden="true" />}
        </p>

        {!isDone && (
          <span className="mt-4 text-right font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.18em] text-[#C77492] italic">
            tap to skip typing...
          </span>
        )}
      </motion.button>

      {/* Bottom star CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.2 }}
        className="flex flex-col items-center gap-2.5 pt-5"
      >
        <StarButton onClick={onNext} ariaLabel="Continue to Memories 2027" size="md" />
        <span className="font-[var(--font-typewriter)] text-[10px] uppercase tracking-[0.2em] text-[#2D4A6B]/65">
          {isDone ? 'Open our memories' : 'Skip or continue'}
        </span>
      </motion.div>
    </div>
  );
}
