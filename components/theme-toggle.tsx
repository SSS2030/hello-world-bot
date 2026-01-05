'use client';

import { useTheme } from 'next-themes';
import { useMemo } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

type ThemeChoice = 'light' | 'dark';

const choices: { value: ThemeChoice; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' }
];

export function ThemeToggle({ label }: { label: string }) {
  const { theme, setTheme } = useTheme();

  const active = useMemo<ThemeChoice>(() => (theme === 'dark' ? 'dark' : 'light'), [theme]);

  return (
    <div className="flex items-center gap-3 rounded-full border border-slate-200/60 bg-white/60 px-3 py-2 text-sm shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80">
      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300" aria-hidden>
        {active === 'light' ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
        <span className="font-medium">{label}</span>
      </div>
      <div className="flex overflow-hidden rounded-full border border-slate-100 bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
        {choices.map((choice) => (
          <button
            key={choice.value}
            type="button"
            onClick={() => setTheme(choice.value)}
            className={cn(
              'flex items-center gap-1 px-3 py-1 text-xs font-semibold transition',
              active === choice.value
                ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-700 dark:text-slate-50'
                : 'text-slate-500 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-slate-700/60'
            )}
          >
            {choice.value === 'light' ? (
              <SunIcon className="h-4 w-4" aria-hidden />
            ) : (
              <MoonIcon className="h-4 w-4" aria-hidden />
            )}
            <span>{choice.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
