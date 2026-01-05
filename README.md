# Next.js i18n Starter

هذا المشروع يهيئ بيئة Next.js مع TailwindCSS ودعم المسارات متعددة اللغات `/en` و`/ar` مع اتجاه RTL وخيار التبديل بين الوضع الليلي والنهاري.

## التثبيت والتشغيل

1. قم بتثبيت الحزم:

   ```bash
   npm install
   ```

2. شغّل بيئة التطوير:

   ```bash
   npm run dev
   ```

## ما الذي تم تجهيزه؟

- **i18n**: مسار جذري ديناميكي `[locale]` مع Middleware لإعادة التوجيه إلى اللغة الافتراضية `en`.
- **RTL**: ضبط خاصية `dir` والخط العربي الافتراضي عند اختيار العربية.
- **TailwindCSS**: تم تهيئة `tailwind.config.ts` و`globals.css` مع عناصر تصميم أساسية.
- **Theming**: باستخدام `next-themes` لدعم الوضعين الليلي والنهاري.
- **هيكل المجلدات**: مجلدات `app/`, `components/`, `lib/`, `data/` منظمة للنمو.

## lint & format

- `npm run lint` لتشغيل ESLint.
- التنسيق عبر Prettier (تم ضبطه مع ESLint).
