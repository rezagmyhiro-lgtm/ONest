export type Lang = 'fa' | 'en';
export type Genre = 'all' | 'scifi' | 'action' | 'fantasy' | 'animation';

export interface ConceptProject {
  id: 'nore' | 'vanta';
  name: string;
  badgeFa: string;
  badgeEn: string;
  tagFa: string;
  tagEn: string;
  summaryFa: string;
  summaryEn: string;
  ideaFa: string;
  ideaEn: string;
  palette: string[];
  imageUrl: string;
}

export interface FilmItem {
  id: string;
  titleEn: string;
  titleFa: string;
  year: number;
  genre: Exclude<Genre, 'all'>;
  durationFa: string;
  durationEn: string;
  quality?: string;
  noteFa?: string;
  noteEn?: string;
  posterUrl: string;
  videoUrl: string;
  licenseUrl: string;
  creditFa: string;
  creditEn: string;
}

export const CONCEPTS: Record<'nore' | 'vanta', ConceptProject> = {
  nore: {
    id: 'nore',
    name: 'NORE',
    badgeFa: 'طرح مفهومی / برند خیالی',
    badgeEn: 'Concept Design / Fictional Brand',
    tagFa: 'LOGO DESIGN · BRAND IDENTITY',
    tagEn: 'LOGO DESIGN · BRAND IDENTITY',
    summaryFa: 'برند خیالی قهوه؛ ترکیب دانه قهوه و طلوع خورشید.',
    summaryEn: 'Fictional coffee brand blending a coffee bean and rising sunrise.',
    ideaFa: 'تقارن گرم میان دانه برشته‌شده و پرتوهای آغاز روز برای انتقال حس اصالت و آرامش.',
    ideaEn: 'Warm symmetry between a roasted bean and dawn rays to convey craft and calm.',
    palette: ['#193426', '#F1EADB', '#A49473'],
    imageUrl: 'https://raw.githubusercontent.com/rezagmyhiro-lgtm/ONest/main/public/assets/nore-logo.jpg'
  },
  vanta: {
    id: 'vanta',
    name: 'VANTA',
    badgeFa: 'طرح مفهومی / برند خیالی',
    badgeEn: 'Concept Design / Fictional Brand',
    tagFa: 'LOGO DESIGN · VISUAL DIRECTION',
    tagEn: 'LOGO DESIGN · VISUAL DIRECTION',
    summaryFa: 'استودیوی معماری خیالی؛ مونوگرام هندسی V با فضای منفی معماری.',
    summaryEn: 'Fictional architecture studio; geometric V monogram with architectural negative space.',
    ideaFa: 'استفاده از خطوط برش‌خورده و سایه‌های حجمی برای نمایش ساختار دقیق بنا.',
    ideaEn: 'Crisp structural cuts and volumetric shadows expressing architectural precision.',
    palette: ['#242424', '#B98866', '#D9D4CE'],
    imageUrl: 'https://raw.githubusercontent.com/rezagmyhiro-lgtm/ONest/main/public/assets/vanta-logo.jpg'
  }
};

