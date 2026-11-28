#!/usr/bin/env node
/* Checks that illustrations/MAP.md matches the site:
   - every image of public/media has a row, and every row an image;
   - every image a page or the theme shows exists, and the "Used in" cell of its row lists exactly the pages that
     show it (English paths, the French twin included; `index` for the home page, `_stubs` for the pages under
     construction);
   - every page with inline diagrams (<svg class="zs-diagram">) has a row with their number, the same in both
     languages;
   - every visual of the home page (`visual:` of index.md) has a `ZsVisual:<kind>` row.
   Usage: node scripts/check-illustrations.mjs (exit code 1 and the differences if the map is out of date). */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const MAP = join(ROOT, 'illustrations/MAP.md');
const SKIPPED = new Set(['.vitepress', 'node_modules', 'public', 'scripts', 'illustrations', '_stubs', 'plans', '.git']);
const NOT_PAGES = /^(README|CLAUDE.*)\.md$/;
/* Theme components, and the page that shows them */
const COMPONENTS = { 'ZsHome.vue': 'index', 'ZsVisual.vue': 'index', 'ZsConstruction.vue': '_stubs' };
const MEDIA_DIRS = 'effects|screens|notifications|views|home|scenarios';

const problems = [];
const posix = (path) => path.split(sep).join('/');

function walk(dir, keep, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!SKIPPED.has(entry.name) || dir !== ROOT) walk(join(dir, entry.name), keep, out);
    } else if (keep(entry.name)) out.push(join(dir, entry.name));
  }
  return out;
}

/* The images of public/media, by key (path without extension) */
const files = new Set(walk(join(ROOT, 'public/media'), (name) => /\.(webp|png)$/.test(name))
  .map((file) => posix(relative(join(ROOT, 'public/media'), file)).replace(/\.(webp|png)$/, '')));

/* Pages: key = English path without .md ('index' for the home page) */
const pages = walk(ROOT, (name) => name.endsWith('.md') && !NOT_PAGES.test(name))
  .map((file) => posix(relative(ROOT, file)));
const pageKey = (path) => path.replace(/^fr\//, '').replace(/\.md$/, '');

const used = new Map();  // image key -> set of page keys
const use = (image, page, where) => {
  if (!files.has(image)) problems.push(`${where}: shows ${image}, which is not in public/media`);
  if (!used.has(image)) used.set(image, new Set());
  used.get(image).add(page);
};
const diagrams = new Map();  // page key -> { en, fr }
for (const path of pages) {
  const text = readFileSync(join(ROOT, path), 'utf8');
  for (const m of text.matchAll(/\/media\/([\w/-]+)\.(?:webp|png)/g)) use(m[1], pageKey(path), path);
  const count = (text.match(/<svg class="zs-diagram"/g) || []).length;
  if (count) {
    const entry = diagrams.get(pageKey(path)) ?? {};
    entry[path.startsWith('fr/') ? 'fr' : 'en'] = count;
    diagrams.set(pageKey(path), entry);
  }
}
for (const [component, page] of Object.entries(COMPONENTS)) {
  const text = readFileSync(join(ROOT, '.vitepress/theme', component), 'utf8');
  const where = `.vitepress/theme/${component}`;
  for (const m of text.matchAll(new RegExp(`'((?:${MEDIA_DIRS})/[\\w-]+)'`, 'g'))) use(`megazillo/${m[1]}`, page, where);
  for (const m of text.matchAll(/\/media\/([\w/-]+)\.(?:webp|png)/g)) if (!m[1].includes('$')) use(m[1], page, where);
  for (const m of text.matchAll(/media\('([\w/-]+)', '(\w+)'\)/g)) use(`${m[2]}/${m[1]}`, page, where);
}

/* The map's rows: first cell a `key` */
const rows = new Map();
for (const line of readFileSync(MAP, 'utf8').split('\n')) {
  const cells = line.split('|').slice(1, -1).map((cell) => cell.trim());
  const key = cells[0]?.match(/^`([^`]+)`$/)?.[1];
  if (key) rows.set(key, cells);
}
const listed = (cell) => new Set([...cell.matchAll(/`([^`]+)`/g)].map((m) => m[1]));
const show = (set) => (set.size ? [...set].sort().map((key) => `\`${key}\``).join(', ') : '—');

for (const image of files) {
  const row = rows.get(image);
  if (!row) { problems.push(`MAP.md: no row for ${image}; used in: ${show(used.get(image) ?? new Set())}`); continue; }
  const expected = used.get(image) ?? new Set();
  const written = listed(row[2] ?? '');
  const same = expected.size === written.size && [...expected].every((page) => written.has(page));
  if (!same) problems.push(`MAP.md: ${image}: "Used in" should be ${show(expected)} (is ${show(written)})`);
}
for (const [key, row] of rows) {
  const isImage = /^(megazillo|zillominee|home-assistant)\//.test(key) || files.has(key);
  if (isImage && !files.has(key)) problems.push(`MAP.md: ${key} has a row but no image in public/media`);
}

for (const [page, { en, fr }] of diagrams) {
  if (en !== undefined && fr !== undefined && en !== fr)
    problems.push(`${page}: ${en} diagram(s) in English, ${fr} in French`);
  const count = en ?? fr;
  const row = rows.get(page);
  if (!row) problems.push(`MAP.md: no row for the diagrams of ${page} (${count})`);
  else if (Number(row[1]) !== count) problems.push(`MAP.md: ${page} has ${count} diagram(s), the map says ${row[1]}`);
}
for (const [key, row] of rows) {
  if (/^(user|dev)\//.test(key) && /^\d+$/.test(row[1] ?? '') && !diagrams.has(key))
    problems.push(`MAP.md: ${key} has no diagram any more`);
}

const visuals = new Set(['output']);  // shown beside the editor, not named in index.md
for (const index of ['index.md', 'fr/index.md']) {
  if (!existsSync(join(ROOT, index))) continue;
  for (const m of readFileSync(join(ROOT, index), 'utf8').matchAll(/visual: (\w+)/g)) visuals.add(m[1]);
}
for (const kind of visuals) if (!rows.has(`ZsVisual:${kind}`)) problems.push(`MAP.md: no row for ZsVisual:${kind}`);
for (const key of rows.keys()) {
  const kind = key.match(/^ZsVisual:(\w+)$/)?.[1];
  if (kind && !visuals.has(kind)) problems.push(`MAP.md: ZsVisual:${kind} is no longer on the home page`);
}

if (problems.length) {
  for (const problem of problems) console.log(problem);
  console.log(`${problems.length} problem(s): update illustrations/MAP.md`);
  process.exit(1);
}
console.log(`illustration map: ${files.size} images, ${diagrams.size} pages with diagrams, ${visuals.size} home visuals`);
