/* The pages of the table of contents (toc.ts) not written yet: an "under construction" page for each, in both
   languages, written into _stubs/ (not committed) when the configuration loads, and served at the page's own address
   (config.ts, rewrites). A page written for real (dev/start/install.md, fr/dev/start/install.md) replaces its stub. */
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

import { allPages, GUIDES } from './toc';

export const STUBS = '_stubs';

const LANGUAGES = [{ lang: 'en' as const, prefix: '' }, { lang: 'fr' as const, prefix: 'fr/' }];

/* The address of a page path of the table, without the base: "dev/start/install" -> "/dev/start/install",
   "user/projects/index" -> "/user/projects/" */
export function link(path: string, prefix: string): string {
  return `/${prefix}${path.replace(/(^|\/)index$/, '$1')}`;
}

/* Whether the page has been written, in that language */
export function written(root: string, path: string, prefix: string): boolean {
  return existsSync(join(root, `${prefix}${path}.md`));
}

/* Writes the stubs again (removed first: a page dropped from the table loses its stub); returns how many */
export function writeStubs(root: string): number {
  const dir = join(root, STUBS);
  rmSync(dir, { recursive: true, force: true });
  let count = 0;
  for (const { page, section, group } of allPages()) {
    for (const { lang, prefix } of LANGUAGES) {
      if (written(root, page.path, prefix)) continue;
      const file = join(dir, `${prefix}${page.path}.md`);
      mkdirSync(dirname(file), { recursive: true });
      const front = {
        title: page.title[lang],
        construction: {
          guide: GUIDES[section.guide].title[lang],
          section: section.title[lang],
          group: group?.[lang] ?? null,
          about: page.about[lang],
          toSort: Boolean(page.toSort || section.toSort),
          planned: page.planned?.[lang] ?? [],
        },
      };
      // JSON is YAML: the frontmatter needs no escaping of its own
      writeFileSync(file, `---\n${JSON.stringify(front, null, 2)}\n---\n\n<ZsConstruction />\n`);
      count++;
    }
  }
  return count;
}
