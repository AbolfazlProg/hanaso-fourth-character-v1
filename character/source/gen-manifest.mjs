// gen-manifest.mjs — ساخت manifest.json (رجیستری دارایی) با md5
// اجرا: node gen-manifest.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const md5_10 = p => crypto.createHash('md5').update(fs.readFileSync(p)).digest('hex').slice(0, 10);
const bytes = p => fs.statSync(p).size;
const rel = p => path.relative(ROOT, p).replace(/\\/g, '/');

const ASSETS = [
  // انیمیشن
  'animation/kim-animation.js',
  'animation/test-animation.mjs',
  // حالت‌ها
  ...['neutral','happy','excited','curious','surprised','confused','thinking','sad','disappointed','embarrassed','angry','listening','speaking']
    .map(n => `character/expressions/hanaso-kim-exp-${n}.svg`),
  // منبع واحد
  'character/source/build.mjs',
  'character/source/core.mjs',
  'character/source/gen-avatar.mjs',
  'character/source/gen-expgrid.mjs',
  'character/source/gen-group.mjs',
  'character/source/gen-manifest.mjs',
  'character/source/gen-product.mjs',
  'character/source/gen-sheet.mjs',
  'character/source/build-preview.mjs',
  'character/source/kim-body.mjs',
  'character/source/kim-head.mjs',
  // خروجی‌های bake
  'character/svg/hanaso-kim-bust.svg',
  'character/svg/hanaso-kim-face.svg',
  'character/svg/hanaso-kim-avatar.svg',
  'character/svg/hanaso-kim-character-sheet.svg',
  'character/svg/hanaso-kim-exp-grid.svg',
  'character/svg/group-duo-paper.svg',
  'character/svg/group-duo-indigo.svg',
  'character/svg/group-quartet-paper.svg',
  'character/svg/group-quartet-indigo.svg',
  'character/svg/product-desktop.svg',
  'character/svg/product-mobile.svg',
  // کانسپت‌ها
  'concepts/source/core.mjs',
  'concepts/source/kit4.mjs',
  'concepts/source/builder4.mjs',
  'concepts/source/gen-concepts.mjs',
  ...['a','b','c'].flatMap(c => [`concepts/svg/concept-${c}-bust.svg`, `concepts/svg/concept-${c}-face.svg`]),
  'concepts/svg/concepts-comparison.svg',
  // پیش‌نمایش
  'preview/index.html',
  // مستندات
  'brief/character-design-brief.fa.md',
  'reports/final-report.fa.md',
  'README.md',
];

const files = [];
let missing = 0;
for (const a of ASSETS) {
  const p = path.join(ROOT, a);
  if (!fs.existsSync(p)) { console.error('✗ MISSING ' + a); missing++; continue; }
  files.push({ path: a, bytes: bytes(p), md5: md5_10(p) });
}
// رندرها و VLM خام هم ثبت می‌شوند (اگر موجود)
for (const dir of ['reports/renders', 'reports/vlm']) {
  const d = path.join(ROOT, dir);
  if (fs.existsSync(d)) {
    for (const name of fs.readdirSync(d).sort()) {
      if (name.endsWith('.mjs')) continue;
      const p = path.join(d, name);
      files.push({ path: `${dir}/${name}`, bytes: bytes(p), md5: md5_10(p) });
    }
  }
}

const manifest = {
  name: 'HANASO Fourth Character — «کیم» (Kim)',
  version: '1.0.0',
  branch: 'main',
  date: '2026-11-27',
  mission: 'TASK-CHAR-04 — Design the Fourth HANASO Character (half-body only, style reference: the second character Yamada per owner directive)',
  direction: 'Bright Polite Korean Student — Concept C of 3 (VLM-selected, cast-grounded round)',
  production_method: '100% Code-Based Illustration — SVG Kit (Node ESM) → baked outputs; zero image-generation',
  identity: {
    registry_id: 'chr-kim',
    nameJa: 'キム',
    nameFa: 'کیم',
    role: 'companion-3',
    colorToken: 'speaker-4 (#6b4a7a بنفش · روشن #c9aede)',
    voiceId: 'vv-female-04-bright (VOICEVOX 春日部つむぎ، F0≈255Hz — بالاترین زیرِ گروه)',
    apparent_age: '~19-20 (هم‌ردهٔ سورا)',
    archetype: 'دانشجوی بین‌المللی کره‌ای در توکیو — همکلاسی سورا؛ درخشان، مؤدب، تازه‌وارد گروه',
    visual_signature: 'باب ماهاگونی موجی با فرق مورب و پیچش بیرونی + یقهٔ ملوانی بنفش + دستمال گردن سرخ + عنبیهٔ بنفشک',
  },
  master_source: 'character/source/kim-head.mjs + kim-body.mjs (single source of truth)',
  rebuild: 'cd character/source && node build.mjs && node gen-expgrid.mjs && node gen-avatar.mjs && node gen-sheet.mjs && node gen-group.mjs && node gen-product.mjs && node build-preview.mjs && node gen-manifest.mjs',
  frame_bust: '150 55 300 345 — identical to HANA & YAMADA & SORA (crop-compatible)',
  expressions: [
    'neutral', 'happy', 'excited', 'curious', 'surprised', 'confused', 'thinking',
    'sad', 'disappointed', 'embarrassed', 'angry', 'listening', 'speaking',
  ],
  adr018_mapping: {
    neutral: 'neutral', happy: 'happy', surprised: 'surprised',
    apologetic: 'disappointed', thinking: 'thinking', sad: 'sad', confident: 'happy',
  },
  files,
};
fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`✓ manifest.json — ${files.length} رکورد` + (missing ? ` (${missing} MISSING!)` : ''));
