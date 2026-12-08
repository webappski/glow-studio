import { messages, type Messages } from '~/locales';

export const LOCALES = ['pl', 'en', 'de', 'fr', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_NAMES: Record<Locale, string> = {
  pl: 'Polski',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ru: 'Русский',
};

const STORAGE_KEY = 'glow-studio-lang';

// First supported language among tags like "pl-PL", "DE", "en-US;q=0.8".
function pickLocale(tags: readonly (string | null | undefined)[]): Locale | undefined {
  for (const tag of tags) {
    const code = tag?.split(/[-_;]/)[0].trim().toLowerCase();
    if (LOCALES.includes(code as Locale)) return code as Locale;
  }
}

export function useLocale() {
  // Server render: ?lang, then Accept-Language, then English (prerender has no header).
  const locale = useState<Locale>('locale', () => {
    const header = useRequestHeaders(['accept-language'])['accept-language'] ?? '';
    return pickLocale([useRequestURL().searchParams.get('lang'), ...header.split(',')]) ?? 'en';
  });

  const m = computed<Messages>(() => messages[locale.value]);

  // Switcher click: remember the choice; keep ?lang in step so a reload does not undo it.
  function setLocale(next: Locale) {
    locale.value = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', next);
      history.replaceState(history.state, '', url);
    }
  }

  return { locale, m, setLocale };
}

// Client, after hydration: ?lang, then the visitor's saved choice, then the browser languages.
export function detectClientLocale(): Locale {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {}
  return (
    pickLocale([new URLSearchParams(window.location.search).get('lang')]) ??
    pickLocale([saved]) ??
    pickLocale(navigator.languages?.length ? navigator.languages : [navigator.language]) ??
    'en'
  );
}
