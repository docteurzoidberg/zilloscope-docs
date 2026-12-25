<!-- One illustration of the home page, by kind: recordings of Megazillo (public/media, several in turn for some),
     or a small mock-up drawn here (Home Assistant entities and card, casting from a phone, the simulator in a
     browser, code, a terminal). The code shown is the repository's: the plasma effect of Megazillo
     (projects/megazillo/esphome/components/megazillo_effects/megazillo_effect_plasma/plasma.cpp), tools/new_display.py, and a planned YAML
     lambda. Texts on the display are the device's own, the same in both languages,
     but for the doorbell notification. -->
<script setup lang="ts">
import { computed } from 'vue';
import { useData, withBase } from 'vitepress';

const props = defineProps<{ kind: string }>();
const { lang } = useData();
const media = (name: string, project = 'megazillo') => withBase(`/media/${project}/${name}.webp`);
const french = computed(() => lang.value.startsWith('fr'));

/* Recordings shown in turn (a 3 s crossfade each) */
const CYCLES: Record<string, string[]> = {
  modes: ['views/clock', 'views/weather', 'effects/aurora'],
  system: ['screens/splash', 'screens/waiting', 'screens/ota', 'screens/offline'],
};
const SINGLE: Record<string, string> = {
  effects: 'effects/aliens',
  stream: 'scenarios/stream',
  simulator: 'scenarios/boot',
  cast: 'effects/plasma',
  card: 'views/weather',
  output: 'effects/plasma',  // what the editor's code draws
};
const cycle = computed(() => CYCLES[props.kind]?.map((name) => media(name)));
const single = computed(() => props.kind === 'doorbell'
  ? media(french.value ? 'notifications/doorbell-fr' : 'notifications/doorbell-en')
  : SINGLE[props.kind] && media(SINGLE[props.kind]));

/* The repository's skills (.claude/skills/) */
const SKILLS = ['simulator', 'new-display', 'card-deploy', 'cast-addon'];

const ENTITIES = [
  { name: 'Current Display Mode', value: 'clock' },
  { name: 'Current Display Effect', value: 'aliens' },
  { name: 'Brightness', value: '60 %' },
  { name: 'Display', value: 'on' },
  { name: 'Notification Text', value: '…' },
];

type Token = { text: string; kind?: 'key' | 'keyword' | 'type' | 'string' | 'number' | 'comment' | 'prompt' };
const CODE: Record<string, { lang: 'cpp' | 'yaml' | 'shell'; file?: string; lines: string[] }> = {
  code: { lang: 'cpp', file: 'plasma.cpp', lines: [
    'void PlasmaEffect::render(Canvas &canvas,',
    '    uint64_t now_ms, uint32_t dt_ms, Rng &rng) {',
    '  const uint32_t t = now_ms / 16;',
    '  for (int y = 0; y < canvas.height(); y++) {',
    '    …',
    '    for (int x = 0; x < canvas.width(); x++) {',
    '      const uint8_t v = …;',
    '      canvas.set(x, y, hsv(uint8_t(v + t), 230, 200));',
  ] },
  editor: { lang: 'cpp', file: 'megazillo_effect_plasma/plasma.cpp', lines: [
    'void PlasmaEffect::render(Canvas &canvas, uint64_t now_ms, …) {',
    '  const uint32_t t = now_ms / 16;',
    '  for (int y = 0; y < canvas.height(); y++) {',
    '    for (int x = 0; x < canvas.width(); x++) {',
    '      const uint8_t v = …;',
    '      canvas.set(x, y, hsv(uint8_t(v + t), 230, 200));',
  ] },
  lambda: { lang: 'yaml', file: 'megazillo.yaml', lines: [
    'zilloscope_mode:',
    '  - platform: zilloscope_mode_custom',
    '    name: power',
    '    lambda: |-',
    '      it.printf(2, 2, id(hud), Color(0xffd040),',
    '                "%.0fW", id(house_power).state);',
  ] },
  terminal: { lang: 'shell', lines: [
    '$ tools/new_display.py demo --size 64x32',
    'write projects/demo/esphome/components/demo_screens/…',
    'write projects/demo/esphome/components/demo_views/…',
    'write projects/demo/esphome/components/demo_effects/…',
    'write projects/demo/esphome/devices/demo.yaml',
    'write projects/demo/esphome/devices/demo.simulator.json',
    'demo: 64 x 32, simulator page 8774, API 6057, E1.31 5598',
    '$ tools/simulator.py demo build',
    '$ tools/simulator.py demo run',
  ] },
};
const KEYWORDS = /^(void|const|for|int|return|class|public|override|struct)$/;
const TYPES = /^(uint8_t|uint32_t|Canvas|Rng|PlasmaEffect)$/;

