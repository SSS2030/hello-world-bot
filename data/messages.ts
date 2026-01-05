import { type Locale } from '@/lib/i18n/config';

type Content = {
  heading: string;
  subheading: string;
  featuresTitle: string;
  features: { title: string; body: string }[];
  themeLabel: string;
  localeLabel: string;
};

export const messages: Record<Locale, Content> = {
  en: {
    heading: 'Next.js starter with Arabic & English support',
    subheading:
      'Preconfigured i18n routing for /en and /ar, TailwindCSS, RTL direction, and a ready-to-use theme toggle.',
    featuresTitle: 'What is included',
    themeLabel: 'Theme',
    localeLabel: 'Language',
    features: [
      { title: 'App Router + i18n', body: 'Dynamic locale segment with middleware redirect to default locale.' },
      { title: 'RTL aware UI', body: 'Direction and fonts adapt automatically when you switch to Arabic.' },
      { title: 'Theming', body: 'Light and dark themes via next-themes with smooth transitions.' },
      { title: 'Structure', body: 'Organized app/, components/, lib/, and data/ directories for growth.' }
    ]
  },
  ar: {
    heading: 'مشروع Next.js جاهز للغتين العربية والإنجليزية',
    subheading:
      'تهيئة مسارات /en و /ar مع TailwindCSS ودعم الاتجاه من اليمين لليسار وزر للتبديل بين الوضعين.',
    featuresTitle: 'ما الذي يتضمنه المشروع؟',
    themeLabel: 'الوضع',
    localeLabel: 'اللغة',
    features: [
      { title: 'المسارات متعددة اللغات', body: 'قطاع ديناميكي للغة مع توجيه افتراضي تلقائي.' },
      { title: 'دعم RTL', body: 'الاتجاه والخطوط تتكيف تلقائياً عند التبديل إلى العربية.' },
      { title: 'الوضع الليلي والنهاري', body: 'باستخدام next-themes لتجربة سلسة.' },
      { title: 'هيكل واضح', body: 'مجلدات app/ وcomponents/ وlib/ وdata/ منظمة للتوسع.' }
    ]
  }
};
