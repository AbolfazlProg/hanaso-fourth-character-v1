// gen-concepts.mjs — تولید خروجی‌های سه کانسپت «کیم» + شیت مقایسه
// اجرا: node gen-concepts.mjs
import fs from 'node:fs';
import { svgDoc, G } from './core.mjs';
import { conceptDefs } from './kit4.mjs';
import { CONCEPTS } from './builder4.mjs';

const OUT = new URL('../svg/', import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

const SMILE = { gaze: [0.6, -0.3], mouthKind: 'smile', blush: 0.16 };
const views = {
  bust: { vb: '150 55 300 345' },
  face: { vb: '185 130 230 200' },
};

for (const [key, { build, name }] of Object.entries(CONCEPTS)) {
  for (const [view, { vb }] of Object.entries(views)) {
    const doc = svgDoc(vb, build('', SMILE), {
      title: `HANASO — کیم — ${name.split('—')[0].trim()} — ${view === 'bust' ? 'نیم‌تنه' : 'صورت'}`,
      desc: `شخصیت چهارم HANASO — کیم — کانسپت (سطح مقایسه) — ${name}`,
      defs: conceptDefs(''),
    });
    fs.writeFileSync(new URL(`../svg/concept-${key}-${view}.svg`, import.meta.url), doc);
    console.log(`✓ concept-${key}-${view}.svg`);
  }
}

// ═══ شیت مقایسه — سه کانسپت روی کاغذ Aizen ═══
const W = 1380, H = 700;
const paper = `<rect width="${W}" height="${H}" fill="#faf7ef"/>`;
const frame = `<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="#173049" stroke-width="2.5"/>`;
const lbl = (x, y, t, size = 20, fill = '#173049', w = '800') =>
  `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="middle" direction="rtl">${t}</text>`;

let cols = '';
const colX = [250, 690, 1130];
let i = 0;
for (const [key, { build }] of Object.entries(CONCEPTS)) {
  cols += G('', `translate(${colX[i] - 150} 80) scale(0.96)`, build(`c${i}-`, SMILE));
  i++;
}
const defsAll = conceptDefs('c0-') + conceptDefs('c1-') + conceptDefs('c2-');

let labels = '';
labels += lbl(colX[0], 668, 'A — تویین‌تیل + جاکت جوگوری', 18);
labels += lbl(colX[0], 690, 'اتگوروم سرخ + دنگ‌گی — دانشجوی کره‌ایِ درخشان', 13, '#5a5347', '400');
labels += lbl(colX[1], 668, 'B — موج بلند + هودی', 18);
labels += lbl(colX[1], 690, 'ورزشی-درخشان؛ زن‌های قرمز', 13, '#5a5347', '400');
labels += lbl(colX[2], 668, 'C — باب موجی + یقهٔ ملوانی', 18);
labels += lbl(colX[2], 690, 'مدرسه‌ای-ترندی؛ دستمال گردن سرخ', 13, '#5a5347', '400');

const sheet = svgDoc(`0 0 ${W} ${H + 40}`, `
${paper}${frame}
${lbl(W / 2, 52, 'HANASO — کیم (キム) — شخصیت چهارم — سه کانسپت', 24)}
${lbl(W / 2, 78, 'دانشجوی کره‌ایِ درخشان و هم‌ردهٔ سورا · سبک خانوادهٔ هانا/یامادا/سورا (جوهر گرم، سه‌وزن خط، چشم هم‌ساختار) · فقط نیم‌تنه', 13, '#5a5347', '400')}
${cols}${labels}
`, { title: 'HANASO — کیم — مقایسهٔ کانسپت‌ها', desc: 'سه کانسپت A/B/C برای انتخاب', defs: defsAll });
fs.writeFileSync(new URL('../svg/concepts-comparison.svg', import.meta.url), sheet);
console.log('✓ concepts-comparison.svg');
