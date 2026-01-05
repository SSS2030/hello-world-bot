import Link from 'next/link';
import { LocaleSwitcher } from '@/components/locale-switcher';
import { ThemeToggle } from '@/components/theme-toggle';
import { type Locale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';

type HeaderProps = {
  locale: Locale;
  messages: {
    themeLabel: string;
    localeLabel: string;
  };
};

export function SiteHeader({ locale, messages }: HeaderProps) {
  return (
    <header
      className={cn(
        'sticky top-0 z-10 border-b border-slate-200/80 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:border-slate-800/80 dark:bg-slate-950/70'
      )}
    >
      <div className="container flex flex-wrap items-center justify-between gap-4 py-4">
        <Link href={`/${locale}`} className="flex items-center gap-3 font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow">
            {locale === 'ar' ? 'ع' : 'N'}
          </span>
          <div className="leading-tight">
            <div className="text-sm text-slate-500 dark:text-slate-300">Next.js Starter</div>
            <div className="text-base text-slate-900 dark:text-slate-50">i18n + RTL</div>
          </div>
        </Link>
        <div className="flex flex-1 flex-wrap items-center justify-end gap-3">
          <LocaleSwitcher label={messages.localeLabel} />
          <ThemeToggle label={messages.themeLabel} />
        </div>
      </div>
    </header>
  );
}
