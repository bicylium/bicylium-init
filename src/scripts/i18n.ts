import { translations, type Lang } from '../i18n/translations';

const STORAGE_KEY = 'bicylium_lang';

export function getCurrentLang(): Lang {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'tr') return saved;
  return 'tr';
}

export function t(key: string, lang: Lang = getCurrentLang()): string {
  return translations[lang]?.[key] ?? translations.tr[key] ?? key;
}

export function applyTranslations(lang: Lang): void {
  document.documentElement.lang = lang;

  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const value = translations[lang]?.[key];
    if (value) el.textContent = value;
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (!key) return;
    const value = translations[lang]?.[key];
    if (value) el.placeholder = value;
  });

  const flagImg = document.getElementById('current-flag') as HTMLImageElement | null;
  if (flagImg) {
    flagImg.src = lang === 'en' ? '/icons/eng-bayrak.svg' : '/icons/turk-bayrak.svg';
    flagImg.alt = lang.toUpperCase();
  }
}

export function setLang(lang: Lang): void {
  localStorage.setItem(STORAGE_KEY, lang);
  applyTranslations(lang);
  window.dispatchEvent(new CustomEvent('bicylium:langchange', { detail: { lang } }));
}

export function initI18n(): void {
  const lang = getCurrentLang();
  applyTranslations(lang);

  document.querySelectorAll<HTMLElement>('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetLang = btn.getAttribute('data-lang');
      if (targetLang === 'tr' || targetLang === 'en') {
        setLang(targetLang);
        document.getElementById('lang-dropdown')?.setAttribute('hidden', '');
        document.getElementById('lang-toggle')?.setAttribute('aria-expanded', 'false');
      }
    });
  });
}
