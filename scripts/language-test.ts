/* Test of the head script that picks the language (.vitepress/language.ts), with a fake browser: npm test */
import { languageScript } from '../.vitepress/language.ts';
const cases: [string, string | null, string[], string | null][] = [
  // path, stored, browser languages, expected redirect
  ['/z/guide/x', null, ['fr-FR', 'en'], '/z/fr/guide/x'],
  ['/z/guide/x', null, ['en-US', 'fr'], null],
  ['/z/guide/x', null, ['de-DE'], null],
  ['/z/fr/guide/x', null, ['de-DE'], '/z/guide/x'],
  ['/z/', null, ['fr'], '/z/fr/'],
  ['/z/fr/', 'fr', ['en'], null],
  ['/z/fr/', 'en', ['fr'], '/z/'],
  ['/z/guide/x', 'fr', ['en'], '/z/fr/guide/x'],
  ['/z/fr/guide/x', 'en', ['fr'], '/z/guide/x'],
];
const script = languageScript('/z/');
let failed = 0;
for (const [path, stored, langs, expected] of cases) {
  let target: string | null = null;
  const location = { pathname: path, search: '', hash: '#h', replace: (u: string) => { target = u; } };
  const localStorage = { getItem: () => stored };
  new Function('location', 'localStorage', 'navigator', script)(location, localStorage, { languages: langs });
  const want = expected && expected + '#h';
  const ok = target === want;
  if (!ok) failed++;
  console.log(ok ? 'ok ' : 'FAIL', path, stored, langs.join(','), '->', target);
}
process.exit(failed ? 1 : 0);
