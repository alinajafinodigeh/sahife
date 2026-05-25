"use client";

import { useAudioStore } from "@/store/audioStore";

interface VerseItemProps {
  verseNumber: number;
  arabic: string;
  translation: string;
  audioUrl?: string;
}

export default function VerseItem({
  verseNumber,
  arabic,
  translation,
  audioUrl,
}: VerseItemProps) {
  const { currentVerseId, isPlaying, setCurrentAudioUrl, setIsPlaying, pause } =
    useAudioStore();

  const isCurrentVersePlaying = currentVerseId === verseNumber && isPlaying;

  const handlePlayVerse = () => {
    if (!audioUrl) return;
    if (isCurrentVersePlaying) {
      pause();
    } else {
      setCurrentAudioUrl(audioUrl, verseNumber);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 lg:gap-5 pb-12 border-b border-outline-variant/30 group w-full overflow-hidden">
      {/* Verse number + audio button */}
      <div className="flex pr-4 flex-row lg:flex-col justify-center items-center gap-2 place-self-center">
        <span className="font-farsi persian-numbers inline-flex items-center justify-center w-8 h-8 rounded-full border border-outline-variant text-[10px] text-on-surface-variant">
          {verseNumber}
        </span>
        <button
          onClick={handlePlayVerse}
          disabled={!audioUrl}
          aria-label={
            isCurrentVersePlaying ? "توقف آیه" : `پخش آیه ${verseNumber}`
          }
          aria-pressed={isCurrentVersePlaying}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200
            ${
              isCurrentVersePlaying
                ? "bg-green-deep text-gold ring-2 ring-gold/50"
                : audioUrl
                  ? "bg-gold/10 text-gold hover:bg-gold/20 cursor-pointer"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          title={audioUrl ? "پخش آیه" : "فایل صوتی موجود نیست"}
        >
          {isCurrentVersePlaying ? (
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
            </svg>
          ) : (
            <svg
              className="w-4 h-4 mr-0.5"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>

      <div className="w-full lg:w-1/2">
        <p
          className="font-arabic p-2 text-3xl md:text-3xl leading-loose md:leading-[2.5] text-primary text-right break-words"
          dir="rtl"
        >
          {arabic}
        </p>
      </div>

      <div className="w-full lg:w-1/2">
        <p className="font-farsi text-xl pt-8 text-on-surface leading-relaxed text-right lg:text-start group-hover:text-primary transition-colors p-2 break-words">
          {translation}
        </p>
      </div>
    </div>
  );
}
