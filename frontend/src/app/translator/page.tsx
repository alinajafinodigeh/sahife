"use client";

import Footer from "@/components/ui/Footer";
import Image from "next/image";
import readerImg from "@/../public/images/man-read.jpg";
import translatorPic from "@/../public/images/profile.jpg";
import GeoDivider from "@/components/layout/GeoDivider";
import DecorativeCard from "@/components/DecorativeCard";
import StatsGrid from "@/components/StatsGrid";
import QuoteBox from "@/components/QuoteBox";

export default function TranslatorPage() {
  return (
    <main className="relative z-10">
      <section className="relative w-full bg-primary overflow-hidden min-h-175 flex items-center border-b border-secondary">
        <div className="absolute inset-0">
          <Image
            src={readerImg}
            alt="نسخه خطی کهن صحیفه سجّادیّه"
            className="object-cover mix-blend-soft-light"
            preload={true}
            fill
            fetchPriority="high"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/80 via-primary/60 to-primary"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10 py-10 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px bg-gold w-12"></div>
              <span className="text-gold font-farsi font-label-md uppercase tracking-widest">
                دربارهٔ مترجم
              </span>
              <div className="h-px bg-gold w-12"></div>
            </div>
            <h1 className="font-farsi text-surface font-headline-xl mb-6">
              استاد میربهبهانی
              <br />
              {/* <span className="font-farsi text-secondary-fixed">دکتر ...</span> */}
            </h1>
            <p className="text-surface-variant font-body-lg mb-10 max-w-2xl mx-auto">
              سال‌ها تحقیق و تدریس در حوزهٔ معارف اسلامی، حاصل آن ترجمه‌ای دقیق
              و عالمانه از صحیفه سجّادیّه است.
            </p>
            <div className="flex justify-center gap-3 my-4 opacity-60">
              <div className="h-px w-50 mt-3 bg-linear-to-r from-transparent to-gold"></div>
              <div className="text-gold text-2xl">۞</div>
              <div className="h-px w-50 mt-3 bg-linear-to-l from-transparent to-gold"></div>
            </div>
          </div>
        </div>
      </section>

      <GeoDivider />

      <section className="mb-10 px-6 md:px-12 bg-cream">
        <div className="max-w-4xl mx-auto">
          <DecorativeCard
            topSymbol={
              <div className="w-24 h-24 z-10 rounded-full bg-green-deep/10 border-2 border-gold flex items-center justify-center overflow-hidden">
                <Image
                  src={translatorPic}
                  alt="دکتر ... - مترجم صحیفه سجّادیّه"
                  width={96}
                  height={96}
                  className="w-full z-50 h-full object-cover"
                />
              </div>
            }
          >
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              <div className="shrink-0 text-center md:text-right">
                <div className="text-gold font-bold text-lg">
                  {" "}
                  استاد میربهبهانی{" "}
                </div>
                <div className="text-sm text-text-light">
                  استاد دانشگاه آزاد
                </div>
                <div className="text-xs text-gold/70 mt-1 tracking-wider">
                  پژوهشگر متون کهن اسلامی
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="absolute -top-2 -right-2 text-6xl text-gold/10 font-serif">
                  ❝
                </div>
                <p className="text-text-mid leading-loose text-lg mb-6 relative z-10">
                  ایشان سال‌ها به تدریس و تحقیق در حوزهٔ دعا و مناجات‌های اهل
                  بیت (ع) مشغول بوده‌اند. ترجمهٔ حاضر حاصل تلاش چندین‌ساله و
                  بازبینی دقیق نسخه‌های خطی معتبر است. هدف ایشان ارائهٔ متنی
                  روان و در عین حال وفادار به متن اصلی بوده تا خوانندهٔ
                  فارسی‌زبان بتواند به عمق مفاهیم صحیفه سجّادیّه دست یابد.
                </p>
                <div className="absolute -bottom-2 -left-2 text-6xl text-gold/10 font-serif rotate-180">
                  ❝
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-gold/20">
              <p className="text-text-mid leading-loose">
                این ترجمه با بازبینی چندین نسخهٔ خطی معتبر و بهره‌گیری از تفاسیر
                قدیمی تهیه شده و کوشیده است تا ضمن وفاداری به متن عربی، لحن
                دعایی و اشتیاق روحانی امام سجّاد (ع) را حفظ کند. هر واژه با دقت
                و وسواس برگزیده شده تا هم صحت معنایی حفظ شود و هم زیبایی ادبی
                متن اصلی منتقل گردد.
              </p>
            </div>
          </DecorativeCard>

          <StatsGrid
            items={[
              { icon: "📚", value: "عضو هیئت علمی", label: "دانشگاه تهران" },
              { icon: "🖋️", value: "بیش از ۲۰", label: "مقاله و کتاب پژوهشی" },
              { icon: "⏳", value: "۵", label: "سال پژوهش بر روی صحیفه" },
            ]}
          />

          <QuoteBox
            arabic="إِلَهِی هَبْ لِی کَمَالَ الِانْقِطَاعِ إِلَیْکَ"
            persian="خدایا، کمال انقطاع به سوی خودت را به من عطا کن"
            author="امام سجّاد (ع)"
            note="با امید آنکه این ترجمه، روشنی‌بخش راه جویندگان حقیقت باشد"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
