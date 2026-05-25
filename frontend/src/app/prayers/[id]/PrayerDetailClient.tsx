"use client";

// import { useEffect } from "react";
import { useAudioStore } from "@/store/audioStore";
import VerseItem from "@/components/VerseItem";
import { Prayer } from "@/services/api";

export default function PrayerDetailClient({ prayer }: { prayer: Prayer }) {
  const { setCurrentAudioUrl, setIsPlaying } = useAudioStore();

  // useEffect(() => {
  //   if (prayer?.audioUrl) {
  //     setCurrentAudioUrl(prayer.audioUrl);
  //     setIsPlaying(false);
  //   }
  // }, [prayer, setCurrentAudioUrl, setIsPlaying]);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">
      <header className="text-center mb-12">
        <h4 className="font-nastaliq text-3xl text-primary mb-2">
          {prayer.title}
        </h4>
        <div className="flex flex-col  mx-auto justify-center w-full">
          <div className="grid grid-cols-2 mt-5 mb-4">
            <span className="grid-col-1 text-center text-2xl text-on-surface-variant item-center mt-2">
              دعای {prayer.id}
            </span>
            <span className="grid-col-1 font-arabic text-center text-2xl text-secondary">
              {prayer.titleArabic}
            </span>
          </div>
          <div className="flex flex-row ga-4 justify-center w-full opacity-60">
            <div className="h-px w-full bg-linear-to-r from-transparent to-secondary"></div>
            <div className="w-4 h-2 rotate-45 bg-secondary"></div>
            <div className="h-px w-full bg-linear-to-l from-transparent to-secondary "></div>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-8">
        {prayer.verses.map((verse, idx) => (
          <VerseItem
            key={verse.verseNumber}
            verseNumber={verse.verseNumber}
            arabic={verse.arabic}
            translation={verse.translation}
            audioUrl={`/audio/verses/${prayer.id}/${verse.verseNumber}.mp3`} // مسیر فایل صوتی آیه
          />
        ))}
      </div>
    </div>
  );
}
