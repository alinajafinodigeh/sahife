import localFont from "next/font/local";
import { Noto_Nastaliq_Urdu } from "next/font/google";

// Arad – local font (path: public/fonts/)
export const arad = localFont({
  src: [
    { path: "../../public/fonts/Arad-Light.ttf", weight: "300" },
    { path: "../../public/fonts/Arad-Regular.ttf", weight: "400" },
    { path: "../../public/fonts/Arad-Medium.ttf", weight: "500" },
    { path: "../../public/fonts/Arad-Bold.ttf", weight: "700" },
  ],
  variable: "--font-arad",
  display: "optional",
  fallback: ["system-ui", "sans-serif"],
});

// Amiri – local font
export const amiri = localFont({
  src: "../../public/fonts/Amiri.ttf",
  variable: "--font-amiri",
  display: "optional",
  fallback: ["serif"],
});

// Nastaliq – Google Font
export const nastaliq = localFont({
  src: "../../public/fonts/NotoNastaliqUrdu-Regular.ttf",
  // subsets: ["arabic"],
  variable: "--font-nastaliq",
  display: "swap",
  fallback: ["serif"],
});
