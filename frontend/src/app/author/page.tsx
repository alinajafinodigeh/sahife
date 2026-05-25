"use client";

import Footer from "@/components/ui/Footer";
import GeoDivider from "@/components/layout/GeoDivider";
import Image from "next/image";
import mosqueImg from "@/../public/images/shrine.jpg";
import DecorativeCard from "@/components/DecorativeCard";
import StatsGrid from "@/components/StatsGrid";
import QuoteBox from "@/components/QuoteBox";

export default function AuthorPage() {
  return (
    <main className="relative z-10">
      {/* Hero Section */}
      <section className="relative w-full bg-primary overflow-hidden min-h-175 flex items-center border-b border-secondary">
        <div className="absolute inset-0 z-10 ">
          <Image
            src={mosqueImg}
            alt="حرم مطهر یا مسجد النبی"
            className="object-cover Z-50 opacity-60 mix-blend-soft-light"
            preload={true}
            fill
          />
          <div className="absolute inset-0 bg-linear-to-b from-primary/80 via-primary/60 to-primary"></div>
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-80 h-80 bg-gold/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-secondary/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop relative z-10 py-20 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px bg-gold w-12"></div>
              <span className="text-gold font-label-md uppercase tracking-widest">
                معرفی نویسنده
              </span>
              <div className="h-px bg-gold w-12"></div>
            </div>
            <h1 className="font-arabic text-surface font-headline-xl mb-4">
              امام
              <br />
              <span className="font-arabic text-secondary-fixed">
                زین العابدین (ع)
              </span>
            </h1>
            <p className="font-arabic text-2xl text-secondary-fixed/80 mb-6">
              علی بن حسین، سجّاد
            </p>
            <div className="flex justify-center gap-3 my-4 opacity-60">
              <div className="h-px w-50 mt-3 bg-linear-to-r from-transparent to-gold"></div>
              <div className="text-gold text-2xl">۞</div>
              <div className="h-px w-50 mt-3 bg-linear-to-l from-transparent to-gold"></div>
            </div>
            <p className="font-farsi text-surface-variant font-body-lg max-w-2xl mx-auto">
              چهارمین پیشوای شیعیان، میراث‌دار عاشورا و گویندهٔ زیباترین
              مناجات‌های عارفانه
            </p>
          </div>
        </div>
      </section>

      <GeoDivider />

      <section className="py-0 px-6 md:px-12 bg-cream">
        <div className="max-w-4xl mx-auto mb-10">
          <DecorativeCard
            topSymbol={
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center">
                <span className="text-3xl text-gold">۞</span>
              </div>
            }
          >
            <div className="space-y-0 text-text-mid leading-loose text-base md:text-lg">
              <p>
                امام علی بن حسین بن علی بن ابی‌طالب (علیه‌السلام)، معروف به «زین
                العابدین» و «سجّاد»، چهارمین پیشوای شیعیان است. ایشان در سال ۳۸
                هجری قمری در مدینه دیده به جهان گشودند و تنها فرزند بازمانده از
                امام حسین (ع) پس از فاجعهٔ کربلا بودند.
              </p>
              <p>
                پس از واقعهٔ عاشورا، امام سجّاد (ع) دوران سختی را سپری کردند،
                اما با بهره‌گیری از قالب دعا و مناجات، توانستند معارف ناب اسلامی
                و پیام قیام عاشورا را به نسل‌های بعد منتقل کنند. مجموعهٔ دعاهای
                ایشان که به «صحیفه سجّادیّه» معروف است، به «زبور آل محمد» شهرت
                یافته و شامل ۵۴ دعا و مناجات در والاترین موضوعات معنوی و اخلاقی
                می‌باشد.
              </p>
              <div className="relative my-8 py-4 px-6 bg-green-pale/20 border-r-4 border-gold rounded-l-xl">
                <p className="font-arabic text-xl text-green-deep text-center">
                  «إِلَهِی هَبْ لِی کَمَالَ الِانْقِطَاعِ إِلَیْکَ»
                </p>
                <p className="text-center text-text-light text-sm mt-2">
                  — از مناجات‌های امام سجّاد (ع)
                </p>
              </div>
              <p>
                سبک دعاهای امام سجّاد (ع) چنان عمیق و عارفانه است که بسیاری از
                بزرگان اهل معرفت، آن را زبان گویای سلوک روحانی می‌دانند. مضامینی
                مانند توحید، حمد و سپاس، طلب آمرزش، اظهار نیاز، شوق لقا و ترس از
                جدایی در این صحیفه به زیباترین شکل به تصویر کشیده شده است.
              </p>
              <p>
                امام زین العابدین (ع) سرانجام در سال ۹۵ هجری قمری در مدینه به
                شهادت رسیدند و در قبرستان بقیع در کنار عموی خود امام حسن مجتبی
                (ع) به خاک سپرده شدند. آثار ایشان، به‌ویژه صحیفه سجّادیّه،
                همواره منبع الهام عارفان و اهل دل بوده است.
              </p>
            </div>
          </DecorativeCard>

          <StatsGrid
            items={[
              { icon: "📖", value: "۵۴", label: "مناجات در صحیفه" },
              { icon: "🕯️", value: "۶۱", label: "سال عمر با برکت" },
              { icon: "☪️", value: "۹۵", label: "سال شهادت (قمری)" },
            ]}
          />

          <QuoteBox
            arabic="إِلٰهِي كَيْفَ أَدْعُوكَ وَأَنَا أَنَا، وَكَيْفَ أَقْطَعُ رَجَائِي مِنْكَ وَأَنْتَ أَنْتَ"
            persian="خدایا، چگونه تو را بخوانم در حالی که من همان منم؟ و چگونه امیدم را از تو ببرم در حالی که تو همان تویی؟"
            author="امام زین العابدین (ع)"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
