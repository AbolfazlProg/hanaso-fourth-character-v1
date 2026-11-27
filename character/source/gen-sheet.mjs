// gen-sheet.mjs — Character Sheet کیم: نیم‌تنه + صورت + پالت + تناسبات
// اجرا: node gen-sheet.mjs
import fs from 'node:fs';
import { svgDoc, G, P, S, smooth, open as opath, smoothCircle, f } from './core.mjs';
import { headDefs, C } from './kim-head.mjs';
import { characterFront, GEOM, FACE } from './kim-body.mjs';

const INK = '#3A342C', MUT = '#8A8072', PAPER = '#FBF8F1', LINE = '#D8D0C0';
const LBL = (x, y, t, size = 15, w = '700', fill = INK) =>
  `<text x="${f(x)}" y="${f(y)}" font-family="system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle" direction="rtl">${t}</text>`;

const NEUTRAL = { browDyL: 0, browRotL: 0, browDyR: 0, browRotR: 0, eyeOpenL: 1, eyeOpenR: 1, pupilScale: 1, gaze: [0, 0], mouthKind: 'smile', mouthOpen: 1, blush: 0.07, extras: [] };
const SMILE = { ...NEUTRAL, browDyL: -1.5, browDyR: -1.5, eyeOpenL: 0.84, eyeOpenR: 0.84, squint: 0.55, mouthKind: 'smile-big', blush: 0.2 };

const W = 1240, H = 860;
const parts = [];
parts.push(`<rect width="${W}" height="${H}" fill="${PAPER}"/>`);
parts.push(`<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="#173049" stroke-width="2.5"/>`);
parts.push(LBL(W / 2, 54, 'HANASO — کیم (キム) — شخصیت چهارم — Character Sheet v1.0', 24, '800', '#173049'));
parts.push(LBL(W / 2, 78, 'دانشجوی کره‌ایِ درخشان و هم‌ردهٔ سورا · باب موجی ماهاگونی با فرق مورب + یقهٔ ملوانی بنفش + دستمال گردن سرخ · فقط نیم‌تنه', 13, '400', MUT));

// — نیم‌تنه (بزرگ) + صورت (متوسط)
parts.push(G('', 'translate(30 100)', characterFront(SMILE, { idp: 's1-' })));
parts.push(G('', 'translate(365 130) scale(0.82)', characterFront(NEUTRAL, { idp: 's2-' })));

// — ستون مشخصات
const colX = 660;
const rows = [
  ['نقش', 'companion-3 — همدم سوم (ADR-018)'],
  ['رنگ گوینده', 'speaker-4 · #6b4a7a (بنفش)'],
  ['صدا', 'vv-female-04-bright · つむぎ · F0≈255Hz'],
  ['سن ظاهری', '~۱۹-۲۰ سال (هم‌ردهٔ سورا)'],
  ['عرض صورت', '~۱۰۲px (بیضی قلب‌گون)'],
  ['عرض شانه', '~۱۳۴px = ۱.۳۱× صورت (جمع‌وجور)'],
  ['چشم', 'rx 12.6 · ry 9.5 · فاصلهٔ مرکز‌ها ۵۴'],
  ['عنبیه', 'بنفشک — اکوی speaker-4'],
  ['قاب نیم‌تنه', '150 55 300 345 — هم‌تراز خانواده'],
  ['حالت‌ها', '۱۳ — هم‌نام سیستم خانواده'],
  ['Rig', 'همان ساختار (rig-head/torso/chest/arm)'],
  ['نشانه', 'دستمال گردن سرخ + چتری مورب موجی'],
];
parts.push(LBL(colX + 140, 130, 'مشخصات', 18, '800', '#173049'));
let yy = 160;
for (const [k, v] of rows) {
  parts.push(`<text x="${colX + 270}" y="${f(yy)}" font-family="system-ui" font-size="13" font-weight="700" fill="#173049" text-anchor="end" direction="rtl">${k}</text>`);
  parts.push(`<text x="${colX + 255}" y="${f(yy)}" font-family="system-ui" font-size="12" fill="${INK}" text-anchor="end" direction="rtl">${v}</text>`);
  yy += 24;
}

// — پالت
parts.push(LBL(colX + 140, yy + 16, 'پالت', 18, '800', '#173049'));
const palette = [
  ['#472C1C', 'مو (ماهاگونی)'], ['#7A5E92', 'عنبیه (بنفشک)'], ['#F5D3B4', 'پوست'], ['#FCF8EF', 'بلوز'],
  ['#6E4F7E', 'یقهٔ ملوانی'], ['#B8472E', 'دستمال گردن'], ['#8A5A38', 'برق مو'], ['#A85847', 'دهان'],
];
let px0 = colX - 10;
for (const [hex, name] of palette) {
  parts.push(`<rect x="${f(px0)}" y="${f(yy + 30)}" width="46" height="30" rx="3" fill="${hex}" stroke="${LINE}" stroke-width="1"/>`);
  parts.push(`<text x="${f(px0 + 23)}" y="${f(yy + 74)}" font-family="system-ui" font-size="9" fill="${MUT}" text-anchor="middle" direction="rtl">${name}</text>`);
  parts.push(`<text x="${f(px0 + 23)}" y="${f(yy + 86)}" font-family="monospace" font-size="8" fill="${MUT}" text-anchor="middle">${hex}</text>`);
  px0 += 54;
}

// — ردیف پایین: آواتار در سه اندازه (۴۸ / ۹۶ / ۱۸۰)
parts.push(LBL(W / 2, H - 130, 'خوانایی اندازه‌ها', 18, '800', '#173049'));
const av = fs.readFileSync(new URL('../svg/hanaso-kim-avatar.svg', import.meta.url), 'utf8');
const avBody = av.replace(/^<\?xml[^>]*\?>\s*/, '').replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/<title[\s\S]*?<\/title>/, '').replace(/<desc[\s\S]*?<\/desc>/, '').replace(/<defs>[\s\S]*?<\/defs>/, '');
for (const [size, x] of [[180, 380], [96, 600], [48, 730]]) {
  const s = size / 200;
  parts.push(`<rect x="${f(x - 8)}" y="${f(H - 112)}" width="${f(size + 16)}" height="${f(size + 16)}" fill="#FFFFFF" stroke="${LINE}" stroke-width="1"/>`);
  parts.push(G('', `translate(${f(x)} ${f(H - 104)}) scale(${f(s)})`, avBody));
  parts.push(LBL(x + size / 2, H - 108 + size + 26, `${size}px`, 12, '700', MUT));
}

const doc = svgDoc(`0 0 ${W} ${H}`, parts.join(''), {
  title: 'HANASO — کیم — Character Sheet',
  desc: 'شخصیت چهارم HANASO — کیم — مشخصات و پالت',
  defs: headDefs('s1-') + headDefs('s2-') + headDefs('av-'),
});
fs.writeFileSync(new URL('../svg/hanaso-kim-character-sheet.svg', import.meta.url), doc);
console.log('✓ hanaso-kim-character-sheet.svg');
