import type { Metadata } from "next";
import { ReactNode } from "react";
import "./globals.css";
import { arad, amiri, nastaliq } from "./fonts";
import Header from "@/components/ui/Header";
import AudioPlayerWrapper from "@/components/AudioPlayerWrapper";

export const metadata: Metadata = {
  title: "صحیفه سجّادیّه | زبور آل محمد",
  description: "مناجات‌های امام سجّاد (ع) با ترجمه فارسی و تلاوت صوتی",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${arad.variable} ${amiri.variable} ${nastaliq.variable}`}
    >
      <body className="bg-cream text-text-mid">
        <Header />
        <main>{children}</main>
        <AudioPlayerWrapper />
      </body>
    </html>
  );
}