/* A small highlighter, enough for these lines */
function tokens(line: string, language: string): Token[] {
  if (language === 'shell') {
    return line.startsWith('$ ') ? [{ text: '$ ', kind: 'prompt' }, { text: line.slice(2) }]
      : [{ text: line, kind: 'comment' }];
  }
  if (language === 'yaml') {
    const key = /^(\s*-?\s*)([a-z_]+)(:)(.*)$/.exec(line);
    if (key) return [{ text: key[1] }, { text: key[2], kind: 'key' }, { text: key[3] }, ...yamlValue(key[4])];
    return cppTokens(line);
  }
  return cppTokens(line);
}

function yamlValue(text: string): Token[] {
  return text.trim() ? [{ text, kind: /\|-/.test(text) ? 'keyword' : 'string' }] : [];
}

function cppTokens(line: string): Token[] {
  const out: Token[] = [];
  for (const part of line.split(/("[^"]*"|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d[\dx]*\b)/)) {
    if (!part) continue;
    if (part.startsWith('"')) out.push({ text: part, kind: 'string' });
    else if (KEYWORDS.test(part)) out.push({ text: part, kind: 'keyword' });
    else if (TYPES.test(part)) out.push({ text: part, kind: 'type' });
    else if (/^\d/.test(part)) out.push({ text: part, kind: 'number' });
    else out.push({ text: part });
  }
  return out;
}

const code = computed(() => {
  const block = CODE[props.kind];
  return block && { ...block, lines: block.lines.map((line) => tokens(line, block.lang)) };
});
</script>

<template>
  <div :class="['zs-visual', `zs-visual-${kind}`]" aria-hidden="true">
    <!-- Recordings -->
    <div v-if="cycle" class="zs-v-screen">
      <img v-for="(src, i) in cycle" :key="src" :src="src" alt="" loading="lazy"
           :class="['zs-v-cycle', `zs-v-cycle-${cycle.length}`]" :style="{ animationDelay: `${-i * 3}s` }">
    </div>
    <div v-else-if="single && ['effects', 'stream', 'doorbell', 'output'].includes(kind)" class="zs-v-screen">
      <img :src="single" alt="" loading="lazy">
    </div>

    <!-- Home Assistant: the device's entities -->
    <div v-else-if="kind === 'entities'" class="zs-v-ha">
      <div v-for="entity in ENTITIES" :key="entity.name" class="zs-v-ha-row">
        <span class="zs-v-ha-dot" />
        <span class="zs-v-ha-name">{{ entity.name }}</span>
        <span v-if="entity.value === 'on'" class="zs-v-toggle"><span /></span>
        <span v-else class="zs-v-ha-value">{{ entity.value }}</span>
      </div>
    </div>

    <!-- Home Assistant: the zilloscope card, its mirror and its mode buttons -->
    <div v-else-if="kind === 'card'" class="zs-v-dashboard">
      <div class="zs-v-card">
        <div class="zs-v-frame"><div class="zs-v-bezel"><img :src="single" alt="" loading="lazy"></div></div>
        <div class="zs-v-controls">
          <span class="zs-v-label">mode</span>
          <span class="zs-v-buttons"><span>clock</span><span class="on">weather</span><span>effects</span></span>
        </div>
      </div>
    </div>

    <!-- Casting from a phone to the display -->
    <div v-else-if="kind === 'cast'" class="zs-v-cast">
      <div class="zs-v-phone">
        <span class="zs-v-phone-media"><img :src="single" alt="" loading="lazy"></span>
        <span class="zs-v-phone-sheet">
          <span class="zs-v-phone-title">{{ french ? 'Diffuser sur' : 'Cast to' }}</span>
          <span class="zs-v-phone-item on">Megazillo</span>
          <span class="zs-v-phone-item">TV</span>
        </span>
      </div>
      <svg class="zs-v-arrow" width="34" height="16" viewBox="0 0 34 16"><path d="M1 8h28M23 2l7 6-7 6"
        fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
      <div class="zs-v-screen zs-v-small"><img :src="single" alt="" loading="lazy"></div>
    </div>

    <!-- The simulator page in a browser -->
    <div v-else-if="kind === 'simulator'" class="zs-v-browser">
      <div class="zs-v-browser-bar"><span /><span /><span /><span class="zs-v-url">localhost:8773</span></div>
      <div class="zs-v-screen zs-v-flat"><img :src="single" alt="" loading="lazy"></div>
    </div>

    <!-- Every size: the Zillominee beside Megazillo -->
    <div v-else-if="kind === 'sizes'" class="zs-v-sizes">
      <figure><span class="zs-v-screen zs-v-zillominee"><img :src="media('cover', 'zillominee')" alt=""
        loading="lazy"></span><figcaption>35 × 25 · WS2812</figcaption></figure>
      <figure><span class="zs-v-screen zs-v-megazillo"><img :src="media('views/clock')" alt=""
        loading="lazy"></span><figcaption>192 × 64 · HUB75</figcaption></figure>
    </div>

    <!-- A coding agent with the repository's skills (.claude/skills), and the display over MCP, to come -->
    <div v-else-if="kind === 'agent'" class="zs-v-agent">
      <div class="zs-v-agent-skills">
        <span v-for="skill in SKILLS" :key="skill">{{ skill }}</span>
      </div>
      <div class="zs-v-agent-chat">
        <p class="zs-v-agent-you">{{ french ? 'Crée un afficheur 64 × 32 appelé hallway, puis lance son simulateur'
          : 'Create a 64 × 32 display called hallway, then run its simulator' }}</p>
        <p><span class="zs-v-agent-skill">skill new-display</span> projects/hallway/ · simulator page 8774</p>
        <p><span class="zs-v-agent-skill">skill simulator</span> hallway: built, running</p>
        <p class="zs-v-agent-mcp"><span>MCP</span> set_mode("clock") · notify("DING DONG!")
          <em>{{ french ? 'bientôt' : 'coming soon' }}</em></p>
      </div>
    </div>

    <!-- Code, a terminal -->
    <div v-else-if="code" :class="['zs-v-code', `zs-v-code-${code.lang}`]">
      <div v-if="code.file" class="zs-v-code-file">{{ code.file }}</div>
      <pre><code><span v-for="(line, l) in code.lines" :key="l" class="zs-v-line"><span v-for="(token, t) in line"
        :key="t" :class="token.kind && `zs-t-${token.kind}`">{{ token.text }}</span>
</span></code></pre>
    </div>
  </div>
</template>

<style scoped>
.zs-visual {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: #f4f2ec;
}

.zs-v-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 1;
  border-radius: 4px;
  overflow: hidden;
  background: #050505;
}

