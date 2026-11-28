<!-- An "under construction" page: a page of the table of contents (toc.ts) not written yet, made by stubs.ts. It
     shows what the page will cover, and whether it is still to be kept or dropped. -->
<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

const { frontmatter, lang } = useData();
const page = computed(() => frontmatter.value.construction as
  { guide: string; section: string; group: string | null; about: string; toSort: boolean;
    planned?: string[] });
const french = computed(() => lang.value.startsWith('fr'));
</script>

<template>
  <div class="zs-construction">
    <p class="zs-construction-where">{{ page.guide }} · {{ page.section }}<template v-if="page.group"> · {{ page.group }}</template></p>
    <h1>{{ frontmatter.title }}</h1>
    <div class="zs-construction-screen" aria-hidden="true">
      <img :src="withBase('/media/megazillo/screens/ota.webp')" alt="">
    </div>
    <p class="zs-construction-badge">{{ french ? 'EN CONSTRUCTION' : 'UNDER CONSTRUCTION' }}</p>
    <p class="zs-construction-lead">{{ french ? 'Cette page n’est pas encore écrite. Elle couvrira :'
      : 'This page is not written yet. It will cover:' }}</p>
    <p class="zs-construction-about">{{ page.about }}</p>
    <template v-if="page.planned?.length">
      <p class="zs-construction-lead zs-construction-planned-lead">{{ french ? 'Ce qui sera ajouté :' : 'What will be added:' }}</p>
      <ul class="zs-construction-planned">
        <li v-for="item in page.planned" :key="item">{{ item }}</li>
      </ul>
    </template>
    <p v-if="page.toSort" class="zs-construction-sort">
      {{ french ? 'À trier : cette page, ou sa section, n’est pas encore retenue dans la documentation.'
        : 'To sort: this page, or its section, is not settled in the documentation yet.' }}
    </p>
  </div>
</template>

<style scoped>
.zs-construction { max-width: 720px; }
.zs-construction-where { margin: 0; font-size: 14px; color: var(--vp-c-text-2); }
.zs-construction h1 { margin: 6px 0 24px; }

.zs-construction-screen {
  padding: 12px;
  border-radius: 14px;
  background: linear-gradient(180deg, #26282d 0%, #131417 100%);
  box-shadow: 0 1px 0 #44474f inset, 0 16px 32px rgba(0, 0, 0, 0.25);
}

.zs-construction-screen img { display: block; width: 100%; aspect-ratio: 3 / 1; border-radius: 4px; }

.zs-construction-badge {
  margin: 28px 0 8px;
  font-family: var(--zs-font-pixel);
  font-size: 24px;
  letter-spacing: 0.06em;
  color: var(--vp-c-brand-1);
}

.zs-construction-lead { margin: 0; color: var(--vp-c-text-2); }
.zs-construction-about { margin: 8px 0 0; font-size: 17px; line-height: 27px; }
.zs-construction-planned-lead { margin-top: 24px; }
.zs-construction-planned { margin: 8px 0 0; padding-left: 1.25em; }
.zs-construction-planned li { margin: 6px 0; line-height: 24px; }

.zs-construction-sort {
  margin-top: 24px;
  padding: 12px 16px;
  border-left: 4px solid var(--vp-c-warning-1);
  border-radius: 8px;
  background: var(--vp-c-warning-soft);
  font-size: 14px;
}
</style>
