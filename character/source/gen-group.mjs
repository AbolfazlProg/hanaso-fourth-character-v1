// gen-group.mjs — ترکیب گروهی: کیم کنار مرجع (یامادا) + کوارتت کامل گروه
// اجرا: node gen-group.mjs
// هانا، یامادا و سورا فقط embed می‌شوند (فایل‌هایشان دست‌نخورده) — مسیرها با env قابل تغییر
import fs from 'node:fs';
import { svgDoc, G } from './core.mjs';
import { headDefs } from './kim-head.mjs';
import { characterFront } from './kim-body.mjs';

const HANA_PATH = process.env.HANA_BUST ?? '/home/z/my-project/work/char4/hana/design-lab/characters/main-character-code-v1/character/svg/hanaso-hana-bust.svg';
const YAMADA_PATH = process.env.YAMADA_BUST ?? '/home/z/my-project/work/char4/yamada/character/svg/hanaso-yamada-bust.svg';
const SORA_PATH = process.env.SORA_BUST ?? '/home/z/my-project/work/char4/sora/character/svg/hanaso-sora-bust.svg';

// — استخراج body/defs از SVG پختهٔ موجود (بدون هیچ تغییری در فایل‌ها)
function extractSvgBody(src) {
  let rest = src.replace(/<\/svg>\s*$/, '').replace(/^<\?xml[^>]*\?>\s*/, '').replace(/^<svg[^>]*>/, '');
  const defsM = rest.match(/<defs>[\s\S]*?<\/defs>/);
  const defs = defsM ? defsM[0] : '';
  rest = rest.replace(/<title[\s\S]*?<\/title>/, '').replace(/<desc[\s\S]*?<\/desc>/, '').replace(/<defs>[\s\S]*?<\/defs>/, '');
  return { defs, body: rest.trim() };
}
const hana = extractSvgBody(fs.readFileSync(HANA_PATH, 'utf8'));
const yamada = extractSvgBody(fs.readFileSync(YAMADA_PATH, 'utf8'));
const sora = extractSvgBody(fs.readFileSync(SORA_PATH, 'utf8'));

const KIM = characterFront({
  browDyL: -1.5, browRotL: 2, browDyR: -1.5, browRotR: -2,
  eyeOpenL: 0.84, eyeOpenR: 0.84, squint: 0.5, pupilScale: 1.02, gaze: [1.2, -0.4],
  mouthKind: 'smile-big', mouthOpen: 1, blush: 0.15, extras: [], mouthAll: false,
});

