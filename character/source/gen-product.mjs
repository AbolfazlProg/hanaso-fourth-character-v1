// gen-product.mjs — ماکت محصول: صحنهٔ دیالوگ واقعی کیم در کارت مکالمهٔ اپ
// اجرا: node gen-product.mjs
import fs from 'node:fs';
import { svgDoc, G } from './core.mjs';
import { headDefs } from './kim-head.mjs';
import { characterFront } from './kim-body.mjs';

// خط واقعی کیم از first-meeting-01 (l12 — لنگر یونیت 02-2 «キムさんの紹介»)
const LINE_JA = 'はじめまして、キムです';
const LINE_JA2 = 'かんこくから きました';
const LINE_FA = 'از آشنایی‌تان خوشبختم؛ کیم هستم. از کره آمده‌ام.';
const RUBY = 'かんこくから きました = از کره آمده‌ام';

const KIM = characterFront({
  browDyL: -1.5, browRotL: 2, browDyR: -1.5, browRotR: -2,
  eyeOpenL: 0.84, eyeOpenR: 0.84, squint: 0.5, pupilScale: 1.02, gaze: [1.2, -0.4],
  mouthKind: 'smile-open', mouthOpen: 0.8, blush: 0.15, extras: [], mouthAll: false,
});

const lblFa = (x, y, t, size, fill, w = '400') =>
  `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}" text-anchor="start" direction="rtl">${t}</text>`;
const lblJa = (x, y, t, size, fill, w = '700') =>
  `<text x="${x}" y="${y}" font-family="'Noto Sans JP', system-ui, sans-serif" font-size="${size}" font-weight="${w}" fill="${fill}">${t}</text>`;

// ═══ دسکتاپ ۱۲۸۰×۸۰۰ — صحنهٔ مکالمه روی کاغذ Aizen ═══
const DW = 1280, DH = 800;
const desktop = svgDoc(`0 0 ${DW} ${DH}`, `
<rect width="${DW}" height="${DH}" fill="#faf7ef"/>
<rect x="0" y="0" width="${DW}" height="64" fill="#173049"/>
${lblFa(DW - 28, 40, 'هاناسو — فصل ۰۲ · یونیت ۰۲-۲: معارفهٔ کیم', 20, '#faf7ef', '800')}
<text x="28" y="40" font-family="system-ui" font-size="14" fill="#c9d8e4">HANASO · chapter 02 · unit 02-2</text>

<!-- نوار مراحل -->
<rect x="0" y="64" width="${DW}" height="6" fill="#e8e2d2"/>
<rect x="${DW - 300}" y="64" width="300" height="6" fill="#6b4a7a"/>

<!-- کارت مکالمهٔ نیلی -->
<rect x="90" y="110" width="1100" height="560" rx="18" fill="#16324a"/>
<rect x="90" y="110" width="1100" height="560" rx="18" fill="none" stroke="#0e2233" stroke-width="3"/>
<defs><linearGradient id="pcard" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1d3d59"/><stop offset="1" stop-color="#122a3e"/>
</linearGradient></defs>
<rect x="90" y="110" width="1100" height="560" rx="18" fill="url(#pcard)" opacity="0.85"/>

<!-- شخصیت — سمت چپ کارت، هم‌مقیاس صحنه -->
${G('', 'translate(115 140) scale(0.95)', KIM)}

<!-- حباب گویندهٔ speaker-4 (بنفش روشن روی نیلی) -->
<rect x="545" y="190" width="575" height="310" rx="16" fill="#c9aede"/>
<rect x="545" y="190" width="575" height="310" rx="16" fill="none" stroke="#6b4a7a" stroke-width="3"/>
<path d="M545 300 L515 330 L545 350 Z" fill="#c9aede" stroke="#6b4a7a" stroke-width="3" stroke-linejoin="round"/>
${lblFa(1095, 234, 'کیم', 22, '#241631', '800')}
<text x="1095" y="262" font-family="system-ui" font-size="12" fill="#3f2d52" text-anchor="start" direction="rtl">キム · companion-3</text>
${lblJa(585, 322, LINE_JA, 36, '#241631', '800')}
${lblJa(585, 366, LINE_JA2, 36, '#241631', '800')}
${lblFa(1095, 408, LINE_FA, 22, '#31223f', '600')}
${lblFa(1095, 446, RUBY, 14, '#4a3763', '400')}

<!-- کنترل پخش -->
<circle cx="620" cy="580" r="28" fill="#6b4a7a"/>
<path d="M611 564 L643 580 L611 596 Z" fill="#faf7ef"/>
${lblFa(1095, 575, 'پخش صدا', 16, '#c9d8e4', '700')}
${lblFa(1095, 599, '春日部つむぎ · F0≈255Hz — بالاترین زیرِ گروه', 12, '#8ba6bd', '400')}

<!-- نوار پیشرفت دیالوگ — RTL: پرشدگی از راست (۱۲ از ۱۴ ≈ ۸۶٪) -->
<rect x="585" y="635" width="510" height="8" rx="4" fill="#0e2233"/>
<rect x="657" y="635" width="438" height="8" rx="4" fill="#c9aede"/>
${lblFa(1095, 664, 'خط ۱۲ از ۱۴ · سرعت ۱٫۰× · زیرنویس فارسی: روشن', 13, '#8ba6bd', '400')}
`, { title: 'HANASO — کیم — ماکت محصول دسکتاپ', desc: 'صحنهٔ مکالمهٔ فصل ۲ — ورود کیم', defs: headDefs('k-') });
fs.writeFileSync(new URL('../svg/product-desktop.svg', import.meta.url), desktop);
console.log('✓ product-desktop.svg');

