"use client";

import Footer from "@/components/ui/Footer";
import Img from "next/image";
import aboutImg from "@/../public/images/about.jpg";
export default function AboutPage() {
  return (
    <>
      {" "}
      <main className="flex-1 w-full">
        <div className="max-w-container-max mx-auto px-gutter py-margin-desktop">
          <div className="text-center mb-0 md:mb-6 max-w-3xl mx-auto">
            <h1 className="font-headline-xl text-headline-xl text-primary mb-2">
              درباره صحیفه
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              سفری در ریشه‌های تاریخی، اهمیت معنوی و ترجمه دقیق قدیمی‌ترین
              کتابچه راهنمای دعا در اسلام.
            </p>
          </div>
          <section className="mb-20">
            <div className="flex items-center justify-center gap-4 mb-12 opacity-60">
              <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent w-full max-w-md relative">
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-background px-2">
                  <svg
                    className="text-secondary"
                    fill="none"
                    height="16"
                    viewBox="0 0 24 24"
                    width="16"
                  >
                    <path
                      d="M12 2L14.4 9.6H22L15.8 14.4L18.2 22L12 17.2L5.8 22L8.2 14.4L2 9.6H9.6L12 2Z"
                      fill="currentColor"
                    ></path>
                  </svg>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 h-[400px] md:h-auto rounded-lg overflow-hidden border border-secondary/20 relative shadow-[0_4px_24px_rgba(6,64,43,0.08)]">
                <Img
                  alt="Ancient manuscript"
                  className="w-full h-full object-cover"
                  fill
                  src={aboutImg}
                  preload={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-widest block">
                    اثر تاریخی
                  </span>
                  <h3 className="font-nastaliq text-headline-md text-on-primary">
                    اسلام
                  </h3>
                </div>
              </div>
              <div className="md:col-span-7 flex flex-col justify-center bg-surface-container-low p-8 md:p-12 rounded-lg border border-outline-variant/30">
                <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
                  کتاب
                </h2>
                <div className="space-y-6 font-body-lg text-body-md text-on-surface-variant">
                  <p>
                    معروف به{" "}
                    <em className="text-farsi text-primary font-medium">
                      صحیفه سجادیه{" "}
                    </em>
                    این مجموعه عمیق از دعاها به علی بن حسین زین العابدین، نواده
                    حضرت محمد (ص) نسبت داده می‌شود. این مجموعه که اغلب به عنوان
                    «زبور آل محمد» از آن یاد می‌شود، به عنوان ستونی استوار از
                    معنویت و ادبیات اسلامی پابرجاست.
                  </p>
                  <p>
                    صحیفه فراتر از نقش خود به عنوان راهنمای دعاهای شخصی، یک هدف
                    آموزشی و سیاسی حیاتی را نیز دنبال می‌کرد. در دوران آشفتگی و
                    سرکوب شدید پس از فاجعه کربلا، امام سجاد (ع) از طریق دعا و
                    نیایش، الهیات، اخلاق و عدالت اجتماعی را به آرامی آموزش
                    می‌داد و اصول اساسی ایمان را تحت پوشش عبادت خصوصی حفظ
                    می‌کرد.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <div className="flex items-center justify-center gap-4 mb-12 opacity-60">
            <div className="h-px bg-gradient-to-r from-transparent via-secondary to-transparent w-full max-w-md relative">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-background px-2">
                <svg
                  className="text-secondary"
                  fill="none"
                  height="16"
                  viewBox="0 0 24 24"
                  width="16"
                >
                  <path
                    d="M12 2L14.4 9.6H22L15.8 14.4L18.2 22L12 17.2L5.8 22L8.2 14.4L2 9.6H9.6L12 2Z"
                    fill="currentColor"
                  ></path>
                </svg>
              </div>
            </div>
          </div>
          <section>
            <div className="text-center mb-0 md:mb-10">
              <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
                ترجمه
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                پیوند دادن قرن‌ها ژرفای الهیات با دسترسی مدرن به زبان فارسی.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 space-y-6 font-body-md text-body-md text-on-surface-variant leading-relaxed p-6">
                <p>
                  ترجمه صحیفه به چیزی بیش از مهارت زبانی نیاز دارد؛ این کار
                  مستلزم غوطه‌وری عمیق در بافت معنوی و تاریخی عربستان قرن هفتم
                  است. زبان عربی امام سجاد به طرز چشمگیری والا است و آسیب‌پذیری
                  شدید عاطفی را با دقت دقیق کلامی در هم می‌آمیزد.
                </p>
                <p>
                  روش ما اولویت را به حفظ{" "}
                  <em className="text-primary">ضرباهنگ معنوی</em> از متن اصلی
                  می‌دهد. ما از زبان عامیانهٔ بیش از حد مدرن که ممکن است هیبت
                  التماس‌ها را از بین ببرد، اجتناب می‌کنیم و در عوض، لحن انگلیسی
                  متین و کمی قدیمی را انتخاب می‌کنیم که منعکس‌کنندهٔ شکوه منبع
                  عربی باشد.
                </p>
                <p>
                  هر کلمه با دقت در برابر تفاسیر و واژگان کلاسیک سنجیده شده است،
                  و تضمین می‌کند که نکات ظریف مربوط به رحمت الهی، ضعف انسان و
                  کیهان به طور دقیق برای جوینده معاصر ارائه شده است.
                </p>
              </div>
              <div className="bg-surface-container-highest p-8 rounded-DEFAULT border-l-4 border-secondary shadow-[0_4px_12px_rgba(6,64,43,0.05)] relative overflow-hidden">
                <div className="absolute top-4 right-4 opacity-20"></div>
                <h3 className="font-headline-md text-headline-md text-primary mb-4 flex items-center gap-2">
                  یادداشت مترجم
                </h3>
                <div className="font-body-md text-body-md text-on-surface-variant italic space-y-4">
                  <p>
                    «چالش صحیفه صرفاً به تصویر کشیدن آنچه گفته می‌شود نیست، بلکه
                    چگونگی احساس آن نیز هست. اشک‌های امام در بطن نحو زبان عربی
                    تنیده شده است. تلاش فروتنانه ما در اینجا ارائه ظرفی به زبان
                    انگلیسی است که بتواند بخشی از آن اندوه عمیق و امید نهایی را
                    در خود جای دهد.»
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-outline-variant/30 flex items-center justify-between">
                  <span className="font-label-md text-label-md text-primary">
                    پروژه مقدس فولیو
                  </span>
                  <button className="font-label-md text-label-md text-secondary hover:text-primary transition-colors flex items-center gap-1">
                    روش شناسی
                    <span className="material-symbols-outlined text-sm">⬅</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
