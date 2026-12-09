<!-- The list of the projects (user/projects/index.md and its French twin): one card per display, with its animated
     image on a dark screen, its name, size, hardware and creator, and a link to its page. The cards are in the page's
     frontmatter ("projects"). -->
<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

interface ProjectCard {
  name: string;
  link: string;
  image: string;
  alt: string;
  text: string;
  facts: { label: string; value: string }[];
}

const { frontmatter } = useData();
const projects = computed(() => (frontmatter.value.projects ?? []) as ProjectCard[]);

/* A size or a count is not cut at the end of a line: "64 × 32", "12 288" */
const unbroken = (text: string) => text.replace(/(\d) (?=[×\d])/g, '$1\u00a0').replace(/× (?=\d)/g, '×\u00a0');
</script>

<template>
  <div class="zs-projects">
    <a v-for="project in projects" :key="project.link" class="zs-projects-card" :href="withBase(project.link)">
      <div class="zs-projects-screen">
        <img :src="withBase(project.image)" :alt="project.alt" loading="lazy" />
      </div>
      <div class="zs-projects-body">
        <h2 class="zs-projects-name">{{ project.name }}</h2>
        <p class="zs-projects-text">{{ project.text }}</p>
        <dl>
          <template v-for="fact in project.facts" :key="fact.label">
            <dt>{{ fact.label }}</dt>
            <dd>{{ unbroken(fact.value) }}</dd>
          </template>
        </dl>
      </div>
    </a>
  </div>
</template>

<style scoped>
.zs-projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin: 24px 0; }

.zs-projects-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-top: 4px solid var(--zs-led);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: inherit;
  text-decoration: none !important;
  transition: border-color 0.2s, transform 0.2s;
}
.zs-projects-card:hover { border-color: var(--zs-led); transform: translateY(-2px); }

/* The display's own pixels, on black whatever the mode, scaled without blur */
.zs-projects-screen {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 176px;
  padding: 16px;
  background: #000;
}
.zs-projects-screen img { max-width: 100%; max-height: 100%; image-rendering: pixelated; }

.zs-projects-body { padding: 20px 24px 24px; }
.vp-doc .zs-projects-name {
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
.dark .vp-doc .zs-projects-name { text-shadow: 0 0 18px var(--vp-c-brand-soft), 0 0 2px var(--vp-c-brand-soft); }
.vp-doc .zs-projects-text { margin: 8px 0 0; line-height: 24px; color: var(--vp-c-text-2); }

.zs-projects-body dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 4px 16px;
  margin: 16px 0 0;
  font-size: 14px;
  line-height: 22px;
}
.zs-projects-body dt { font-weight: 600; color: var(--vp-c-text-1); }
.zs-projects-body dd { margin: 0; color: var(--vp-c-text-2); }
</style>
