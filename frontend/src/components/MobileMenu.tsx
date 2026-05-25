"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 left-auto right-0 h-full w-64 bg-cream shadow-xl z-50 transition-all duration-300 transform ${
          isOpen ? "translate-x-0" : "translate-x-full invisible"
        }`}
      >
        <div className="flex flex-col h-full p-5">
          <button
            onClick={onClose}
            aria-label="بستن منو"
            className="self-end text-text-mid mb-4"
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
          <div className="text-center my-4">
            <div className="w-16 h-16 mx-auto bg-white rounded-full border border-gold flex items-center justify-center text-2xl text-gold">
              ۞
            </div>
            <h3 className="font-arabic text-green-deep mt-2">صحیفه سجّادیّه</h3>
          </div>
          <nav
            className="flex flex-col gap-3 mt-4"
            role="navigation"
            aria-label="منوی موبایل"
          >
            <Link
              href="/"
              onClick={onClose}
              className={`text-text-mid hover:text-gold ${pathname === "/" ? "text-gold" : ""}`}
            >
              خانه
            </Link>
            <Link
              href="/author"
              onClick={onClose}
              className={`text-text-mid hover:text-gold ${pathname === "/author" ? "text-gold" : ""}`}
            >
              نویسنده
            </Link>
            <Link
              href="/translator"
              onClick={onClose}
              className={`text-text-mid hover:text-gold ${pathname === "/translator" ? "text-gold" : ""}`}
            >
              مترجم
            </Link>
            <Link
              href="/prayers"
              onClick={onClose}
              className={`text-text-mid hover:text-gold ${pathname === "/prayers" || pathname.startsWith("/prayers/") ? "text-gold" : ""}`}
            >
              مناجات‌ها
            </Link>

            <Link
              href="/about"
              onClick={onClose}
              className={`text-text-mid hover:text-gold ${pathname === "/about" ? "text-gold" : ""}`}
            >
              دربارهٔ کتاب
            </Link>
          </nav>
          <button className="mt-6 bg-gold text-green-deep py-2 text-sm font-bold uppercase">
            دریافت کتاب
          </button>
        </div>
      </div>
    </>
  );
}
