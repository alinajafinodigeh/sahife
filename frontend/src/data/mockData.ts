export interface Verse {
  verseNumber: number;
  arabic: string;
  translation: string;
}

export interface Prayer {
  id: number;
  title: string;
  titleArabic: string;
  description: string;
  audioUrl: string;
  verses: Verse[];
}

export const prayers: Prayer[] = [
  {
    id: 1,
    title: "دعای ستایش خداوند",
    titleArabic: "دعاؤه في الحمد لله عز وجل",
    description: "ستایش خدای یکتای بی‌آغاز و بی‌انجام",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "الْحَمْدُ لِلَّهِ الْأَوَّلِ بِلَا أَوَّلٍ كَانَ قَبْلَهُ",
        translation:
          "ستایش خدایی را که نخستین است بی‌آنکه پیش از او آغازی باشد.",
      },
      {
        verseNumber: 2,
        arabic: "وَالْآخِرِ بِلَا آخِرٍ يَكُونُ بَعْدَهُ",
        translation: "و آخرین است بی‌آنکه پس از او پایانی باشد.",
      },
      {
        verseNumber: 3,
        arabic: "الَّذِي قَصُرَتْ عَنْ رُؤْيَتِهِ أَبْصَارُ النَّاظِرِينَ",
        translation: "خدایی که دیدگان بینندگان از دیدنش فرو می‌مانند.",
      },
    ],
  },
  {
    id: 2,
    title: "درود بر آدم",
    titleArabic: "دعاؤه في الصلاة على آدم",
    description: "درود بر آدم، نخستین بشر",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ صَلِّ عَلَى آدَمَ بَدِيعِ فِطْرَتِكَ",
        translation: "بارالها، بر آدم که آفرینش نخستین توست درود فرست.",
      },
      {
        verseNumber: 2,
        arabic: "الَّذِي كَرَّمْتَهُ بِسُجُودِ مَلَائِكَتِكَ",
        translation: "همان که او را با سجده فرشتگانت گرامی داشتی.",
      },
      {
        verseNumber: 3,
        arabic: "وَعَلَّمْتَهُ أَسْمَاءَ كُلِّ شَيْءٍ",
        translation: "و نام‌های هر چیزی را به او آموختی.",
      },
    ],
  },
  {
    id: 3,
    title: "درود بر حاملان عرش",
    titleArabic: "دعاؤه في الصلاة على حملة العرش",
    description: "درود بر فرشتگان حامل عرش الهی",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ صَلِّ عَلَى حَمَلَةِ عَرْشِكَ",
        translation: "بارالها، بر حاملان عرشت درود فرست.",
      },
      {
        verseNumber: 2,
        arabic: "الَّذِينَ لا يَفْتُرُونَ مِنْ تَسْبِيحِكَ",
        translation: "آنان که از تسبیح تو خسته نمی‌شوند.",
      },
      {
        verseNumber: 3,
        arabic: "وَلا يَسْأَمُونَ مِنْ تَقْدِيسِكَ",
        translation: "و از تقدیس تو درمانده نمی‌گردند.",
      },
    ],
  },
  {
    id: 4,
    title: "درود بر پیروان پیامبران",
    titleArabic: "دعاؤه في الصلاة على مصدقي الرسل",
    description: "درود بر راستگویانی که پیامبران را تصدیق کردند",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ صَلِّ عَلَى التَّابِعِينَ مِنْ أَوْلِيَائِكَ",
        translation: "بارالها، بر پیروانی از اولیایت درود فرست.",
      },
      {
        verseNumber: 2,
        arabic: "الَّذِينَ آمَنُوا بِرُسُلِكَ وَصَدَّقُوهُمْ",
        translation:
          "کسانی که به فرستادگانت ایمان آوردند و آنان را تصدیق کردند.",
      },
    ],
  },
  {
    id: 5,
    title: "یادکرد خاندان پیامبر",
    titleArabic: "دعاؤه في ذكر أهل بيته",
    description: "درود بر محمد و آل محمد",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ",
        translation: "بارالها، بر محمد و خاندان محمد درود فرست.",
      },
      {
        verseNumber: 2,
        arabic: "وَاجْعَلْنَا مِمَّنْ يَتَوَلَّاهُمْ حَقَّ وِلَايَتِهِمْ",
        translation:
          "و ما را از کسانی قرار ده که به حق ولایتشان دوستدار ایشانند.",
      },
    ],
  },
  {
    id: 6,
    title: "دعای صبح و شام",
    titleArabic: "دعاؤه صباحاً ومساءً",
    description: "مناجات در آغاز و پایان روز",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي خَلَقَ اللَّيْلَ وَالنَّهَارَ",
        translation: "ستایش خدایی را که شب و روز را آفرید.",
      },
      {
        verseNumber: 2,
        arabic: "وَجَعَلَ الظُّلُمَاتِ وَالنُّورَ",
        translation: "و تاریکی‌ها و روشنایی را پدید آورد.",
      },
      {
        verseNumber: 3,
        arabic: "ثُمَّ قَدَّرَ الْأَقْوَاتَ لِعِبَادِهِ",
        translation: "سپس روزی‌های بندگانش را مقدر ساخت.",
      },
    ],
  },
  {
    id: 7,
    title: "دعا در کارهای دشوار",
    titleArabic: "دعاؤه في المهمات",
    description: "طلب گشایش از گرفتاری‌ها",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "يَا مَنْ تُحَلُّ بِهِ عُقَدُ الْمَكَارِهِ",
        translation: "ای که به وسیله‌ات گره‌های سختی‌ها گشوده می‌شود.",
      },
      {
        verseNumber: 2,
        arabic: "وَيَا مَنْ يُفْثَأُ بِهِ حَدُّ الشَّدَائِدِ",
        translation: "و ای که به تو تیزی مصیبت‌ها کاسته می‌گردد.",
      },
    ],
  },
  {
    id: 8,
    title: "دعای پناه‌جویی",
    titleArabic: "دعاؤه في الاستعاذة",
    description: "پناه بردن از حرص و خشم",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ هَيَجَانِ الْحِرْصِ",
        translation: "بارالها، از هیجان حرص به تو پناه می‌برم.",
      },
      {
        verseNumber: 2,
        arabic: "وَمِنْ سَوْرَةِ الْغَضَبِ",
        translation: "و از شدت خشم.",
      },
      {
        verseNumber: 3,
        arabic: "وَمِنْ غَلَبَةِ الْحَسَدِ",
        translation: "و از چیرگی حسد.",
      },
    ],
  },
  {
    id: 9,
    title: "دعای شوق",
    titleArabic: "دعاؤه في الاشتياق",
    description: "طلب عشق الهی",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ بِحُبِّكَ",
        translation: "بارالها، تو را به عشق خودت سوگند می‌دهم.",
      },
      {
        verseNumber: 2,
        arabic: "وَحُبِّ مَنْ يُحِبُّكَ",
        translation: "و به عشق کسانی که تو را دوست دارند.",
      },
      {
        verseNumber: 3,
        arabic: "وَحُبِّ كُلِّ عَمَلٍ يُوصِلُنِي إِلَى حُبِّكَ",
        translation: "و به عشق هر کاری که مرا به محبت تو برساند.",
      },
    ],
  },
  {
    id: 10,
    title: "دعای پناه به خدا",
    titleArabic: "دعاؤه في اللجأ إلى الله",
    description: "توسل به درگاه بی‌نیاز",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "يَا مَنْ لا تَنْفَعُ عِنْدَهُ الْوَسَائِلُ إِلَّا بِإِذْنِهِ",
        translation: "ای که هیچ وسیله‌ای جز به اذن او سود نمی‌بخشد.",
      },
      {
        verseNumber: 2,
        arabic: "وَيَا مَنْ لا تُقْبَلُ الْأَعْمَالُ إِلَّا بِرَحْمَتِهِ",
        translation: "و ای که هیچ عملی جز به رحمت او پذیرفته نمی‌شود.",
      },
    ],
  },
  {
    id: 11,
    title: "طلب عافیت",
    titleArabic: "دعاؤه في طلب العافية",
    description: "درخواست تندرستی و ایمنی",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِهِ",
        translation: "بارالها، بر محمد و خاندانش درود فرست.",
      },
      {
        verseNumber: 2,
        arabic: "وَأَلْبِسْنِي عَافِيَتَكَ",
        translation: "و سلامتی خود را بر من بپوشان.",
      },
      {
        verseNumber: 3,
        arabic: "وَغَطِّنِي بِمَغْفِرَتِكَ",
        translation: "و مرا با آمرزشت بپوشان.",
      },
    ],
  },
  {
    id: 12,
    title: "دعای اعتراف",
    titleArabic: "دعاؤه في الاعتراف",
    description: "اعتراف به حضور همیشه‌ی خدا",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ إِنَّهُ لا يُوَارِي عَنْكَ لَيْلٌ دَاجٍ",
        translation: "بارالها، نه شبی تاریک تو را می‌پوشاند.",
      },
      {
        verseNumber: 2,
        arabic: "وَلا بَحْرٌ عَمِيقٌ",
        translation: "و نه دریایی عمیق.",
      },
      {
        verseNumber: 3,
        arabic: "وَلا سَمَاءٌ مَبْنِيَّةٌ",
        translation: "و نه آسمانی برافراشته.",
      },
    ],
  },
  {
    id: 13,
    title: "طلب حاجات",
    titleArabic: "دعاؤه في طلب الحوائج",
    description: "درخواست نیازها از شنونده‌ی دعاها",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "يَا مَنْ تُسْمَعُ شَكْوَاهُ",
        translation: "ای که شکایتش شنیده می‌شود.",
      },
      {
        verseNumber: 2,
        arabic: "وَيَا مَنْ لا تَخْفَى عَلَيْهِ دَعْوَاهُ",
        translation: "و ای که دعایش پنهان نمی‌ماند.",
      },
      {
        verseNumber: 3,
        arabic: "وَيَا مَنْ تُقْضَى عِنْدَهُ حَوَائِجُ السَّائِلِينَ",
        translation: "و ای که حاجات پرسندگان نزد تو برآورده می‌شود.",
      },
    ],
  },
  {
    id: 14,
    title: "دعای گناهان",
    titleArabic: "دعاؤه في الذنوب",
    description: "توبه و طلب آمرزش",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic: "اللَّهُمَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
        translation: "بارالها، تویی بس توبه‌پذیر و مهربان.",
      },
      {
        verseNumber: 2,
        arabic: "فَتُبْ عَلَيَّ بِرَحْمَتِكَ",
        translation: "پس به مهرت بر من بازگرد.",
      },
      {
        verseNumber: 3,
        arabic: "وَاغْفِرْ لِي ذُنُوبِي بِكَرَمِكَ",
        translation: "و گناهانم را به بزرگواریت بیامرز.",
      },
    ],
  },
  {
    id: 15,
    title: "دعای هنگام بیماری",
    titleArabic: "دعاؤه عند المرض",
    description: "سپاس در تندرستی و شفای بیماری",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    verses: [
      {
        verseNumber: 1,
        arabic:
          "اللَّهُمَّ لَكَ الْحَمْدُ عَلَى مَا لَمْ أَزَلْ أَتَصَرَّفُ فِيهِ مِنْ سَلَامَةِ بَدَنِي",
        translation:
          "بارالها، تو را سپاس بر آن تندرستی که همواره در تنم داشته‌ام.",
      },
      {
        verseNumber: 2,
        arabic:
          "وَلَكَ الْحَمْدُ عَلَى مَا أَنْعَمْتَ بِهِ عَلَيَّ مِنَ الْعَافِيَةِ",
        translation: "و تو را سپاس بر عافیتی که بر من ارزانی داشتی.",
      },
      {
        verseNumber: 3,
        arabic: "وَأَسْأَلُكَ أَنْ تُصَلِّيَ عَلَى مُحَمَّدٍ وَآلِهِ",
        translation: "و از تو می‌خواهم که بر محمد و خاندانش درود فرستی.",
      },
    ],
  },
];
