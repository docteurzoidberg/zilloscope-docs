/* The default theme, with the language choice kept (language.ts) and the banner of the pages not yet translated */
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import { languageOf, STORAGE_KEY } from '../language';
import Layout from './Layout.vue';
import ZsConstruction from './ZsConstruction.vue';
import ZsGuides from './ZsGuides.vue';
import ZsHome from './ZsHome.vue';
import ZsProjects from './ZsProjects.vue';
import './style.css';

/* A click on a link to the other language (the language menu) is the visitor's choice: kept for the next visits,
   and for the links opened in the other language. */
function keepLanguageChoice(base: string): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a');
    if (!link?.href) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith(base) || !location.pathname.startsWith(base))
      return;
    const target = languageOf(url.pathname.slice(base.length));
    if (target === languageOf(location.pathname.slice(base.length))) return;
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // private browsing: the choice lasts for this page only
    }
  }, true);
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, siteData }) {
    app.component('ZsHome', ZsHome);
    app.component('ZsConstruction', ZsConstruction);
    app.component('ZsGuides', ZsGuides);
    app.component('ZsProjects', ZsProjects);
    if (typeof window !== 'undefined') keepLanguageChoice(siteData.value.base);
  },
} satisfies Theme;