export const FILMS: FilmItem[] = [
  {
    id: 'tears-of-steel',
    titleEn: 'Tears of Steel',
    titleFa: 'اشک‌های فولاد',
    year: 2012,
    genre: 'scifi',
    durationFa: '۱۲ دقیقه',
    durationEn: '12 min',
    quality: 'HD',
    posterUrl: 'https://mango.blender.org/wp-content/uploads/2013/05/01_thom_celia_bridge.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    licenseUrl: 'https://mango.blender.org/about/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  },
  {
    id: 'sintel',
    titleEn: 'Sintel',
    titleFa: 'سینتل',
    year: 2010,
    genre: 'fantasy',
    durationFa: '۱۵ دقیقه',
    durationEn: '15 min',
    posterUrl: 'https://durian.blender.org/wp-content/uploads/2010/09/04_sintel_end.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    licenseUrl: 'https://durian.blender.org/about/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  },
  {
    id: 'caminandes',
    titleEn: 'Caminandes',
    titleFa: 'کامیناندس',
    year: 2013,
    genre: 'action',
    durationFa: '۳ دقیقه',
    durationEn: '3 min',
    quality: 'HD',
    posterUrl: 'https://studio.blender.org/files/large/caminandes-llama-drama.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    licenseUrl: 'https://studio.blender.org/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  },
  {
    id: 'elephants-dream',
    titleEn: 'Elephants Dream',
    titleFa: 'رؤیای فیل‌ها',
    year: 2006,
    genre: 'scifi',
    durationFa: '۱۱ دقیقه',
    durationEn: '11 min',
    noteFa: 'پیش‌نمایش رسمی',
    noteEn: 'Official Preview',
    posterUrl: 'https://orange.blender.org/wp-content/themes/orange/images/media/gallery/s1_proog.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    licenseUrl: 'https://orange.blender.org/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  },
  {
    id: 'big-buck-bunny',
    titleEn: 'Big Buck Bunny',
    titleFa: 'خرگوش بزرگ',
    year: 2008,
    genre: 'animation',
    durationFa: '۱۰ دقیقه',
    durationEn: '10 min',
    posterUrl: 'https://peach.blender.org/wp-content/uploads/bbb-splash.png',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    licenseUrl: 'https://peach.blender.org/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  },
  {
    id: 'cosmos-laundromat',
    titleEn: 'Cosmos Laundromat',
    titleFa: 'رختشوی‌خانه کیهانی',
    year: 2015,
    genre: 'fantasy',
    durationFa: '۱۲ دقیقه',
    durationEn: '12 min',
    posterUrl: 'https://gooseberry.blender.org/wp-content/uploads/2015/01/victor_01.jpg',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    licenseUrl: 'https://gooseberry.blender.org/',
    creditFa: 'بنیاد Blender — مجوز آزاد Creative Commons',
    creditEn: 'Blender Foundation — Creative Commons'
  }
];

export const UI_TEXT = {
  fa: {
    skipIntro: 'رد شدن از مقدمه',
    navHome: 'خانه',
    navWork: 'نمونه‌کارها',
    navServices: 'خدمات',
    navCinema: 'پروژه سینمایی',
    navAbout: 'درباره ONEst',
    watchlist: 'فهرست من',
    footerNote: 'طراحی لوگو و هویت بصری · طرح‌های مفهومی با برچسب واضح',
    statusBadge: 'فریلنسری مستقل · آماده گفت‌وگو درباره پروژه شما',
    heroTitle: 'ایده‌ی تو.<br />تخصص من.<br />یک تجربه‌ی ماندگار.',
    heroDesc: 'ONEst طراح مستقل لوگو و هویت بصری برند است؛ تمرکز اصلی بر نشان ماندگار، سیستم بصری و ارائه سینمایی.',
    ctaMail: 'درباره پروژه‌ات صحبت کنیم',
    ctaWork: 'دیدن نمونه‌کارها',
    marquee: 'DESIGN WITH INTENT ✦ CRAFT WITH CARE ✦ MOTION WITH PURPOSE ✦ MAKE IT MEMORABLE',
    disclaimer: 'NORE و VANTA برندهای خیالی و طرح‌های مفهومی تولیدشده با کمک هوش مصنوعی هستند؛ سایر نمونه‌ها پروژه‌های اختصاصی ONEst هستند.',
    addWatchlist: 'افزودن به فهرست من',
    inWatchlist: 'در فهرست من',
    retry: 'تلاش مجدد'
  },
  en: {
    skipIntro: 'Skip Intro',
    navHome: 'Home',
    navWork: 'Selected Work',
    navServices: 'Services',
    navCinema: 'Cinema',
    navAbout: 'About ONEst',
    watchlist: 'My List',
    footerNote: 'Logo & Visual Identity Design · Clearly labeled concept studies',
    statusBadge: 'Independent Freelancer · Open for your project',
    heroTitle: 'Your vision.<br />My craft.<br />A lasting impression.',
    heroDesc: 'ONEst is an independent logo and brand identity designer focused on enduring marks and cinematic presentation.',
    ctaMail: 'Let’s discuss your project',
    ctaWork: 'View Selected Work',
    marquee: 'DESIGN WITH INTENT ✦ CRAFT WITH CARE ✦ MOTION WITH PURPOSE ✦ MAKE IT MEMORABLE',
    disclaimer: 'NORE and VANTA are fictional brands and AI-assisted concept designs; other items are ONEst showcases.',
    addWatchlist: 'Add to My List',
    inWatchlist: 'In My List',
    retry: 'Retry'
  }
};
