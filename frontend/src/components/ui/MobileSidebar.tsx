"use client";

import { useState, useEffect } from "react";
import { prayers } from "@/data/mockData"; // fallback – replace later
import { fetchSupplications, Prayer } from "@/services/api";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useAudioStore } from "@/store/audioStore"; // import audio store

export default function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const params = useParams();
  const pathname = usePathname();
  const activeId = parseInt(params?.id as string);
  const currentAudioUrl = useAudioStore((state) => state.currentAudioUrl);

  useEffect(() => {
    fetchSupplications()
      .then((data) => {
        setPrayers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Only show on prayer detail pages
  if (!pathname.startsWith("/prayers/")) return null;

  const filteredPrayers = prayers.filter(
    (p) => p.title.includes(searchTerm) || p.titleArabic.includes(searchTerm),
  );

  const isPlayerVisible = !!currentAudioUrl;
  const buttonBottomClass = isPlayerVisible ? "bottom-14" : "bottom-4";

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed cursor-pointer z-40 right-4 z-40 md:hidden bg-green-deep text-gold p-3 rounded-full shadow-lg ${buttonBottomClass}`}
        aria-label="باز کردن فهرست مناجات"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 md:hidden ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsOpen(false)}
      />

      <div
        className={`fixed top-0 left-auto right-0 h-screen w-72 bg-cream shadow-xl z-50 transition-transform duration-300 transform md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } flex flex-col`}
      >
        <div className="p-4 border-b border-gold/30 flex justify-between items-center">
          <h2 className="font-serif text-green-deep text-lg">
            فهرست مناجات‌ها
          </h2>
          <button onClick={() => setIsOpen(false)} className="text-text-mid">
            <svg
              className="w-5 cursor-pointer h-5"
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

        <div className="px-4 py-3 relative border-b border-gold/20">
          <input
            type="text"
            placeholder="جستجوی دعا..."
            className="w-full py-2 pr-8 pl-3 border border-gold/40 rounded bg-white text-sm focus:outline-none focus:border-gold"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg
            className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-gold"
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
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className="absolute left-6 top-1/2 -translate-y-1/2 text-text-light hover:text-red-500"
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
          )}
        </div>

        <div
          className={`flex-1 overflow-y-auto p-2 ${isPlayerVisible ? "pb-20" : ""}`}
        >
          {loading ? (
            <div className="text-center text-text-light py-6">
              در حال بارگذاری...
            </div>
          ) : filteredPrayers.length === 0 ? (
            <div className="text-center text-text-light text-sm py-6">
              دعایی یافت نشد
            </div>
          ) : (
            filteredPrayers.map((prayer) => (
              <Link
                key={prayer.id}
                href={`/prayers/${prayer.id}`}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded text-sm transition-all duration-150 ${
                  activeId === prayer.id
                    ? "bg-gold/10 text-green-deep border-r-4 border-gold"
                    : "text-text-mid hover:bg-green-pale/40"
                }`}
              >
                <span className="text-gold text-xs font-mono w-6">
                  {prayer.id}.
                </span>
                <div className="flex-1 overflow-hidden">
                  <div className="font-serif text-right text-green-deep text-sm leading-tight">
                    {prayer.titleArabic}
                  </div>
                  <div className="text-text-light ellipsis-single text-[11px] truncate">
                    {prayer.title}
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </>
  );
}
