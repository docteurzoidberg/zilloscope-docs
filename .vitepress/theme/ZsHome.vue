<!-- The home page, three sections a scroll jump apart: a hero whose background is the display itself (recordings of
     Megazillo, public/media) with the gallery of the features, the Home Assistant story, and "build your own" towards
     the documentation. The copy comes from the page's frontmatter (`home:`), so that both languages are kept together
     (scripts/check-languages.mjs); the illustrations are ZsVisual.vue. Parallax and the snap follow the scroll, unless the
     visitor asks for less motion. -->
<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { useData, withBase } from 'vitepress';

import ZsVisual from './ZsVisual.vue';

interface Action { text: string; link: string; kind?: 'primary' | 'secondary' }
interface Step { title: string; text: string; visual?: string; link?: string }
interface Feature { name: string; text: string; visual: string; soon?: string }
interface Home {
  hero: { badges: { label: string; name: string; link: string }[]; title: string; text: string; actions: Action[];
          next: string; features: { title: string; groups: { title: string; items: Feature[] }[] } };
  story: {
    title: string; text: string; actions: Action[];
    automation: { name: string; state: string; when_label: string; when: string; then_label: string; content: string };
    steps: Step[]; next: string;
  };
  build: { title: string; text: string; points: Step[]; action: Action };
}

const { frontmatter, lang } = useData();
const home = computed(() => frontmatter.value.home as Home);
const media = (name: string) => withBase(`/media/megazillo/${name}.webp`);
/* The gallery of the hero: every feature, with the title of its group */
const features = computed(() => home.value.hero.features.groups
  .flatMap((group) => group.items.map((item) => ({ ...item, group: group.title }))));
const backgrounds = ['home/aurora', 'home/matrix', 'home/sunset'].map(media);  // seamless loops
/* The doorbell of the story: one recording, the clock, the notification scrolling through, the clock again
   (illustrations/megazillo.yaml); the automation's action lights up while the notification shows. Times in ms of
   the animated image: frames x 67 ms (15 fps). */
const DOORBELL = {
  en: { image: 'notifications/doorbell-en', from: 30 * 67, to: 199 * 67, total: 211 * 67 },
  fr: { image: 'notifications/doorbell-fr', from: 30 * 67, to: 176 * 67, total: 196 * 67 },
};
const doorbell = computed(() => DOORBELL[lang.value.startsWith('fr') ? 'fr' : 'en']);
const ringing = ref(false);
const doorbellImage = ref<HTMLImageElement>();
let doorbellStart = 0;
let doorbellTimer = 0;

/* From the image's load: the animation starts with it */
function doorbellLoaded(): void {
  doorbellStart = performance.now();
  if (doorbellTimer) return;
  doorbellTimer = window.setInterval(() => {
    const t = (performance.now() - doorbellStart) % doorbell.value.total;
    ringing.value = t >= doorbell.value.from && t < doorbell.value.to;
  }, 50);
}

const root = ref<HTMLElement>();
const device = ref<HTMLElement>();
const build = ref<HTMLElement>();
let frame = 0;
let still = false;

/* Parallax: the scroll and how far the story's display has come into view, as CSS variables */
function update(): void {
  frame = 0;
  const el = root.value;
  if (!el) return;
  el.style.setProperty('--zs-y', String(window.scrollY));
  const box = device.value?.getBoundingClientRect();
  if (box) {
    const progress = Math.min(1, Math.max(0, (window.innerHeight - box.top) / (window.innerHeight * 0.8)));
    el.style.setProperty('--zs-in', progress.toFixed(3));
  }
  const section = build.value?.getBoundingClientRect();
  if (section) {
    // -1 below the window, 0 centred, 1 above it
    const centre = (window.innerHeight / 2 - (section.top + section.height / 2)) / window.innerHeight;
    el.style.setProperty('--zs-b', Math.min(1, Math.max(-1, centre)).toFixed(3));
  }
}

function onScroll(): void {
  if (!still && !frame) frame = requestAnimationFrame(update);
}

onMounted(() => {
  still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('zs-home-snap');
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
  // Loaded before the page came alive: no load event to wait for
  if (doorbellImage.value?.complete) doorbellLoaded();
});

onBeforeUnmount(() => {
  document.documentElement.classList.remove('zs-home-snap');
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  if (frame) cancelAnimationFrame(frame);
  if (doorbellTimer) clearInterval(doorbellTimer);
});
</script>

