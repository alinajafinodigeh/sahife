import axios from "axios";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

// Import mock data as fallback
import { prayers as mockPrayers } from "@/data/mockData";

interface BackendDua {
  id: number;
  number: number;
  title: string;
  description: string;
  translated_description: string;
  verses: BackendVerse[];
}

interface BackendVerse {
  order: number;
  text: string;
  translation: string;
}

export interface Prayer {
  id: number;
  title: string;
  titleArabic: string;
  description: string;
  audioUrl: string;
  verses: Verse[];
}

export interface Verse {
  verseNumber: number;
  arabic: string;
  translation: string;
}

// Helper to transform backend data to frontend format
function transformPrayer(backend: BackendDua): Prayer {
  const persianTitle =
    backend.translated_description || `دعای ${backend.number}`;

  return {
    id: backend.id,
    title: persianTitle,
    titleArabic: backend.title,
    description: backend.translated_description || "",
    audioUrl: `/audio/dua-${backend.number}.mp3`,
    verses: backend.verses.map((v) => ({
      verseNumber: v.order,
      arabic: v.text,
      translation: v.translation,
    })),
  };
}

export async function fetchSupplications(): Promise<Prayer[]> {
  if (USE_MOCK) {
    return mockPrayers;
  }
  const response = await axios.get(`${BASE_URL}/duas`);
  // Assuming response.data is an array of duas with their verses (maybe nested)
  const duas = response.data.data || response.data; // adjust based on your API wrapper
  return duas.map(transformPrayer);
}

// export async function fetchSupplicationById(id: number): Promise<Prayer> {
//   if (USE_MOCK) {
//     const prayer = mockPrayers.find((p) => p.id === id);
//     if (!prayer) throw new Error("Prayer not found");
//     return prayer;
//   }
//   const response = await axios.get(`${BASE_URL}/duas/${id}`);
//   const dua = response.data.data || response.data;
//   return transformPrayer(dua);
// }
export async function fetchSupplicationById(id: number): Promise<Prayer> {
  if (USE_MOCK) {
    const prayer = mockPrayers.find((p) => p.id === id);
    if (!prayer) throw new Error(`Prayer ${id} not found in mock`);
    return prayer;
  }

  try {
    // 1. Fetch the dua
    const response = await axios.get(`${BASE_URL}/duas/${id}`);
    let dua = response.data.data || response.data;

    // 2. If verses are missing, fetch them separately
    if (!dua.verses || dua.verses.length === 0) {
      try {
        const versesRes = await axios.get(`${BASE_URL}/duas/${id}/verses`);
        let verses = versesRes.data.data || versesRes.data;
        dua.verses = verses;
      } catch (verseErr) {
        console.warn(
          `No verses endpoint or failed: /duas/${id}/verses`,
          verseErr,
        );
        dua.verses = [];
      }
    }

    return transformPrayer(dua);
  } catch (error) {
    console.error(`Error fetching dua ${id}:`, error);
    // fallback to mock
    const fallback = mockPrayers.find((p) => p.id === id);
    if (fallback) return fallback;
    throw new Error(`Failed to load dua ${id}`);
  }
}
