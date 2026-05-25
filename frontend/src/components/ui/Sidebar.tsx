"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { fetchSupplications, Prayer } from "@/services/api";
import { useAudioStore } from "@/store/audioStore";
export default function Sidebar() {
  const params = useParams();
  const activeId = parseInt(params?.id as string);
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const currentAudioUrl = useAudioStore((state) => state.currentAudioUrl);
  const isPlayerVisible = !!currentAudioUrl;

  useEffect(() => {
    fetchSupplications()
      .then((data) => {
        setPrayers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load prayers", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <aside className="hidden md:flex flex-col w-72 bg-cream border-r border-gold/30 h-full fixed right-0 top-0 bottom-0 z-40 pt-20 pb-6 overflow-y-auto">
        <div className="text-center py-10">در حال بارگذاری...</div>
      </aside>
    );
  }

  const filteredPrayers = prayers.filter(
    (p) => p.title.includes(searchTerm) || p.titleArabic.includes(searchTerm),
  );

  return (
    <aside className="hidden md:flex flex-col  w-66 bg-cream border-r border-gold/30 h-full fixed right-0 top-0 bottom-0 z-40 pt-20 pb-6 overflow-y-auto">
      {/* <div className="px-5 mb-6 text-center">
        <h2 className="font-nastaliq text-green-deep text-xl">
          صحیفه سجّادیّه
        </h2>
        <p className="font-farsi text-text-light text-xs mt-1">زبور آل محمد</p>
      </div> */}

      <div className="px-4 mb-2 relative">
        <input
          type="text"
          aria-label="جستجو در دعاها"
          placeholder="جستجوی دعا..."
          className="relative w-full py-2 pr-2 pl-4 border border-gold/40 rounded bg-white text-sm focus:outline-none focus:border-gold"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <svg
          className="absolute left-3 ml-3 top-0 mt-2 w-5 h-5 text-gold"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>

      <nav className={`flex-1 px-2 ${isPlayerVisible ? "pb-20" : ""}`}>
        {filteredPrayers.map((prayer) => (
          <Link
            key={prayer.id}
            href={`/prayers/${prayer.id}`}
            aria-current={activeId === prayer.id ? "location" : undefined}
            className={`flex items-center  gap-0 px-3 py-1 rounded text-sm transition-all  duration-150 ${
              activeId === prayer.id
                ? "bg-gold/10 text-green-deep border-r-4 border-gold"
                : "text-text-mid hover:bg-green-pale/40"
            }`}
          >
            <span className="font-farsi persian-numbers text-xs  w-6">
              {prayer.id}.
            </span>
            <div className="flex-1 overflow-hidden">
              <div className="font-arabic text-right text-green-deep mb-2 text-base leading-tight">
                {prayer.titleArabic}
              </div>
              <div className="font-farsi  text-text-light text-[11px] truncate">
                {prayer.title}
              </div>
            </div>
          </Link>
        ))}
        {filteredPrayers.length === 0 && (
          <div className="text-center text-text-light text-sm py-6">
            دعایی یافت نشد
          </div>
        )}
      </nav>
    </aside>
  );
}
