<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{ $dua['title'] }}</title>

</head>
<body class="bg-stone-100 text-stone-800 font-sans antialiased min-h-screen flex flex-col items-center py-10 px-4">

<!-- کانتینر اصلی صفحه -->
<main class="w-full max-w-4xl bg-white shadow-2xl rounded-lg overflow-hidden border border-stone-200 relative">

    <!-- نوار تزئینی بالا (مشابه تذهیب) -->
    <div class="h-4 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 w-full"></div>

    <div class="p-8 md:p-12">

        <!-- هدر: عنوان و توضیحات -->
        <header class="text-center mb-12 border-b-2 border-dashed border-stone-300 pb-8">
            <h1 class="text-3xl md:text-4xl font-bold text-amber-800 mb-2 font-nastaliq">
                {{ $dua['title'] }}
            </h1>
            <h2 class="text-xl text-stone-500 mb-4 font-arabic">
                {{ $dua['description'] }}
            </h2>
            <p class="text-stone-600 leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
                {{ $dua['translated_description'] }}
            </p>
        </header>


        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
            @foreach($dua->verses as $verse)
                <div class="mt-4 flex justify-center">
                        <span
                            class="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm border border-amber-200">
                            ﴿ {{$verse->order}} ﴾
                        </span>
                </div>
                <!-- ستون راست: متن عربی (با پس‌زمینه کمرنگ و فونت بزرگ) -->
                <div class="md:border-l-2 border-stone-200 md:pl-8 order-2 md:order-1">
                    <div class="bg-amber-50/50 p-6 rounded-lg border border-amber-100 shadow-inner">
                        <p class="text-2xl md:text-3xl leading-loose text-right text-stone-900 font-arabic" dir="rtl">
                            {!! nl2br($verse['text']) !!}
                        </p>
                    </div>

                    <!-- شماره صفحه یا سطر (تزئینی) -->
                </div>
            @endforeach
            <h3 class="text-lg font-bold text-stone-700 mb-4 border-b border-stone-200 inline-block pb-1">
                ترجمه و تفسیر:
            </h3>
            @foreach($dua->verses as $verse)
                <div class="mt-4 flex justify-center">
                        <span
                            class="w-8 h-8 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center text-sm border border-amber-200">
                            ﴿ {{$verse->order}} ﴾
                        </span>
                </div>
                <!-- ستون چپ: ترجمه فارسی -->
                <div class="order-1 md:order-2">

                    <p class="text-lg leading-loose text-justify text-stone-700 font-sans">
                        {{ $verse['translation'] }}
                    </p>
                </div>
            @endforeach
        </div>


        <!-- فوتر دعا -->
        <footer class="mt-12 text-center">
            <div
                class="inline-block px-6 py-2 bg-stone-100 rounded-full text-stone-500 text-sm border border-stone-200">
                صحیفه سجادیه، مکتب اهل بیت (ع)
            </div>
        </footer>

    </div>

    <!-- نوار تزئینی پایین -->
    <div class="h-4 bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 w-full"></div>

    <!-- نقوش تزئینی گوشه‌ها (اختیاری با CSS) -->
    <div class="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-amber-700 rounded-tr-lg opacity-50"></div>
    <div
        class="absolute bottom-0 left-0 w-16 h-16 border-b-4 border-l-4 border-amber-700 rounded-bl-lg opacity-50"></div>

</main>

</body>
</html>