.zs-v-screen img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.zs-v-cycle { opacity: 0; }
.zs-v-cycle-3 { animation: zs-v-cycle3 9s infinite linear; }
.zs-v-cycle-4 { animation: zs-v-cycle4 12s infinite linear; }

@keyframes zs-v-cycle3 {
  0% { opacity: 1; } 30% { opacity: 1; } 34% { opacity: 0; } 96% { opacity: 0; } 100% { opacity: 1; }
}

@keyframes zs-v-cycle4 {
  0% { opacity: 1; } 23% { opacity: 1; } 26% { opacity: 0; } 97% { opacity: 0; } 100% { opacity: 1; }
}

/* ---- Home Assistant mock-ups: neutral cards, not Home Assistant's own look */
.zs-v-ha {
  width: 100%;
  box-sizing: border-box;
  padding: 8px 12px;
  border-radius: 10px;
  background: #1c1d20;
  font-size: 11.5px;
}

.zs-v-ha-row {
  display: flex;
  align-items: center;
  gap: 8px;
  height: 22px;
}

.zs-v-ha-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #5aa7e8;
  flex: none;
}

.zs-v-ha-name { flex: 1; color: #d9d7d0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.zs-v-ha-value { color: #a9a7a0; font-variant-numeric: tabular-nums; }

.zs-v-toggle {
  width: 24px;
  height: 13px;
  border-radius: 999px;
  background: #5aa7e8;
  position: relative;
}

.zs-v-toggle span {
  position: absolute;
  right: 2px;
  top: 2px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #fff;
}

.zs-v-dashboard {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 8px;
  border-radius: 10px;
  background: #111214;
  display: flex;
  align-items: center;
}

.zs-v-card {
  width: 100%;
  border-radius: 10px;
  background: #1c1d20;
  overflow: hidden;
}

/* As the card (web/card/zilloscope-card.ts): khaki frame, black bezel, mode buttons */
.zs-v-frame {
  padding: 4.5%;
  border-radius: 10px;
  background: #5a6236 linear-gradient(160deg, rgba(255, 255, 255, 0.14), rgba(0, 0, 0, 0) 55%, rgba(0, 0, 0, 0.18));
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.18), inset 0 -3px 0 rgba(0, 0, 0, 0.35);
}