<template>
  <div ref="root" class="zs-home">
    <section class="zs-hero zs-section">
      <div class="zs-hero-bg" aria-hidden="true">
        <img v-for="(src, i) in backgrounds" :key="src" :src="src" alt="" :class="['zs-bg', `zs-bg-${i}`]">
      </div>
      <div class="zs-hero-body">
        <div class="zs-panel">
          <p class="zs-badges">
            <a v-for="badge in home.hero.badges" :key="badge.name" class="zs-badge" :href="badge.link"
               target="_blank" rel="noopener">
              <span class="zs-badge-label">{{ badge.label }}</span>
              <span class="zs-badge-name">{{ badge.name }}</span>
            </a>
          </p>
          <h1 class="zs-pixel-title">{{ home.hero.title }}</h1>
          <p class="zs-lead">{{ home.hero.text }}</p>
          <div class="zs-actions">
            <a v-for="action in home.hero.actions" :key="action.link" :href="withBase(action.link)"
               :class="['zs-button', action.kind === 'primary' ? 'zs-button-primary' : 'zs-button-glass']">
              {{ action.text }}
            </a>
          </div>
        </div>
        <aside class="zs-features" :aria-label="home.hero.features.title">
          <h2 class="zs-features-title">{{ home.hero.features.title }}</h2>
          <!-- A gallery that slides by itself, twice in a row for a loop without a jump; it stops under the pointer -->
          <div class="zs-features-window">
            <div class="zs-features-track">
              <template v-for="copy in 2" :key="copy">
                <article v-for="item in features" :key="`${copy}-${item.name}`" class="zs-feature"
                         :aria-hidden="copy === 2 ? 'true' : undefined">
                  <div class="zs-feature-screen"><ZsVisual :kind="item.visual" /></div>
                  <span class="zs-feature-group">{{ item.group }}</span>
                  <strong>{{ item.name }}<span v-if="item.soon" class="zs-soon">{{ item.soon }}</span></strong>
                  <span class="zs-feature-text">{{ item.text }}</span>
                </article>
              </template>
            </div>
          </div>
        </aside>
      </div>
      <a class="zs-next" href="#story">
        <span>{{ home.hero.next }}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>

    <section id="story" class="zs-story zs-section">
      <div class="zs-story-body">
        <div class="zs-story-text">
          <h2 class="zs-story-title">{{ home.story.title }}</h2>
          <p class="zs-lead zs-lead-story">{{ home.story.text }}</p>
          <div class="zs-actions">
            <a v-for="action in home.story.actions" :key="action.link" :href="withBase(action.link)"
               :class="['zs-button', action.kind === 'primary' ? 'zs-button-solid' : 'zs-button-outline']">
              {{ action.text }}
            </a>
          </div>
        </div>
        <div class="zs-story-scene">
          <div class="zs-automation">
            <div class="zs-automation-head">
              <span class="zs-automation-name">{{ home.story.automation.name }}</span>
              <span class="zs-automation-state">{{ home.story.automation.state }}</span>
            </div>
            <div class="zs-automation-row">
              <span class="zs-automation-label">{{ home.story.automation.when_label }}</span>
              <span>{{ home.story.automation.when }}</span>
            </div>
            <div :class="['zs-automation-row', { 'zs-ringing': ringing }]">
              <span class="zs-flash" aria-hidden="true" />
              <span class="zs-automation-label">{{ home.story.automation.then_label }}</span>
              <code>esphome.megazillo_notify</code>
            </div>
            <div class="zs-automation-data">type: 0 · content: "{{ home.story.automation.content }}"</div>
          </div>
          <div ref="device" class="zs-device-stage">
            <div class="zs-device">
              <div class="zs-screen">
                <img ref="doorbellImage" :key="doorbell.image" :src="media(doorbell.image)" alt="" @load="doorbellLoaded">
              </div>
            </div>
          </div>
        </div>
      </div>
      <ol class="zs-steps">
        <li v-for="(step, i) in home.story.steps" :key="i">
          <span class="zs-step-number">{{ i + 1 }}</span>
          <span class="zs-step-text"><strong>{{ step.title }}</strong><span>{{ step.text }}</span></span>
        </li>
      </ol>
      <a class="zs-next zs-next-story" href="#build">
        <span>{{ home.story.next }}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
             stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    </section>

    <section id="build" ref="build" class="zs-build zs-section">
      <div class="zs-build-body">
        <header class="zs-build-head">
          <h2 class="zs-pixel-title zs-build-title">{{ home.build.title }}</h2>
          <p class="zs-lead">{{ home.build.text }}</p>
        </header>
        <ol class="zs-build-cards">
          <li v-for="(point, i) in home.build.points" :key="i" :class="['zs-build-card', `zs-build-card-${i}`]">
            <div :class="['zs-build-visual', point.visual === 'editor' && 'zs-build-visual-split']">
              <ZsVisual :kind="point.visual ?? ''" />
              <div v-if="point.visual === 'editor'" class="zs-build-output"><ZsVisual kind="output" /></div>
            </div>
            <strong><a v-if="point.link" class="zs-build-link" :href="withBase(point.link)">{{ point.title }} →</a><template v-else>{{ point.title }}</template></strong>
            <span>{{ point.text }}</span>
          </li>
        </ol>
        <a class="zs-button zs-button-primary zs-button-big" :href="withBase(home.build.action.link)">
          {{ home.build.action.text }}
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.zs-home {
  --zs-y: 0;
  --zs-in: 1;
  --zs-b: 0;
  --zs-yellow: #ffd23f;
  --zs-pixel: var(--zs-font-pixel);
}

