/* Languages of the site: English at the root, French under /fr/, every page in both (scripts/check-languages.mjs).
   Shared by the configuration (head script, hreflang links) and the theme (choice of the language menu).

   Without a choice, the browser's languages decide (French when it comes before English); a choice made in the
   language menu is kept (localStorage) and wins over the browser, also for a link opened in the other language.
   The site is static: all of it happens in the browser, before the first paint. */

export const STORAGE_KEY = 'zilloscope-docs-language';

export type Language = 'en' | 'fr';

export const LANGUAGES: Record<Language, { label: string; prefix: string }> = {
  en: { label: 'English', prefix: '' },
  fr: { label: 'Français', prefix: 'fr/' },
};

/* The address of a source page, without the base: "index.md" -> "", "guide/x.md" -> "guide/x",
   "fr/guide/index.md" -> "fr/guide/" */
export function pagePath(relativePath: string): string {
  return relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '');
}

export function languageOf(path: string): Language {
  return path === 'fr' || path.startsWith('fr/') ? 'fr' : 'en';
}

/* The same page in the other language */
export function twinPath(path: string): string {
  return languageOf(path) === 'fr' ? path.replace(/^fr\/?/, '') : `fr/${path}`;
}

/* The inline script of every page's head. Plain ES5, no import: it runs before the page is rendered. */
export function languageScript(base: string): string {
  return `(function () {
  var base = ${JSON.stringify(base)}, path = location.pathname;
  if (path.indexOf(base) !== 0) return;
  var rest = path.slice(base.length), current = rest === 'fr' || rest.indexOf('fr/') === 0 ? 'fr' : 'en';
  var wanted = null;
  try { wanted = localStorage.getItem(${JSON.stringify(STORAGE_KEY)}); } catch (e) {}
  if (wanted !== 'en' && wanted !== 'fr') {
    wanted = 'en';
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var tag = String(list[i]).toLowerCase();
      if (tag.indexOf('fr') === 0) { wanted = 'fr'; break; }
      if (tag.indexOf('en') === 0) break;
    }
  }
  if (wanted === current) return;
  var target = wanted === 'fr' ? 'fr/' + rest : rest.replace(/^fr\\/?/, '');
  location.replace(base + target + location.search + location.hash);
})();`;
}
