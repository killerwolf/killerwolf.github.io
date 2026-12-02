// Two locales: English at the root, French under /fr/. Each component keeps its own copy
// for both languages next to its markup and picks one with `pick`.
export type Lang = 'en' | 'fr';
export const LANGS: Lang[] = ['en', 'fr'];

export const getLang = (locale: string | undefined): Lang => (locale === 'fr' ? 'fr' : 'en');

/** Path of `path` (written as the English path, e.g. '/privacy/') in `lang`. */
export const localePath = (lang: Lang, path = '/'): string => (lang === 'fr' ? `/fr${path}` : path);

/** English path of the current page, whatever its locale. */
export const basePath = (pathname: string): string => {
  const p = pathname.replace(/^\/fr(?=\/|$)/, '') || '/';
  return p.endsWith('/') ? p : `${p}/`;
};

export const pick = <T>(lang: Lang, copy: Record<Lang, T>): T => copy[lang];
