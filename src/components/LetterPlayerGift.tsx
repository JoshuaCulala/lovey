import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Music2, Pause, Play } from 'lucide-react';
import { giftData } from '../data/giftData';
import { SafeImage } from './SafeImage';
import { BotanicalDivider } from './SparkleMark';

export function LetterPlayerGift() {
  const {
    heading,
    subtitle,
    songTitle,
    artist,
    albumArtUrl,
    audioUrl,
    paragraphs,
    signOff,
    senderName,
  } = giftData.letter;

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const togglePlay = async () => {
    const el = audioRef.current;

    if (!audioUrl) {
      setIsPlaying((prev) => !prev);
      setAudioNotice('Add your MP3 path in src/data/giftData.ts to hear audio.');
      return;
    }

    if (!el) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      setAudioNotice(null);
    } else {
      try {
        await el.play();
        setIsPlaying(true);
        setAudioNotice(null);
      } catch {
        setIsPlaying(false);
        setAudioNotice('Could not play audio. Check the audioUrl in giftData.ts.');
      }
    }
  };

  return (
    <div className="flex-1 flex flex-col gap-4 py-1">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-[var(--font-script)] text-[1.7rem] sm:text-[1.95rem] leading-[1.08] text-[#2D4A6B]">
          {heading}
        </h2>
        <p className="font-[var(--font-typewriter)] text-[11.5px] text-[#C77492] mt-1">
          {subtitle}
        </p>
      </div>

      {/* Hidden HTML5 Audio element */}
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          preload="metadata"
          loop
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* Interactive Vinyl Music Player Card */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-[#4B76A2] bg-[#3C618A] p-3.5 shadow-[0_10px_22px_rgba(45,74,107,0.2)] min-h-[112px] flex items-center">
        {/* Blurred album art background */}
        <div
          aria-hidden="true"
          className="absolute inset-0 scale-125 bg-cover bg-center blur-md opacity-45"
          style={{ backgroundImage: `url("${albumArtUrl}")` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2D4A6B]/85 via-[#4B76A2]/72 to-[#D98DA8]/65"
        />

        {/* Peeking spinning vinyl record on the right */}
        <div
          aria-hidden="true"
          className={`absolute -right-10 top-1/2 -translate-y-1/2 w-[118px] h-[118px] rounded-full shadow-[0_4px_16px_rgba(29,41,57,0.4)] flex items-center justify-center vinyl-disc ${
            isPlaying ? 'vinyl-spin' : 'vinyl-spin-paused'
          }`}
        >
          {/* Center vinyl label */}
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-[#FADCE6]/90 relative flex items-center justify-center bg-[#DCECFB]">
            <SafeImage
              src={albumArtUrl}
              alt=""
              className="w-full h-full object-cover"
            />
            <span className="absolute w-2.5 h-2.5 rounded-full bg-[#2D4A6B] ring-1 ring-white/75" />
          </div>
        </div>

        {/* Left controls & track info */}
        <div className="relative z-10 flex items-center gap-3 pr-16 w-full">
          <motion.button
            type="button"
            onClick={togglePlay}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.92 }}
            aria-label={isPlaying ? 'Pause song' : 'Play song'}
            className="min-w-[44px] min-h-[44px] w-11 h-11 shrink-0 rounded-full bg-white text-[#2D4A6B] flex items-center justify-center shadow-md cursor-pointer focus:outline-none hover:bg-[#FCEBF1]"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </motion.button>

          <div className="min-w-0">
            <div className="inline-flex items-center gap-1 text-[#FCEBF1] font-[var(--font-typewriter)] text-[9.5px] uppercase tracking-[0.16em]">
              <Music2 className="w-3 h-3" />
              <span>{isPlaying ? 'Now Playing' : 'Tap to Play'}</span>
            </div>
            <p className="font-[var(--font-display)] font-extrabold text-[13px] text-white truncate mt-0.5">
              {songTitle}
            </p>
            <p className="font-[var(--font-typewriter)] text-[10.5px] text-white/85 truncate">
              {artist}
            </p>
          </div>
        </div>
      </div>

      {audioNotice && (
        <p className="text-center font-[var(--font-typewriter)] text-[10px] text-[#C77492] -mt-2">
          {audioNotice}
        </p>
      )}

      {/* Multi-paragraph monospace love letter */}
      <div className="custom-scroll flex-1 overflow-y-auto max-h-[42dvh] rounded-xl bg-gradient-to-br from-[#F2F8FE] to-[#FDF1F6] border border-[#7FB1DC]/35 p-4 shadow-inner">
        <div className="space-y-3 font-[var(--font-typewriter)] text-[12px] leading-[1.72] text-[#2D4A6B]">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'font-bold text-[13px]' : ''}>
              {paragraph}
            </p>
          ))}

          <div className="pt-3 text-right">
            <p className="italic text-[#C77492]">{signOff}</p>
            <p className="font-[var(--font-script)] text-[1.45rem] text-[#2D4A6B] mt-0.5">
              {senderName}
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-3">
          <BotanicalDivider className="w-36 h-6 opacity-85" />
        </div>
      </div>
    </div>
  );
}
