"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { fetchSupplications, Prayer } from "@/services/api";
// import GeoDivider from "@/components/layout/GeoDivider";
import SectionHeader from "@/components/layout/SectionHeader";
import StatCard from "@/components/card/StatCard";
import PrayerCard from "@/components/card/PrayerCard";
import FeatureCard from "@/components/card/FeatureCard";
// import Footer from "@/components/ui/Footer";
import Img from "next/image";
import heroImg from "@/../public/images/about.jpg";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/components/ui/Footer"), { ssr: false });
const GeoDivider = dynamic(() => import("@/components/layout/GeoDivider"), {
  ssr: false,
});
export default function HomePage() {
  const [prayers, setPrayers] = useState<Prayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(15);

  useEffect(() => {
    fetchSupplications()
      .then((data) => {
        setPrayers(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const totalPrayers = prayers.length;
  const visiblePrayers = prayers.slice(0, visibleCount);
  const loadMore = () =>
    setVisibleCount((prev) => Math.min(prev + 15, totalPrayers));

  if (loading) {
    return (
      <main className="relative z-10">
        <div className="h-screen flex items-center justify-center text-primary">
          در حال بارگذاری...
        </div>
      </main>
    );
  }

  return (
    <main className="relative z-10">
      <section className="relative w-full bg-primary overflow-hidden min-h-[819px] flex items-center border-b border-secondary">
        <div className="absolute inset-0 flex-row geo-pattern opacity-20"></div>
        <div className="absolute left-0 top-0 w-full h-full md:w-1/2 md:h-full border-secondary">
          <Img
            alt="نسخه خطی کهن"
            className="w-full h-full  object-cover opacity-90 mix-blend-luminosity"
            src={heroImg}
            sizes="(max-width: 768px) 100vw, 50vw"
            preload={true}
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary via-primary/60 to-transparent hidden md:block"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent md:hidden"></div>
        </div>

        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10 py-20 w-full">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px bg-gold w-12"></div>
              <span className="text-gold font-label-md uppercase tracking-widest">
                نسخه دیجیتال فولیو
              </span>
            </div>
            <h1 className="text-surface font-headline-xl mb-6">
              زبور آل محمد:
              <br />
              <span className="font-arabic text-secondary-fixed">
                الصحیفه السجّادیّه
              </span>
            </h1>
            <p className="text-surface-variant font-body-lg mb-10 max-w-xl">
              مناجات‌های عمیق امام سجّاد (ع) را در ترجمه‌ای زیبا تجربه کنید.
              محیطی مقدّس برای تأمّل و آرامش.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/prayers/1"
                className="bg-secondary text-on-secondary px-8 py-3 rounded border border-secondary font-label-md hover:bg-secondary-container transition-colors flex items-center justify-center gap-8"
              >
                مشاهدهٔ مناجات‌ها
                <span className="material-symbols-outlined text-sm">⬅</span>
              </Link>
              <Link
                href="/about"
                className="bg-transparent text-center text-secondary-fixed px-8 py-3 rounded border border-secondary font-label-md hover:bg-secondary/10 transition-colors"
              >
                دربارهٔ ترجمه
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GeoDivider />

      <section className="py-00 px-6 md:px-12 bg-cream">
        <div className="max-w-6xl mx-auto">
          <SectionHeader
            subtitle="دربارهٔ کتاب"
            title="صحیفه سجّادیّه"
            description="زبور آل محمد صلی الله علیه و آله"
          />
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-5 text-text-mid leading-loose text-sm md:text-base">
              <p>
                صحیفه سجّادیّه یکی از ارزشمندترین میراث‌های معنوی اسلام است. این
                کتاب که از امام علی بن حسین زین العابدین (ع) – پیشوای چهارم – به
                یادگار مانده، مجموعه‌ای از مناجات‌های عمیق است که تمام گسترهٔ
                روح انسان را در برابر خدا ترسیم می‌کند.
              </p>
              <p>
                این متن مقدّس که به «زبور آل محمد» شهرت دارد، بیش از سیزده قرن
                است که توسط مسلمانان خوانده می‌شود. دعاهای سپاس، اشتیاق، توبه و
                عشق ژرف – همان دستور زبان دل عارفان.
              </p>
              <p>
                هر مناجات، پنجره‌ای به زندگی درونی یکی از بزرگ‌ترین استادان
                معنوی اسلام است و راهنمای سالک در تمام حالات زندگی می‌باشد.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <StatCard value="۵۴" label="مناجات" />
              <StatCard value="۱۴" label="قرن سنت" />
              <StatCard value="چهارمین" label="امام" />
              <StatCard value="زبور" label="آل محمد" />
            </div>
          </div>
        </div>
      </section>

      <GeoDivider />

      <section className="py-16 px-6 md:px-12 bg-green-deep text-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeader
            subtitle="ترجمه"
            title="نسخهٔ عربی جدید"
            description="ترجمه و شرح نو"
            variant="dark"
          />
          <div className="grid text-gold sm:grid-cols-3 gap-6 mt-12">
            <FeatureCard
              icon="📖"
              title="وفادار به اصل"
              description="هر واژه با منابع کلاسیک سنجیده شده"
            />
            <FeatureCard
              icon="🔊"
              title="تلاوت صوتی"
              description="همراه با فایل صوتی هر دعا"
            />
            <FeatureCard
              icon="✦"
              title="آیه به آیه"
              description="متن عربی و ترجمه در کنار هم"
              className="text-gold bg-gold"
            />
          </div>
          <div className="mt-12 bg-gold/10 border border-gold p-6 rounded flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-farsi text-xl text-gold">
                نسخهٔ کامل را دریافت کنید
              </h3>
              <p className="text-cream/70 text-sm">
                دسترسی به کتاب، تلاوت‌های صوتی و جستجوی متن
              </p>
            </div>
            <button
              className="bg-gold cursor-pointer text-green-deep px-6 py-2 text-sm font-bold uppercase tracking-wide hover:bg-gold-light transition"
              onClick={() => alert("در حال انتقال به صفحهٔ خرید...")}
            >
              خرید کتاب ↖
            </button>
          </div>
        </div>
      </section>

      <GeoDivider />

      <section className="pb-8 px-6 md:px-12 bg-cream ">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className={`font-arabic text-3xl md:text-3xl mb-2`}>
              مناجات‌ها
            </h2>
            <div className=" bg-gold w-26 h-0.5 mx-auto mt-4"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 ">
            {visiblePrayers.map((prayer) => (
              <PrayerCard key={prayer.id} prayer={prayer} />
            ))}
          </div>
          {visibleCount < totalPrayers && (
            <div className="flex justify-center mt-12">
              <button
                onClick={loadMore}
                className="border rounded-sm bg-white border-gold text-gold px-8 py-2  hover:bg-gold/10 transition flex items-center gap-2 cursor-pointer"
              >
                بارگذاری بیشتر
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
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
