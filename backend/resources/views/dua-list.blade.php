<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>فهرست دعاهای صحیفه سجادیه</title>
</head>
<body class="bg-stone-100 text-stone-800 font-sans antialiased min-h-screen pb-20">

<!-- هدر صفحه -->
<header class="bg-white shadow-sm border-b border-stone-200 sticky top-0 z-50">
    <div class="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
        <div>
            <h1 class="text-2xl font-bold text-amber-800 font-nastaliq">صحیفه سجادیه</h1>
            <p class="text-sm text-stone-500">فهرست کامل پنجاه و چهار دعا</p>
        </div>
        <!-- دکمه بازگشت یا منو (نمادین) -->
        <button class="p-2 rounded-full hover:bg-stone-100 transition">
            <svg class="w-6 h-6 text-stone-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
        </button>
    </div>
</header>

<!-- محتوای اصلی -->
<main class="max-w-6xl mx-auto px-4 py-8">

    <!-- شبکه نمایش دعاها -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        @foreach ($duas as $dua)
            <!-- کارت دعا -->
            <article
                class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-stone-200 overflow-hidden group flex flex-col h-full">

                <!-- هدر کارت (شماره و نام) -->
                <div class="p-5 border-b border-stone-100 bg-gradient-to-l from-amber-50 to-white">
                    <div class="flex justify-between items-start mb-2">
                            <span class="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full">
                                شماره {{ $dua['id'] }}
                            </span>
                        <!-- آیکون تزئینی -->
                        <svg class="w-5 h-5 text-amber-300 opacity-50" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                    </div>
                    <h2 class="text-lg font-bold text-stone-800 group-hover:text-amber-700 transition-colors">
                        {{ $dua['title'] }}
                    </h2>
                </div>

                <!-- بدنه کارت (توضیحات) -->
                <div class="p-5 flex-grow">
                    <p class="text-stone-600 text-sm leading-7 mb-4 text-justify">
                        {{ $dua['description'] }}
                    </p>

                    <!-- ترجمه توضیحات (با فونت کوچکتر و رنگ متفاوت) -->
                    <div class="bg-stone-50 p-3 rounded-lg border border-stone-100">
                        <p class="text-stone-400 text-xs italic leading-6 text-left" dir="ltr">
                            {{ $dua['trans_desc'] }}
                        </p>
                    </div>
                </div>

                <!-- فوتر کارت (دکمه مشاهده) -->
                <div class="p-4 bg-stone-50 border-t border-stone-100 text-center">
                   <a href="{{ route('dua', $dua) }}"
                       class="inline-flex items-center justify-center w-full px-4 py-2 bg-white border border-amber-200 text-amber-700 rounded-lg hover:bg-amber-50 hover:border-amber-300 transition-all text-sm font-medium shadow-sm">
                        مشاهده متن دعا
                        <svg class="w-4 h-4 mr-2 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                  d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                        </svg>
                    </a>
                </div>

            </article>
        @endforeach

    </div>
</main>

</body>
</html>
