/* Keeps the two languages of the site together: every page has its twin (guide/x.md and fr/guide/x.md), and no page
   changed without the other since the pair was last accepted.

   npm run check                          # check every pair; exit code 1 on a problem
   npm run languages:accept               # accept every pair whose two pages changed (translated together)
   npm run languages:accept -- guide/x.md # accept these pairs, even when only one page changed (a typo fixed)

   The accepted state is .vitepress/translations.json: the digest of both pages of each pair, line endings ignored.
   A page waiting for its translation holds the other language's text with "untranslated: true" in its frontmatter
   (theme/Layout.vue shows a banner); it is accepted like any other. */
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST = join(ROOT, '.vitepress/translations.json');
const SKIPPED = new Set(['.vitepress', 'node_modules', 'public', 'scripts', 'illustrations', '_stubs', 'plans']);
/* Files that are not pages of the site (the same as srcExclude in .vitepress/config.ts) */
const NOT_PAGES = /^(README|CLAUDE.*)\.md$/;

/* The English page names: every .md of the site, French tree folded onto the English one */
function pages() {
  const found = new Set();
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith('.') && entry.isDirectory()) continue;
      const path = join(dir, entry.name);
      const name = relative(ROOT, path).split(sep).join('/');
      if (entry.isDirectory()) {
        if (!SKIPPED.has(name)) walk(path);
      } else if (entry.name.endsWith('.md') && !NOT_PAGES.test(entry.name)) {
        found.add(name.startsWith('fr/') ? name.slice(3) : name);
      }
    }
  };
  walk(ROOT);
  return [...found].sort();
}

function digest(file) {
  if (!existsSync(file)) return null;
  const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  return createHash('sha256').update(text).digest('hex').slice(0, 16);
}

const args = process.argv.slice(2);
const accepting = args[0] === '--accept';
const named = new Set(accepting ? args.slice(1) : []);
for (const page of named) if (!pages().includes(page)) throw new Error(`${page}: no such page (give the English name)`);

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const next = {};
const problems = [];
let accepted = 0;
for (const page of pages()) {
  const now = { en: digest(join(ROOT, page)), fr: digest(join(ROOT, 'fr', page)) };
  const was = manifest[page];
  if (!now.en || !now.fr) {
    problems.push(`${page}: ${now.en ? `fr/${page}` : page} is missing`);
    if (was) next[page] = was;
    continue;
  }
  const changed = { en: !was || was.en !== now.en, fr: !was || was.fr !== now.fr };
  const both = changed.en && changed.fr;
  if (!changed.en && !changed.fr) {
    next[page] = was;
  } else if (accepting && (named.has(page) || (named.size === 0 && both))) {
    next[page] = now;
    accepted++;
  } else {
    if (was) next[page] = was;
    if (!was) problems.push(`${page}: new pair, not accepted yet (npm run languages:accept)`);
    else if (both) problems.push(`${page}: both pages changed, not accepted yet (npm run languages:accept)`);
    else {
      const [own, other] = changed.en ? [page, `fr/${page}`] : [`fr/${page}`, page];
      problems.push(`${page}: ${own} changed without ${other} (translate it, or accept a change that needs none: ` +
        `npm run languages:accept -- ${page})`);
    }
  }
}
const gone = Object.keys(manifest).filter((page) => !pages().includes(page));
if (accepting) {
  writeFileSync(MANIFEST, `${JSON.stringify(next, null, 2)}\n`);
  console.log(`${accepted} pair(s) accepted${gone.length ? `, ${gone.length} removed: ${gone.join(', ')}` : ''}`);
} else if (gone.length) {
  problems.push(...gone.map((page) => `${page}: accepted but both pages are gone (npm run languages:accept)`));
}
for (const problem of problems) console.log(problem);
if (!accepting) console.log(problems.length ? `${problems.length} problem(s)` : `${pages().length} page pair(s) in step`);
process.exit(problems.length ? 1 : 0);