.zs-v-bezel {
  position: relative;
  aspect-ratio: 3 / 1;
  border-radius: 5px;
  overflow: hidden;
  background: #050505;
  box-shadow: inset 0 0 0 2px #2b2e20;
}

.zs-v-bezel img { position: absolute; inset: 1.2%; width: 97.6%; height: 97.6%; object-fit: cover; border-radius: 2px; }

.zs-v-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 8px 8px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10px;
}

.zs-v-label { color: #a9b27a; letter-spacing: 0.15em; text-transform: uppercase; font-size: 8.5px; }
.zs-v-buttons { display: flex; gap: 4px; }

.zs-v-buttons span {
  padding: 2px 6px;
  border-radius: 5px;
  color: #d8dcc0;
  background: #2a2e1d;
  border: 1px solid #454b30;
}

.zs-v-buttons span.on { background: #5a6236; border-color: #a9b27a; color: #f2f4e4; }

/* ---- casting from a phone */
.zs-v-cast {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
}

.zs-v-phone {
  flex: none;
  width: 78px;
  height: 118px;
  box-sizing: border-box;
  padding: 6px 5px;
  border-radius: 12px;
  background: #0d0e10;
  border: 2px solid #3a3d44;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.zs-v-phone-media { position: relative; height: 30px; border-radius: 4px; overflow: hidden; }
.zs-v-phone-media img { width: 100%; height: 100%; object-fit: cover; }

.zs-v-phone-sheet {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 4px;
  border-radius: 6px;
  background: #24262b;
  font-size: 8px;
}

.zs-v-phone-title { color: #a9a7a0; }
.zs-v-phone-item { padding: 2px 4px; border-radius: 3px; color: #d9d7d0; white-space: nowrap; overflow: hidden; }
.zs-v-phone-item.on { background: #ffd23f; color: #1a1400; font-weight: 700; }
.zs-v-arrow { flex: none; color: #ffd23f; }
.zs-v-small { flex: 1; }

/* ---- the simulator in a browser */
.zs-v-browser {
  width: 100%;
  border-radius: 8px;
  overflow: hidden;
  background: #1c1d20;
  border: 1px solid #34363c;
}

.zs-v-browser-bar {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 8px;
  background: #26282d;
}

.zs-v-browser-bar > span:not(.zs-v-url) { width: 7px; height: 7px; border-radius: 50%; background: #4a4d55; }

.zs-v-url {
  margin-left: 8px;
  padding: 1px 8px;
  border-radius: 999px;
  background: #16171a;
  color: #a9a7a0;
  font-size: 9px;
  font-family: ui-monospace, Consolas, monospace;
}

.zs-v-flat { border-radius: 0; margin: 10px; width: calc(100% - 20px); }

/* ---- sizes */
.zs-v-sizes {
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 14px;
}

.zs-v-sizes figure { margin: 0; display: flex; flex-direction: column; gap: 6px; align-items: center; }
.zs-v-sizes figcaption { white-space: nowrap; font-size: 9.5px; color: #a9a7a0; font-family: ui-monospace, Consolas, monospace; }
.zs-v-zillominee { width: 70px; aspect-ratio: 35 / 25; }
.zs-v-megazillo { width: 170px; }

/* ---- code */
.zs-v-code {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 8px 10px;
  border-radius: 8px;
  background: #101114;
  border: 1px solid #2a2c31;
  overflow: hidden;
  text-align: left;
}

.zs-v-code-file { margin-bottom: 4px; font-size: 9px; color: #7d828b; font-family: ui-monospace, Consolas, monospace; }

.zs-v-code pre {
  margin: 0;
  font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
  font-size: 9px;
  line-height: 13px;
  color: #d9d7d0;
  white-space: pre;
}

.zs-v-line { display: block; }
.zs-visual-terminal pre { font-size: 10px; line-height: 15px; }
.zs-visual-editor pre { font-size: 9.5px; line-height: 14px; }
.zs-visual-terminal .zs-v-code, .zs-visual-editor .zs-v-code { display: flex; flex-direction: column; justify-content: center; }
.zs-t-key { color: #7fd6ff; }
.zs-t-keyword { color: #ff9e64; }
.zs-t-type { color: #8be38b; }
.zs-t-string { color: #ffd23f; }
.zs-t-number { color: #c3a6ff; }
.zs-t-comment { color: #8d929b; }
.zs-t-prompt { color: #8be38b; }

/* ---- a coding agent */
.zs-v-agent {
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  padding: 10px 12px;
  border-radius: 8px;
  background: #101114;
  border: 1px solid #2a2c31;
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: left;
}

.zs-v-agent-skills { display: flex; flex-wrap: wrap; gap: 5px; }

.zs-v-agent-skills span {
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(255, 210, 63, 0.12);
  border: 1px solid rgba(255, 210, 63, 0.3);
  color: #ffd23f;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10px;
}

.zs-v-agent-chat {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 10.5px;
  line-height: 15px;
  color: #c9c7c0;
}

.zs-v-agent-chat p { margin: 0; }

.zs-v-agent-you {
  align-self: flex-end;
  max-width: 88%;
  padding: 5px 9px;
  border-radius: 10px 10px 2px 10px;
  background: #2a2d33;
  color: #f4f2ec;
  font-family: Inter, system-ui, sans-serif;
  font-size: 11.5px;
}

.zs-v-agent-skill { color: #8be38b; }

.zs-v-agent-mcp { color: #8d929b; }
.zs-v-agent-mcp span { padding: 0 5px; border-radius: 4px; background: #24262b; color: #7fd6ff; }

.zs-v-agent-mcp em {
  margin-left: 4px;
  padding: 1px 6px;
  border-radius: 999px;
  background: rgba(255, 210, 63, 0.16);
  color: #ffd23f;
  font-style: normal;
  font-family: Inter, system-ui, sans-serif;
  font-size: 10px;
  font-weight: 600;
}

@media (prefers-reduced-motion: reduce) {
  .zs-v-cycle { animation: none; }
  .zs-v-cycle:first-child { opacity: 1; }
}
</style>
