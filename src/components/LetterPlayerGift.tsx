import { giftData } from '../data/giftData';
import { BotanicalDivider } from './SparkleMark';

export function LetterPlayerGift() {
  const { heading, paragraphs, signOff, senderName } = giftData.letter;

  return (
    <div className="flex-1 flex flex-col gap-4 py-1">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-[var(--font-script)] text-[1.75rem] sm:text-[2rem] leading-[1.08] text-[#2D4A6B]">
          {heading}
        </h2>
      </div>

      {/* Multi-paragraph monospace love letter */}
      <div className="custom-scroll flex-1 overflow-y-auto max-h-[58dvh] rounded-xl bg-gradient-to-br from-[#F2F8FE] to-[#FDF1F6] border border-[#7FB1DC]/35 p-4 shadow-inner">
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