.zs-section {
  scroll-snap-align: start;
  scroll-margin-top: var(--vp-nav-height);
}

/* ---- the display as a hero */
.zs-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: calc(100vh - var(--vp-nav-height));
  min-height: calc(100svh - var(--vp-nav-height));
  overflow: hidden;
  background: #000;
  color: #f4f2ec;
}

.zs-hero-bg {
  position: absolute;
  inset: -8% 0 0;
  transform: translate3d(0, calc(var(--zs-y) * 0.4px), 0) scale(1.08);
  will-change: transform;
}

.zs-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  animation: zs-cycle 30s infinite linear;
}

.zs-bg-1 { animation-delay: -20s; }
.zs-bg-2 { animation-delay: -10s; }

@keyframes zs-cycle {
  0% { opacity: 1; }
  30% { opacity: 1; }
  36% { opacity: 0; }
  94% { opacity: 0; }
  100% { opacity: 1; }
}

.zs-hero-body {
  position: relative;
  flex: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 24px;
  box-sizing: border-box;
}

.zs-panel {
  flex: 1 1 520px;
  max-width: 640px;
  box-sizing: border-box;
  padding: 40px;
  border-radius: 20px;
  background: rgba(6, 7, 9, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.1);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  transform: translate3d(0, calc(var(--zs-y) * -0.12px), 0);
  opacity: max(0, calc(1 - var(--zs-y) / 900));
}

.zs-features {
  flex: 1 1 400px;
  max-width: 560px;
  overflow: hidden;
  box-sizing: border-box;
  padding: 28px 30px;
  border-radius: 20px;
  background: rgba(6, 7, 9, 0.55);
  border: 1px solid rgba(255, 255, 255, 0.1);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
  transform: translate3d(0, calc(var(--zs-y) * -0.22px), 0);
  opacity: max(0, calc(1 - var(--zs-y) / 700));
}

.zs-features-title {
  margin: 0 0 18px;
  padding: 0;
  border: 0;
  font-family: var(--zs-pixel);
  font-weight: 400;
  font-size: 24px;
  line-height: 28px;
  letter-spacing: 0.06em;
  color: var(--zs-yellow);
}

.zs-features-window {
  margin: 0 -30px;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
}

.zs-features-track {
  display: flex;
  width: max-content;
  animation: zs-features 70s linear infinite;
}

.zs-features:hover .zs-features-track,
.zs-features:focus-within .zs-features-track {
  animation-play-state: paused;
}

@keyframes zs-features {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(-50%, 0, 0); }
}

/* Each tile carries its own right margin: two copies side by side join exactly */
.zs-feature {
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 300px;
  margin-right: 18px;
  padding: 12px 12px 16px;
  box-sizing: border-box;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.09);
}

.zs-feature-screen {
  height: 130px;
  margin-bottom: 6px;
  border-radius: 6px;
  overflow: hidden;
  background: #050505;
  box-shadow: 0 0 0 4px #17181b;
}

.zs-feature-screen img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.zs-feature-group {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: #a9a7a0;
}

.zs-feature strong {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 18px;
  line-height: 24px;
  color: #f4f2ec;
}

.zs-feature-text {
  font-size: 14px;
  line-height: 20px;
  color: #c9c7c0;
}