const W = 980, H = 620;
const paper = `<rect width="${W}" height="${H}" fill="#faf7ef"/>`;
const indigo = `<rect width="${W}" height="${H}" fill="#12253a"/>`;
const frame = (stroke) => `<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="${stroke}" stroke-width="2.5"/>`;
const labelFa = (x, y, t, fill) => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="20" font-weight="800" fill="${fill}" text-anchor="middle" direction="rtl">${t}</text>`;
const labelSm = (x, y, t, fill) => `<text x="${x}" y="${y}" font-family="system-ui, sans-serif" font-size="13" font-weight="400" fill="${fill}" text-anchor="middle" direction="rtl">${t}</text>`;

// ═══ دوئو: کیم + یامادا (مرجع سبک) روی کاغذ Aizen ═══
const duoPaper = svgDoc(`0 0 ${W} ${H}`, `
${paper}${frame('#173049')}
${labelFa(W / 2, 52, 'کیم + یامادا (مرجع سبک) — هم‌مقیاس، یک دنیای تصویری', '#173049')}
${G('', 'translate(60 70) scale(0.92)', yamada.body)}
${G('', 'translate(480 70) scale(0.92)', KIM)}
${labelFa(230, 600, 'یامادا — استاد کافه', '#173049')}
${labelFa(650, 600, 'کیم — دانشجوی کره‌ای', '#173049')}
`, { title: 'HANASO — کیم کنار مرجع — کاغذ Aizen', desc: 'شخصیت چهارم کنار شخصیت دوم (مرجع)', defs: yamada.defs + headDefs('k-') });

// ═══ دوئو روی نیلی — صحنهٔ مکالمهٔ شب‌کافه ═══
const duoIndigo = svgDoc(`0 0 ${W} ${H}`, `
${indigo}${frame('#c9d8e4')}
${labelFa(W / 2, 52, 'صحنهٔ مکالمه — پس‌زمینهٔ نیلی Aizen', '#c9d8e4')}
${G('', 'translate(60 70) scale(0.92)', yamada.body)}
${G('', 'translate(480 70) scale(0.92)', KIM)}
${labelFa(230, 600, 'یامادا', '#c9d8e4')}
${labelFa(650, 600, 'کیم', '#c9d8e4')}
`, { title: 'HANASO — کیم کنار مرجع — نیلی Aizen', desc: 'خوانایی روی صحنهٔ تیره', defs: yamada.defs + headDefs('k-') });

fs.writeFileSync(new URL('../svg/group-duo-paper.svg', import.meta.url), duoPaper);
console.log('✓ group-duo-paper.svg (کیم + یامادا — مرجع)');
fs.writeFileSync(new URL('../svg/group-duo-indigo.svg', import.meta.url), duoIndigo);
console.log('✓ group-duo-indigo.svg');

// ═══ کوارتت: هانا + یامادا + سورا + کیم — گروه کامل فعلی روی کاغذ ═══
const W4 = 1720, H4 = 668;
const quartet = svgDoc(`0 0 ${W4} ${H4}`, `
<rect width="${W4}" height="${H4}" fill="#faf7ef"/>
<rect x="14" y="14" width="${W4 - 28}" height="${H4 - 28}" fill="none" stroke="#173049" stroke-width="2.5"/>
${labelFa(W4 / 2, 52, 'هانا + یامادا + سورا + کیم — چهار شخصیت، یک خانواده', '#173049')}
${G('', 'translate(46 70) scale(0.9)', hana.body)}
${G('', 'translate(436 70) scale(0.9)', yamada.body)}
${G('', 'translate(826 70) scale(0.9)', sora.body)}
${G('', 'translate(1216 70) scale(0.9)', KIM)}
${labelFa(196, 634, 'هانا — شخصیت مرکزی', '#173049')}
${labelFa(586, 634, 'یامادا — استاد کافه', '#173049')}
${labelFa(976, 634, 'سورا — دانشجوی چینی', '#173049')}
${labelFa(1366, 634, 'کیم — دانشجوی کره‌ای', '#173049')}
${labelSm(W4 / 2, 656, 'چهار عنبیه: کهربایی · سرمه‌ای · خزه‌ای · بنفشک — چهار اسیدیتی: سیج · اسپرسو · زیتونی · بنفش — یک اکوی سرخ: پاپیون · نوار · درنا · دستمال گردن', '#5a5347')}
`, { title: 'HANASO — کوارتت — کاغذ Aizen', desc: 'چهار شخصیت هم‌خانواده', defs: hana.defs + yamada.defs + sora.defs + headDefs('k-') });
fs.writeFileSync(new URL('../svg/group-quartet-paper.svg', import.meta.url), quartet);
console.log('✓ group-quartet-paper.svg (هانا + یامادا + سورا + کیم)');

// ═══ کوارتت روی نیلی ═══
const quartetIndigo = svgDoc(`0 0 ${W4} ${H4}`, `
<rect width="${W4}" height="${H4}" fill="#12253a"/>
<rect x="14" y="14" width="${W4 - 28}" height="${H4 - 28}" fill="none" stroke="#c9d8e4" stroke-width="2.5"/>
${labelFa(W4 / 2, 52, 'صحنهٔ گروهی — نیلی Aizen', '#c9d8e4')}
${G('', 'translate(46 70) scale(0.9)', hana.body)}
${G('', 'translate(436 70) scale(0.9)', yamada.body)}
${G('', 'translate(826 70) scale(0.9)', sora.body)}
${G('', 'translate(1216 70) scale(0.9)', KIM)}
${labelFa(196, 634, 'هانا', '#c9d8e4')}
${labelFa(586, 634, 'یامادا', '#c9d8e4')}
${labelFa(976, 634, 'سورا', '#c9d8e4')}
${labelFa(1366, 634, 'کیم', '#c9d8e4')}
`, { title: 'HANASO — کوارتت — نیلی Aizen', desc: 'خوانایی گروه روی صحنهٔ تیره', defs: hana.defs + yamada.defs + sora.defs + headDefs('k-') });
fs.writeFileSync(new URL('../svg/group-quartet-indigo.svg', import.meta.url), quartetIndigo);
console.log('✓ group-quartet-indigo.svg');
