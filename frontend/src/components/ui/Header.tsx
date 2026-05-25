"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "../MobileMenu";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-green-deep border-b border-gold flex items-center justify-between px-4 md:px-8 h-16">
        <Link
          href="/"
          className="logo mb-3 font-nastaliq text-gold text-lg md:text-xl tracking-wide order-1 md:order-0 "
        >
          صحيفة سجادية
        </Link>

        <ul className="font-farsi text-base hidden md:flex gap-6 list-none">
          <li className="relative">
            <Link
              href="/"
              className={`text-cream  uppercase tracking-wide hover:text-gold after:bg-gold  after:absolute after:h-px after:w-0 after:bottom-0  after:right-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer transition ${isActive("/") ? "text-gold after:w-full  " : ""}`}
            >
              خانه
            </Link>
          </li>
          <li className="relative">
            <Link
              href="/author"
              className={`text-cream  uppercase tracking-wide hover:text-gold after:bg-gold  after:absolute after:h-px after:w-0 after:bottom-0 after:right-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer transition ${isActive("/author") ? "text-gold  after:w-full  " : ""}`}
            >
              نویسنده
            </Link>
          </li>
          <li className="relative">
            <Link
              href="/translator"
              className={`text-cream  uppercase tracking-wide hover:text-gold after:bg-gold  after:absolute after:h-px after:w-0 after:bottom-0 after:right-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer transition ${isActive("/translator") ? "text-gold  after:w-full  " : ""}`}
            >
              مترجم
            </Link>
          </li>
          <li className="relative">
            <Link
              href="/prayers"
              className={`text-cream  uppercase tracking-wide hover:text-gold after:bg-gold  after:absolute after:h-px after:w-0 after:bottom-0 after:right-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer transition ${isActive("/prayers") ? "text-gold after:w-full   " : ""}`}
            >
              مناجات‌ها
            </Link>
          </li>

          <li className="relative">
            <Link
              href="/about"
              className={`text-cream  uppercase tracking-wide hover:text-gold after:bg-gold  after:absolute after:h-px after:w-0 after:bottom-0 after:right-0 hover:after:w-full after:transition-all after:duration-300 cursor-pointer transition ${isActive("/about") ? "text-gold  after:w-full  " : ""}`}
            >
              درباره
            </Link>
          </li>
        </ul>

        <button className="hidden md:block bg-gold text-green-deep text-xs  cursor-pointer uppercase tracking-wider font-bold px-5 py-1.5 rounded-sm hover:bg-gold-light transition">
          دریافت کتاب
        </button>

        <button
          aria-label="باز کردن منوی اصلی"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen(true)}
          className="relative md:hidden  cursor-pointer z-50
 text-gold order-3"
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
      </nav>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
