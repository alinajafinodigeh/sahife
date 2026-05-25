"use client";

import { useEffect, useState, useRef } from "react";
import { useAudioStore } from "@/store/audioStore";
import { prayers } from "@/data/mockData";
import { useRouter } from "next/navigation";

const PlayingWave = () => {
  return (
    <div className="flex items-center gap-0.5 ml-1">
      <div
        className="w-0.5 h-2 bg-gold rounded-full animate-wave"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="w-0.5 h-3 bg-gold rounded-full animate-wave"
        style={{ animationDelay: "0.15s" }}
      />
      <div
        className="w-0.5 h-2 bg-gold rounded-full animate-wave"
        style={{ animationDelay: "0.3s" }}
      />
    </div>
  );
};

const AudioPlayer = () => {
  const router = useRouter();
  const {
    currentAudioUrl,
    isPlaying,
    setIsPlaying,
    setCurrentAudioUrl,
    pause,
  } = useAudioStore();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  // Sync audio element with store
  useEffect(() => {
    if (!currentAudioUrl) return;
    if (!audioRef.current) {
      audioRef.current = new Audio();
      const audio = audioRef.current;
      audio.addEventListener("timeupdate", () => {
        if (audio.duration)
          setProgress((audio.currentTime / audio.duration) * 100);
      });
      audio.addEventListener("loadedmetadata", () =>
        setDuration(audio.duration),
      );
      audio.addEventListener("ended", () => setIsPlaying(false));
    }
    const audio = audioRef.current;
    audio.src = currentAudioUrl;
    if (isPlaying) audio.play().catch(console.error);
    else audio.pause();

    return () => {};
  }, [currentAudioUrl, isPlaying, setIsPlaying]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime =
      (parseFloat(e.target.value) / 100) * audioRef.current!.duration;
    audioRef.current!.currentTime = newTime;
    setProgress(parseFloat(e.target.value));
  };

  const formatTime = (sec: number) => {
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const currentPrayer = prayers.find((p) => p.audioUrl === currentAudioUrl);
  const currentIndex = prayers.findIndex((p) => p.audioUrl === currentAudioUrl);
  const nextPrayer =
    currentIndex !== -1 && currentIndex + 1 < prayers.length
      ? prayers[currentIndex + 1]
      : null;
  const prevPrayer =
    currentIndex !== -1 && currentIndex - 1 >= 0
      ? prayers[currentIndex - 1]
      : null;

  const handleNext = () => {
    if (nextPrayer) {
      setCurrentAudioUrl(nextPrayer.audioUrl);
      setIsPlaying(true);
      router.push(`/prayers/${nextPrayer.id}`);
    }
  };
  const handlePrev = () => {
    if (prevPrayer) {
      setCurrentAudioUrl(prevPrayer.audioUrl);
      setIsPlaying(true);
      router.push(`/prayers/${prevPrayer.id}`);
    }
  };
  const handleClose = () => {
    pause();
    setCurrentAudioUrl(null);
  };

  // Helper to get readable filename from URL
  const getAudioFileName = () => {
    if (!currentAudioUrl) return "در حال پخش";
    let filename = currentAudioUrl.split("/").pop() || "";
    filename = filename.replace(/\.(mp3|wav|ogg|m4a)$/i, "");
    filename = filename.replace(/[-_]/g, " ");
    return filename;
  };

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-cream/95 backdrop-blur-sm border-t border-gold/40 z-50 shadow-lg">
      {/* Progress bar at top */}
      <div className="h-0.5 bg-gold/20">
        <div
          className="h-full bg-gold transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="px-3 py-2 md:px-4 md:py-3">
        {/* Mobile layout - horizontal compact */}
        <div className="flex items-center justify-between gap-2 md:hidden">
          {/* Left: Track info + wave */}
          <div className="flex items-center gap-1">
            <div className="flex-col">
              <div className="font-farsi text-green-deep text-xs font-medium truncate">
                {getAudioFileName()}
              </div>
              <div className="text-text-light text-[9px]">صحیفه سجّادیّه</div>
            </div>
            {isPlaying && <PlayingWave />}
          </div>

          {/* Center: Playback controls */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="قبلی"
              className="text-text-mid hover:text-green-deep"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
              </svg>
            </button>
            <button
              onClick={handlePlayPause}
              aria-label={isPlaying ? "مکث" : "پخش"}
              className="w-8 h-8 bg-green-deep text-gold rounded-full flex items-center justify-center hover:bg-green-mid transition shadow-md"
            >
              {isPlaying ? (
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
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
            <button
              onClick={handleNext}
              aria-label="بعدی"
              className="text-text-mid hover:text-green-deep"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
              </svg>
            </button>
          </div>

          {/* Right: Current time + Close button */}
          <div className="flex items-center gap-2">
            <span className="text-text-light text-[9px]">
              {formatTime((progress / 100) * duration)}
            </span>
            <button
              onClick={handleClose}
              className="text-gold hover:text-red-600 flex-shrink-0"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Desktop layout - full featured */}
        <div className="hidden md:flex items-center justify-between gap-4">
          {/* Left: info – shows filename (same logic as mobile) */}
          <div className="flex items-center gap-3 min-w-[200px]">
            <div className="w-10 h-10 bg-green-pale rounded-full flex items-center justify-center text-gold flex-shrink-0">
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <div className="font-farsi text-green-deep text-sm font-medium line-clamp-1">
                  {getAudioFileName()}
                </div>
                {isPlaying && <PlayingWave />}
              </div>
              <div className="text-text-light text-[10px]">صحیفه سجّادیّه</div>
            </div>
          </div>

          {/* Center: controls + seek */}
          <div className="flex flex-col items-center gap-1 flex-1 max-w-md">
            <div className="flex gap-5 items-center">
              <button
                onClick={handlePrev}
                className="text-text-mid hover:text-green-deep transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                </svg>
              </button>
              <button
                onClick={handlePlayPause}
                className="w-10 h-10 bg-green-deep text-gold rounded-full flex items-center justify-center hover:bg-green-mid transition shadow-md"
              >
                {isPlaying ? (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 4h4v16H6zm8 0h4v16h-4z" />
                  </svg>
                ) : (
                  <svg
                    className="w-5 h-5 ml-0.5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <button
                onClick={handleNext}
                className="text-text-mid hover:text-green-deep transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-3 w-full">
              <span className="text-text-light text-[10px]">
                {formatTime((progress / 100) * duration)}
              </span>
              <input
                type="range"
                dir="ltr"
                aria-label="نوار پیشرفت"
                value={progress}
                onChange={handleSeek}
                className="flex-1 h-1.5 bg-gold/20 rounded-full appearance-none cursor-pointer
                  [&::-webkit-slider-thumb]:appearance-none 
                  [&::-webkit-slider-thumb]:w-3 
                  [&::-webkit-slider-thumb]:h-3 
                  [&::-webkit-slider-thumb]:rounded-full 
                  [&::-webkit-slider-thumb]:bg-gold
                  [&::-webkit-slider-thumb]:shadow-md
                  [&::-webkit-slider-thumb]:cursor-pointer"
              />
              <span className="text-text-light text-[10px]">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Right: close button */}
          <div className="flex items-center gap-3 min-w-[100px] justify-end">
            <button
              onClick={handleClose}
              aria-label="بستن پلیر"
              className="text-gold hover:text-red-600 transition"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AudioPlayer;
