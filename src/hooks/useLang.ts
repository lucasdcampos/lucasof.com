import { createContext, useContext } from 'react';

export type Lang = 'en' | 'pt';

// Holds only an explicit choice. Without one, the site follows the browser language.
export const STORAGE_KEY = 'site-lang';

export function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') return saved;
  } catch {
    // Storage blocked.
  }
  return navigator.language.toLowerCase().startsWith('pt') ? 'pt' : 'en';
}

export interface LangContextValue {
  lang: Lang;
  toggleLang: () => void;
}

export const LangContext = createContext<LangContextValue>({ lang: 'en', toggleLang: () => {} });

export function useLang() {
  return useContext(LangContext);
}

/** Picks the text for the current language. */
export function useT() {
  const { lang } = useLang();
  return <T,>(en: T, pt: T): T => (lang === 'pt' ? pt : en);
}

export const localeOf = (lang: Lang) => (lang === 'pt' ? 'pt-BR' : 'en-US');
