'use client';

import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { locales, type Locale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';

export function LocaleSwitcher({ label }: { label: string }) {
  const params = useParams();
  const pathname = usePathname();
  const currentLocale = (params?.locale as Locale) ?? 'en';

  const restPath = pathname.replace(/^\/(en|ar)/, '') || '';

  return (
    <div className="flex items-center gap-2 rounded-full border border-slate-200/60 bg-white/60 px-3 py-2 text-sm shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <span className="font-medium text-slate-600 dark:text-slate-300">{label}</span>
      <div className="flex overflow-hidden rounded-full border border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
        {locales.map((locale) => (
          <Link
            key={locale}
            href={`/${locale}${restPath}`}
            className={cn(
              'px-3 py-1 text-xs font-semibold capitalize transition',
              currentLocale === locale
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                : 'text-slate-500 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-700/60'
            )}
            prefetch={false}
          >
            {locale}
          </Link>
        ))}
      </div>
    </div>
  );
}
