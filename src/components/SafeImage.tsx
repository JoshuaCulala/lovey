import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  style?: React.CSSProperties;
}

export function SafeImage({ src, alt, className = '', fallbackLabel, style }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DCECFB] to-[#FADCE6] text-[#2D4A6B] p-3 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
        style={style}
      >
        <div className="w-10 h-10 rounded-full bg-white/70 flex items-center justify-center mb-2">
          <Sparkles className="w-5 h-5 text-[#C77492]" />
        </div>
        <span className="font-[var(--font-script)] text-sm leading-tight">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
