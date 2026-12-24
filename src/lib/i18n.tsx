import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGES, MESSAGES, isLangCode, type LangCode } from './locales';
import type { MessageKey } from './locales/en';

const STORAGE_KEY = 'afrisport.lang';

type I18n = {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: (key: MessageKey) => string;
  /** Locale-aware formatting (PRD §6). */
  formatNumber: (n: number, opts?: Intl.NumberFormatOptions) => string;
  formatDate: (d: Date | string | number, opts?: Intl.DateTimeFormatOptions) => string;
  formatCurrency: (n: number, currency: string) => string;
};

const Ctx = createContext<I18n | null>(null);

/** Saved choice, else browser language if supported, else English. */
export function detectLang(saved: string | null, browser: readonly string[]): LangCode {
  if (isLangCode(saved)) return saved;
  for (const b of browser) {
    const base = b.toLowerCase().split('-')[0];
    if (isLangCode(base)) return base;
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() =>
    detectLang(window.localStorage.getItem(STORAGE_KEY), navigator.languages ?? [navigator.language]),
  );
  const meta = LANGUAGES.find((l) => l.code === lang)!;

  // Keep <html lang dir> in step so screen readers, fonts and layout mirror correctly.
  useEffect(() => {
    document.documentElement.lang = meta.bcp47;
    document.documentElement.dir = meta.dir;
  }, [meta]);

  const setLang = useCallback((code: LangCode) => {
    window.localStorage.setItem(STORAGE_KEY, code);
    setLangState(code);
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key) => MESSAGES[lang][key] ?? MESSAGES.en[key],
      formatNumber: (n, opts) => new Intl.NumberFormat(meta.bcp47, opts).format(n),
      formatDate: (d, opts) => new Intl.DateTimeFormat(meta.bcp47, opts ?? { dateStyle: 'medium' }).format(new Date(d)),
      formatCurrency: (n, currency) => new Intl.NumberFormat(meta.bcp47, { style: 'currency', currency }).format(n),
    }),
    [lang, setLang, meta],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useI18n(): I18n {
  const v = useContext(Ctx);
  if (!v) throw new Error('useI18n must be used inside <LanguageProvider>');
  return v;
}
