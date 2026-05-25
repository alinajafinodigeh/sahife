// src/components/AudioPlayerWrapper.tsx
"use client";

import dynamic from "next/dynamic";
import { useAudioStore } from "@/store/audioStore";
import { usePathname } from "next/navigation";

const AudioPlayer = dynamic(() => import("./AudioPlayer"), {
  ssr: false,
  loading: () => <div className="h-20" />,
});

export default function AudioPlayerWrapper() {
  const currentAudioUrl = useAudioStore((state) => state.currentAudioUrl);
  const pathname = usePathname();

  if (pathname === "/" || !currentAudioUrl) return null;

  return <AudioPlayer />;
}
