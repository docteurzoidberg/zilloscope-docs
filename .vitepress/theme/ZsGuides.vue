<!-- The page that sends a visitor to one of the two guides (guides.md, fr/guides.md): one card per guide, in its
     LED colour (style.css), with whom it is for, what it covers and a button to open it. Its texts are in the page's
     frontmatter ("guides"). -->
<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

interface GuideCard {
  guide: 'user' | 'dev';
  title: string;
  who: string;
  points: string[];
  note?: string;
  action: { text: string; link: string };
}

const { frontmatter } = useData();
const page = computed(() => frontmatter.value.guides as { title: string; text: string; cards: GuideCard[] });
</script>

<template>
  <div class="zs-guides">
    <h1>{{ page.title }}</h1>
    <p class="zs-guides-lead">{{ page.text }}</p>
    <div class="zs-guides-cards">
      <section v-for="card in page.cards" :key="card.guide" class="zs-guides-card" :class="`zs-guide-${card.guide}`">
        <h2>{{ card.title }}</h2>
        <p class="zs-guides-who">{{ card.who }}</p>
        <ul>
          <li v-for="point in card.points" :key="point">{{ point }}</li>
        </ul>
        <p v-if="card.note" class="zs-guides-note">{{ card.note }}</p>
        <a class="zs-guides-button" :href="withBase(card.action.link)">
          {{ card.action.text }}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </section>
    </div>
  </div>
</template>

<style scoped>
.zs-guides { max-width: 1040px; margin: 0 auto; padding: 48px 24px 64px; }
/* The headings of the guides' pages (style.css, .vp-doc h1 and h2), in each card's guide colour */
.zs-guides h1 {
  margin: 0;
  font-family: var(--zs-font-pixel);
  font-size: 40px;
  font-weight: 400;
  line-height: 48px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.zs-guides-lead { max-width: 680px; margin: 16px 0 40px; font-size: 18px; line-height: 28px; color: var(--vp-c-text-2); }

.zs-guides-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px; }

.zs-guides-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  border: 1px solid var(--vp-c-divider);
  border-top: 4px solid var(--zs-led);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}
.zs-guides-card h2 {
  margin: 0;
  padding: 0;
  border: 0;
  font-family: var(--zs-font-pixel);
  font-size: 24px;
  font-weight: 400;
  line-height: 32px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
}
.dark .zs-guides h1,
.dark .zs-guides-card h2 { text-shadow: 0 0 18px var(--vp-c-brand-soft), 0 0 2px var(--vp-c-brand-soft); }
.zs-guides-who { margin: 12px 0 0; font-size: 16px; line-height: 26px; font-weight: 600; color: var(--vp-c-text-1); }
.zs-guides-card ul { flex: 1; margin: 16px 0 0; padding-left: 1.2em; list-style: disc; }
.zs-guides-card li { margin: 6px 0; line-height: 24px; color: var(--vp-c-text-2); }
.zs-guides-note { margin: 16px 0 0; font-size: 14px; color: var(--vp-c-text-3); }

.zs-guides-button {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  margin-top: 24px;
  padding: 0 22px;
  border-radius: 8px;
  background: var(--vp-c-brand-1);
  color: var(--vp-c-bg);
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background 0.2s;
}
.zs-guides-button:hover { background: var(--vp-c-brand-2); }
</style>