// ═══ موبایل ۳۹۰×۸۴۴ ═══
const MW = 390, MH = 844;
const mobile = svgDoc(`0 0 ${MW} ${MH}`, `
<rect width="${MW}" height="${MH}" fill="#faf7ef"/>
<rect x="0" y="0" width="${MW}" height="56" fill="#173049"/>
${lblFa(MW - 16, 36, 'یونیت ۰۲-۲: معارفهٔ کیم', 17, '#faf7ef', '800')}
<rect x="0" y="56" width="${MW}" height="5" fill="#e8e2d2"/>
<rect x="${MW - 90}" y="56" width="90" height="5" fill="#6b4a7a"/>

<!-- کارت مکالمه -->
<rect x="14" y="80" width="362" height="560" rx="16" fill="#16324a"/>
<defs><linearGradient id="mcard" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#1d3d59"/><stop offset="1" stop-color="#122a3e"/>
</linearGradient></defs>
<rect x="14" y="80" width="362" height="560" rx="16" fill="url(#mcard)" opacity="0.85"/>

<!-- شخصیت — بالا و مرکز (چیدمان موبایل — مرکز صفحه) -->
${G('', 'translate(15 88) scale(0.6)', KIM)}

<!-- حباب گوینده -->
<rect x="34" y="392" width="322" height="184" rx="14" fill="#c9aede"/>
<rect x="34" y="392" width="322" height="184" rx="14" fill="none" stroke="#6b4a7a" stroke-width="2.5"/>
<path d="M215 392 L202 340 L248 392 Z" fill="#c9aede" stroke="#6b4a7a" stroke-width="2.5" stroke-linejoin="round"/>
${lblFa(342, 416, 'کیم · キム', 15, '#241631', '800')}
${lblJa(52, 452, LINE_JA, 22, '#241631', '800')}
${lblJa(52, 484, LINE_JA2, 22, '#241631', '800')}
${lblFa(342, 512, 'از آشنایی‌تان خوشبختم؛ کیم هستم.', 13.5, '#31223f', '600')}
${lblFa(342, 536, 'از کره آمده‌ام.', 13.5, '#31223f', '600')}
${lblFa(342, 562, RUBY, 10.5, '#4a3763', '400')}

<!-- کنترل — داخل کارت -->
<circle cx="70" cy="612" r="20" fill="#6b4a7a"/>
<path d="M64 600 L86 612 L64 624 Z" fill="#faf7ef"/>
<rect x="112" y="608" width="240" height="9" rx="4.5" fill="#0e2233"/>
<rect x="146" y="608" width="206" height="9" rx="4.5" fill="#c9aede"/>
${lblFa(342, 634, 'خط ۱۲ از ۱۴ · سرعت ۱٫۰× · زیرنویس: روشن', 10.5, '#c9d8e4', '400')}

<!-- ناوبری پایین -->
<rect x="0" y="776" width="${MW}" height="68" fill="#ffffff"/>
<rect x="0" y="776" width="${MW}" height="2" fill="#d8d0c0"/>
${lblFa(MW / 2, 812, 'مسیر یادگیری', 13, '#5a5347', '700', 'middle')}
${lblFa(MW / 2, 834, 'فصل ۰۲ — گفتار پایه', 11, '#8a8072', '400', 'middle')}
`, { title: 'HANASO — کیم — ماکت محصول موبایل', desc: 'صحنهٔ مکالمه — ۳۹۰px', defs: headDefs('k-') });
fs.writeFileSync(new URL('../svg/product-mobile.svg', import.meta.url), mobile);
console.log('✓ product-mobile.svg');
