import { create } from "zustand";

interface AudioStore {
  currentAudioUrl: string | null;
  currentVerseId: number | null;
  isPlaying: boolean;
  setCurrentAudioUrl: (url: string | null, verseId?: number | null) => void;
  setCurrentVerseId: (verseId: number | null) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  play: () => void;
  pause: () => void;
}

export const useAudioStore = create<AudioStore>((set, get) => ({
  currentAudioUrl: null,
  currentVerseId: null,
  isPlaying: false,

  setCurrentAudioUrl: (url, verseId = null) => {
    set({
      currentAudioUrl: url,
      currentVerseId: verseId !== undefined ? verseId : get().currentVerseId,
      isPlaying: !!url,
    });
  },

  setCurrentVerseId: (verseId) => set({ currentVerseId: verseId }),

  setIsPlaying: (isPlaying) => set({ isPlaying }),

  play: () => set({ isPlaying: true }),

  pause: () => set({ isPlaying: false }),
}));
