import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { KeepsakeCard } from './components/KeepsakeCard';
import { SplashScreen } from './components/SplashScreen';
import { IntroScreen } from './components/IntroScreen';
import { GiftsHubScreen, type GiftId } from './components/GiftsHubScreen';
import { WrappedGift } from './components/WrappedGift';
import { OurFirstsGift } from './components/OurFirstsGift';
import { BucketListGift } from './components/BucketListGift';
import { LetterPlayerGift } from './components/LetterPlayerGift';
import { giftData } from './data/giftData';

type Screen = 'splash' | 'intro' | 'hub' | GiftId;

const OPENED_KEY = 'our-firsts-2027-opened-gifts';

const BOKEH_DOTS = [
  { top: '8%', left: '10%', size: 90, delay: '0s', duration: '8s' },
  { top: '18%', left: '78%', size: 120, delay: '1.2s', duration: '9.5s' },
  { top: '55%', left: '6%', size: 110, delay: '2.1s', duration: '7.5s' },
  { top: '76%', left: '84%', size: 100, delay: '0.7s', duration: '8.8s' },
  { top: '38%', left: '88%', size: 42, delay: '1.8s', duration: '6.5s' },
  { top: '86%', left: '22%', size: 58, delay: '2.6s', duration: '7.2s' },
  { top: '12%', left: '46%', size: 32, delay: '0.4s', duration: '6.2s' },
];

function loadOpenedGifts(): GiftId[] {
  try {
    const raw = window.localStorage.getItem(OPENED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as GiftId[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [openedGifts, setOpenedGifts] = useState<GiftId[]>(loadOpenedGifts);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [hasStartedAudio, setHasStartedAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(OPENED_KEY, JSON.stringify(openedGifts));
    } catch {
      // Ignore storage errors
    }
  }, [openedGifts]);

  const handleStartFromSplash = () => {
    const el = audioRef.current;
    if (el && giftData.letter.audioUrl) {
      el.muted = false;
      setIsMuted(false);
      el.play()
        .then(() => setHasStartedAudio(true))
        .catch(() => setHasStartedAudio(true));
    }
    setScreen('intro');
  };

  const handleToggleMute = () => {
    const el = audioRef.current;
    if (!el || !giftData.letter.audioUrl) return;

    if (isMuted || el.paused) {
      el.muted = false;
      setIsMuted(false);
      el.play().catch(() => {});
    } else {
      el.muted = true;
      setIsMuted(true);
    }
  };

  const handleOpenGift = (id: GiftId) => {
    setOpenedGifts((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setScreen(id);
  };

  const isSubGift =
    screen === 'wrapped' ||
    screen === 'firsts' ||
    screen === 'bucket' ||
    screen === 'letter';

  return (
    <div className="pastel-canvas safe-viewport min-h-[100dvh] w-full overflow-x-hidden flex items-center justify-center">
      {/* Global background music — loops seamlessly across all screens */}
      {giftData.letter.audioUrl && (
        <audio
          ref={audioRef}
          src={giftData.letter.audioUrl}
          preload="auto"
          loop
        />
      )}

      {/* Subtle floating mute/unmute toggle once music starts */}
      <AnimatePresence>
        {hasStartedAudio && giftData.letter.audioUrl && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            style={{
              top: 'max(0.85rem, env(safe-area-inset-top))',
              right: 'max(0.85rem, env(safe-area-inset-right))',
            }}
            className="fixed z-40 min-w-[40px] min-h-[40px] w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-[#7FB1DC]/45 text-[#2D4A6B] flex items-center justify-center shadow-[0_6px_16px_rgba(45,74,107,0.14)] cursor-pointer focus:outline-none hover:bg-[#FCEBF1]"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#C77492]" strokeWidth={2.3} />
            ) : (
              <Volume2 className="w-4 h-4 text-[#2D4A6B]" strokeWidth={2.3} />
            )}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Low-opacity noise texture overlay */}
      <div className="noise-overlay pointer-events-none fixed inset-0 opacity-[0.1]" />

      {/* Soft sparkle bokeh particles */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {BOKEH_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className="bokeh-dot"
            style={{
              top: dot.top,
              left: dot.left,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              animationDelay: dot.delay,
              animationDuration: dot.duration,
            }}
          />
        ))}
      </div>

      {/* Main centered keepsake card with smooth screen transitions */}
      <main className="relative z-10 w-full flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.97 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <KeepsakeCard
              showBack={isSubGift}
              onBack={() => setScreen('hub')}
            >
              {screen === 'splash' && (
                <SplashScreen onNext={handleStartFromSplash} />
              )}
              {screen === 'intro' && (
                <IntroScreen onNext={() => setScreen('hub')} />
              )}
              {screen === 'hub' && (
                <GiftsHubScreen
                  openedGifts={openedGifts}
                  onOpenGift={handleOpenGift}
                />
              )}
              {screen === 'wrapped' && <WrappedGift />}
              {screen === 'firsts' && <OurFirstsGift />}
              {screen === 'bucket' && <BucketListGift />}
              {screen === 'letter' && <LetterPlayerGift />}
            </KeepsakeCard>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
