<!-- The default layout, with the version of the Zilloscope base in the navigation bar and a banner on the pages not
     yet translated (frontmatter "untranslated: true": the page holds the other language's text). The page's guide
     sets its LED colour (style.css): cyan for the user guide, magenta for the developer guide. -->
<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';

import { languageOf, pagePath } from '../language';

const { frontmatter, page, theme } = useData();
const path = computed(() => pagePath(page.value.relativePath));
const french = computed(() => languageOf(path.value) === 'fr');
const guide = computed(() => {
  const own = path.value.replace(/^fr(\/|$)/, '');
  return own.startsWith('user/') ? 'zs-guide-user' : own.startsWith('dev/') ? 'zs-guide-dev' : 'zs-guide-none';
});
</script>

<template>
  <div class="zs-theme" :class="guide">
  <DefaultTheme.Layout>
    <template #nav-bar-content-after>
      <span class="zs-version" :title="french ? 'Version du socle Zilloscope' : 'Version of the Zilloscope base'">
        {{ theme.version }}
      </span>
    </template>
    <template #doc-before>
      <div v-if="frontmatter.untranslated" class="zs-untranslated">
        <template v-if="french">
          Cette page n’est pas encore traduite en français : elle est montrée en anglais.
        </template>
        <template v-else>
          This page is not translated into English yet: it is shown in French.
        </template>
      </div>
    </template>
  </DefaultTheme.Layout>
  </div>
</template>
