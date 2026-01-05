import { messages } from '@/data/messages';
import { type Locale, defaultLocale } from '@/lib/i18n/config';

type Props = {
  params: { locale: Locale };
};

export default function HomePage({ params }: Props) {
  const locale = params.locale ?? defaultLocale;
  const content = messages[locale];

  return (
    <div className="space-y-12">
      <section className="grid gap-8 rounded-3xl bg-gradient-to-br from-blue-500/10 via-white to-indigo-500/10 p-10 shadow-sm dark:from-slate-900 dark:via-slate-950 dark:to-indigo-950/40">
        <div className="space-y-4">
          <p className="text-sm uppercase tracking-[0.28em] text-blue-600 dark:text-blue-300">
            {locale === 'ar' ? 'ابدأ الآن' : 'Kickstart'}
          </p>
          <h1 className="max-w-3xl text-balance text-3xl font-bold leading-tight text-slate-900 dark:text-slate-50 sm:text-4xl lg:text-5xl">
            {content.heading}
          </h1>
          <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-300">{content.subheading}</p>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://nextjs.org/docs"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:-translate-y-0.5 hover:shadow-blue-500/50"
            >
              {locale === 'ar' ? 'دليل Next.js' : 'Next.js Docs'}
            </a>
            <a
              href="https://tailwindcss.com/docs"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow dark:border-slate-700 dark:bg-slate-900 dark:text-slate-50"
            >
              TailwindCSS
            </a>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.features.map((feature) => (
            <div key={feature.title} className="card">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
                {feature.title}
              </h3>
              <p className="muted mt-2">{feature.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
