// gen-expgrid.mjs — شبکهٔ ۱۳ حالت «کیم» به‌صورت یک SVG واحد (سپس رندر PNG)
// اجرا: node gen-expgrid.mjs
import fs from 'node:fs';
import { svgDoc, G } from './core.mjs';
import { headDefs } from './kim-head.mjs';
import { characterFront } from './kim-body.mjs';

const NEUTRAL = {
  browDyL: 0, browRotL: 0, browDyR: 0, browRotR: 0,
  eyeOpenL: 1, eyeOpenR: 1, pupilScale: 1, gaze: [0, 0],
  mouthKind: 'smile', mouthOpen: 1, blush: 0.08, extras: [],
};
const EXPRESSIONS = {
  neutral:      { mouthKind: 'smile', blush: 0.07 },
  happy:        { browDyL: -1.5, browRotL: 2, browDyR: -1.5, browRotR: -2, eyeOpenL: 0.84, eyeOpenR: 0.84, lidTiltL: 1.5, lidTiltR: -1.5, squint: 0.55, pupilScale: 1.02, gaze: [0, -0.4], mouthKind: 'smile-big', blush: 0.2 },
  excited:      { browDyL: -4, browRotL: 4, browDyR: -4, browRotR: -4, eyeOpenL: 1.12, eyeOpenR: 1.12, lidTiltL: 2, lidTiltR: -2, squint: 0.1, pupilScale: 1.12, gaze: [0, -1], mouthKind: 'smile-open', mouthOpen: 1.1, blush: 0.3 },
  curious:      { browDyL: -4, browRotL: -10, browDyR: 1.5, browRotR: 2, eyeOpenL: 1.12, eyeOpenR: 0.95, lidTiltL: 2, pupilScale: 1.08, gaze: [3.2, -1.6], mouthKind: 'o-small', blush: 0.1, headRot: -5 },
  surprised:    { browDyL: -3.5, browDyR: -3.5, eyeOpenL: 1.18, eyeOpenR: 1.18, pupilScale: 1.1, mouthKind: 'o-big', blush: 0.13, extras: ['surprise-lines'] },
  confused:     { browDyL: 2, browRotL: 7, browDyR: -3.5, browRotR: -4, eyeOpenL: 0.9, eyeOpenR: 0.92, lidTiltL: -1.5, lidTiltR: 1, pupilScale: 0.98, gaze: [-2.5, 0.6], mouthKind: 'squiggle', blush: 0.08, headRot: -3, extras: ['question-mark'] },
  thinking:     { browDyL: -2, browRotL: -4, browDyR: 1, browRotR: 3, eyeOpenL: 0.8, eyeOpenR: 0.86, lidTiltR: 1.5, pupilScale: 0.9, gaze: [2.5, -1.8], mouthKind: 'line-pressed', blush: 0.07, extras: ['thought-bubble'], headRot: 4 },
  sad:          { browDyL: 2, browRotL: -13, browDyR: 2, browRotR: 13, eyeOpenL: 0.62, eyeOpenR: 0.62, lidTiltL: -5, lidTiltR: 5, pupilScale: 1.06, gaze: [0, 2], mouthKind: 'frown', blush: 0.1, headRot: -4 },
  disappointed: { browDyL: 4, browRotL: -5, browDyR: 4, browRotR: 5, eyeOpenL: 0.48, eyeOpenR: 0.48, lidTiltL: -1, lidTiltR: 1, pupilScale: 0.94, gaze: [0, 4.2], mouthKind: 'frown-flat', blush: 0.08, headRot: 4 },
  embarrassed:  { browDyL: -0.5, browRotL: 2, browDyR: -0.5, browRotR: -2, eyeOpenL: 0.58, eyeOpenR: 0.58, lidTiltL: -1.5, lidTiltR: 1.5, squint: 0.4, pupilScale: 1.0, gaze: [-1.8, 1.6], mouthKind: 'line-pressed', blush: 0.75, extras: ['sweat-drop'] },
  angry:        { browDyL: 4, browRotL: 13, browDyR: 4, browRotR: -13, eyeOpenL: 0.72, eyeOpenR: 0.72, lidTiltL: 2.5, lidTiltR: -2.5, squint: 0.22, pupilScale: 0.86, gaze: [0, 0.8], mouthKind: 'frown-firm', blush: 0.45, headRot: -1 },
  listening:    { browDyL: -2, browDyR: -2, eyeOpenL: 1.02, eyeOpenR: 1.02, lidTiltL: 1, lidTiltR: -1, squint: 0.18, pupilScale: 1.0, gaze: [3, 0.6], mouthKind: 'smile', blush: 0.1, headRot: -4, extras: ['listening-note'] },
  speaking:     { browDyL: -0.5, browRotL: 2, browDyR: 0.5, browRotR: -1, eyeOpenL: 0.9, eyeOpenR: 0.74, squint: 0.1, gaze: [1.2, 0], mouthKind: 'smile-open', mouthOpen: 0.85, blush: 0.12 },
};

const names = Object.keys(EXPRESSIONS);
const COLS = 5, CELL_W = 230, CELL_H = 236, M = 26;
const W = COLS * CELL_W + M * 2, H = Math.ceil(names.length / COLS) * CELL_H + M * 2 + 46;
const paper = `<rect width="${W}" height="${H}" fill="#faf7ef"/>`;
const frame = `<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="#173049" stroke-width="2.5"/>`;
const lbl = (x, y, t, size = 13, fill = '#173049', w = '700') =>
  `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle" direction="rtl">${t}</text>`;

let cells = '', defs = '';
names.forEach((name, i) => {
  const col = i % COLS, row = Math.floor(i / COLS);
  const x = M + col * CELL_W, y = M + 46 + row * CELL_H;
  const idp = `g${i}-`;
  defs += headDefs(idp);
  defs += `<clipPath id="clip-${i}"><rect x="${x}" y="${y}" width="${CELL_W - 10}" height="${CELL_H - 34}" rx="2"/></clipPath>`;
  cells += `<rect x="${x}" y="${y}" width="${CELL_W - 10}" height="${CELL_H - 34}" fill="#FFFFFF" stroke="#D8D0C0" stroke-width="1"/>`;
  // کلیپ روی گروهِ بیرونیِ بی‌ترنسفورم (مختصات کلیپ در فضای بوم) — درس R3 سورا
  cells += G(`clip-${i}`, '', G('', `translate(${x - 185 * 0.84 + 5} ${y - 130 * 0.84 + 4}) scale(0.84)`, characterFront({ ...NEUTRAL, ...EXPRESSIONS[name] }, { idp })), 'clip-path="url(#clip-' + i + ')"');
  cells += lbl(x + (CELL_W - 10) / 2, y + CELL_H - 14, name, 12.5, '#5a5347');
});

const doc = svgDoc(`0 0 ${W} ${H}`, `${paper}${frame}${lbl(W / 2, 40, 'HANASO — کیم (キム) — شخصیت چهارم — ۱۳ حالت چهره', 20)}${cells}`, {
  title: 'HANASO — کیم — شبکهٔ حالت‌ها',
  desc: '۱۳ حالت چهرهٔ کیم — هم‌نام سیستم خانواده',
  defs,
});
fs.writeFileSync(new URL('../svg/hanaso-kim-exp-grid.svg', import.meta.url), doc);
console.log('✓ hanaso-kim-exp-grid.svg');
