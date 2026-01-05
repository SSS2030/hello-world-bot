import './globals.css';

import { SiteHeader } from '@/components/site-header';
import { ThemeProvider } from '@/components/theme-provider';
import { inter, notoNaskhArabic } from '@/lib/fonts';
import { defaultLocale, isRTL, locales, type Locale } from '@/lib/i18n/config';
import { cn } from '@/lib/utils';
import { messages } from '@/data/messages';
import type { Metadata } from 'next';

type Props = {
  children: React.ReactNode;
  params: { locale: Locale };
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export function generateMetadata({ params }: Props): Metadata {
  const locale = params.locale ?? defaultLocale;
  const content = messages[locale];

  return {
    title: content.heading,
    description: content.subheading
  };
}

export default function LocaleLayout({ children, params }: Props) {
  const locale = params.locale ?? defaultLocale;
  const dir = isRTL(locale) ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={dir} className={cn(inter.variable, notoNaskhArabic.variable)}>
      <body className={dir === 'rtl' ? 'font-arabic' : 'font-sans'}>
        <ThemeProvider defaultTheme="system" enableSystem attribute="class">
          <SiteHeader locale={locale} messages={messages[locale]} />
          <main className="container py-10">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