.zs-soon {
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 210, 63, 0.16);
  color: var(--zs-yellow);
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
}

.zs-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 0 0 26px;
}

.zs-badge {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  min-height: 44px;
  box-sizing: border-box;
  padding: 11px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: #f4f2ec;
  text-decoration: none;
  transition: background-color 0.2s;
}

.zs-badge:hover { background: rgba(255, 255, 255, 0.16); }
.zs-badge-label { font-size: 13px; color: #c9c7c0; }
.zs-badge-name { font-size: 17px; font-weight: 700; letter-spacing: -0.2px; }

.zs-pixel-title {
  margin: 0 0 24px;
  font-family: var(--zs-pixel);
  font-weight: 400;
  font-size: clamp(40px, 6vw, 64px);
  line-height: 1.1;
  letter-spacing: 0.06em;
  color: var(--zs-yellow);
  text-shadow: 0 0 18px rgba(255, 210, 63, 0.45);
}

.zs-lead {
  margin: 0 0 28px;
  font-size: 20px;
  line-height: 31px;
  color: #e3e1da;
}

.zs-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.zs-button {
  display: inline-flex;
  align-items: center;
  min-height: 48px;
  padding: 0 22px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  transition: background-color 0.2s, border-color 0.2s;
}

.zs-button-primary { background: var(--zs-yellow); color: #1a1400; }
.zs-button-primary:hover { background: #fff0a8; }
.zs-button-glass { border: 1px solid rgba(255, 255, 255, 0.28); color: #f4f2ec; font-weight: 500; }
.zs-button-glass:hover { background: rgba(255, 255, 255, 0.12); }

.zs-next {
  position: relative;
  align-self: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin-bottom: 28px;
  padding: 0 18px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.45);
  color: #f4f2ec;
  font-size: 14px;
  text-decoration: none;
  animation: zs-nudge 2.4s ease-in-out infinite;
}

.zs-next:hover { background: rgba(0, 0, 0, 0.7); }

@keyframes zs-nudge {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}

/* ---- the Home Assistant story */
.zs-story {
  min-height: calc(100vh - var(--vp-nav-height));
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 1280px;
  margin: 0 auto;
  padding: 64px 24px 32px;
  box-sizing: border-box;
}

.zs-story-body {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 56px;
}

.zs-story-text { flex: 1 1 380px; min-width: 0; }

.zs-story-title {
  margin: 0 0 24px;
  padding: 0;
  border: 0;
  font-size: clamp(34px, 4.4vw, 56px);
  line-height: 1.1;
  letter-spacing: -1.2px;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.zs-lead-story { color: var(--vp-c-text-2); font-size: 19px; line-height: 30px; }

.zs-button-solid { background: var(--vp-c-text-1); color: var(--vp-c-bg); }
.zs-button-solid:hover { background: var(--vp-c-text-2); }
.zs-button-outline { border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); font-weight: 500; }
.zs-button-outline:hover { border-color: var(--vp-c-text-3); }

.zs-story-scene {
  flex: 1 1 600px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.zs-automation {
  align-self: flex-start;
  width: 360px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 18px;
  border-radius: 14px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 14px;
  transform: translate3d(0, calc((1 - var(--zs-in)) * 40px), 0);
}

.zs-automation-head { display: flex; justify-content: space-between; align-items: center; }
.zs-automation-name { font-weight: 600; font-size: 15px; color: var(--vp-c-text-1); }
.zs-automation-state {
  font-size: 12px;
  padding: 3px 8px;
  border-radius: 999px;
  color: var(--vp-c-green-1);
  background: var(--vp-c-green-soft);
}

.zs-automation-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 10px;
  overflow: hidden;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.zs-automation-row > :not(.zs-flash) { position: relative; }
.zs-automation-row code { font-size: 13px; background: none; padding: 0; }
.zs-automation-label { width: 46px; font-size: 12px; font-weight: 600; color: var(--vp-c-text-2); }
.zs-automation-data { padding: 0 12px; font-family: var(--vp-font-family-mono); font-size: 12px; color: var(--vp-c-text-2); }

.zs-flash {
  position: absolute;
  inset: 0;
  background: var(--vp-c-warning-soft);
  opacity: 0;
  transition: opacity 0.25s;
}

.zs-ringing .zs-flash { opacity: 1; }

.zs-device-stage { perspective: 1400px; }

.zs-device {
  padding: 20px;
  border-radius: 16px;
  background: linear-gradient(180deg, #26282d 0%, #131417 100%);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3), 0 1px 0 #44474f inset;
  transform: rotateX(calc((1 - var(--zs-in)) * 22deg)) translate3d(0, calc((1 - var(--zs-in)) * 70px), 0);
  transform-origin: 50% 100%;
}

.zs-screen {
  position: relative;
  aspect-ratio: 3 / 1;
  border-radius: 5px;
  overflow: hidden;
  background: #050505;
}

.zs-screen img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.zs-steps {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  margin: 64px 0 0;
  padding: 0;
  list-style: none;
}

.zs-steps li {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 18px 4px;
  border-top: 2px solid var(--vp-c-text-1);
}

.zs-step-number { font-family: var(--zs-pixel); font-size: 24px; line-height: 22px; color: var(--vp-c-brand-1); }
.zs-step-text { display: flex; flex-direction: column; gap: 4px; color: var(--vp-c-text-1); }
.zs-step-text span { font-size: 14px; line-height: 21px; color: var(--vp-c-text-2); }

.zs-next-story {
  margin: 40px 0 0;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
}

.zs-next-story:hover { background: var(--vp-c-default-soft); }

/* ---- build your own */
.zs-build {
  min-height: calc(100vh - var(--vp-nav-height));
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #07080b;
  color: #f4f2ec;
}

.zs-build-body {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 40px;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 80px 24px;
  box-sizing: border-box;
}

.zs-build-head { max-width: 760px; }
.zs-build-head .zs-lead { margin: 0; }
.zs-build-title { font-size: clamp(32px, 4.4vw, 48px); }

.zs-build-cards {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(420px, 1fr));
  gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.zs-build-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px 14px 20px;
  border-radius: 16px;
  background: #121317;
  border: 1px solid #25272c;
  will-change: transform;
}

/* A slight parallax: the cards come up one after the other */
.zs-build-card-0 { transform: translate3d(0, calc(var(--zs-b) * -24px), 0); }
.zs-build-card-1 { transform: translate3d(0, calc(var(--zs-b) * -8px), 0); }
.zs-build-card-2 { transform: translate3d(0, calc(var(--zs-b) * 8px), 0); }
.zs-build-card-3 { transform: translate3d(0, calc(var(--zs-b) * 24px), 0); }

.zs-build-visual {
  height: 200px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
}

.zs-build-visual-split { gap: 12px; }
.zs-build-visual-split > :first-child { flex: 1 1 auto; min-width: 0; }

/* Next to the editor: what its code draws */
.zs-build-output {
  flex: 0 0 190px;
  padding: 6px;
  border-radius: 8px;
  background: linear-gradient(180deg, #26282d 0%, #131417 100%);
  box-shadow: 0 1px 0 #44474f inset;
}

.zs-build-visual .zs-visual-card { max-width: 400px; margin: 0 auto; }

@media (max-width: 760px) {
  .zs-build-visual-split { flex-direction: column; align-items: stretch; }
  .zs-build-output { flex: none; align-self: flex-end; width: 50%; }
}

.zs-build-card strong { padding: 0 4px; font-size: 18px; color: #f4f2ec; }
/* A card that leads to its page: the title is the link */
.zs-build-link { color: inherit; text-decoration: none; border-bottom: 1px solid currentColor; }
.zs-build-link:hover { color: var(--zs-yellow); }
.zs-build-card > span { padding: 0 4px; font-size: 15px; line-height: 23px; color: #b7bac1; }

.zs-button-big {
  gap: 10px;
  min-height: 56px;
  padding: 0 30px;
  font-size: 18px;
}

@media (max-width: 640px) {
  .zs-build-cards { grid-template-columns: minmax(0, 1fr); }
  .zs-panel { padding: 28px; }
  .zs-features { padding: 24px; }
  .zs-features-window { margin: 0 -24px; }
  .zs-lead { font-size: 18px; line-height: 28px; }
}

@media (prefers-reduced-motion: reduce) {
  .zs-features-window { overflow-x: auto; -webkit-mask-image: none; mask-image: none; }
  .zs-feature[aria-hidden] { display: none; }
  .zs-bg, .zs-features-track, .zs-next { animation: none; }
  .zs-bg-0 { opacity: 1; }
  .zs-hero-bg, .zs-panel, .zs-features, .zs-device, .zs-automation, .zs-build-card { transform: none; opacity: 1; }
}
</style>
