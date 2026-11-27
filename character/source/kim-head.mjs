// kim-head.mjs — کیت سر و صورت «کیم» (شخصیت چهارم HANASO)
// کانسپت C منتخب (باب موجی با فرق مورب + یقهٔ ملوانی + دستمال گردن سرخ) پس از دو دور VLM.
// سیستم چشم/ابرو/دهان هم‌خانوادهٔ هانا/یامادا/سورا (کیت یامادا v1.0 — الگوی مرجع خانواده)
// در مقیاس دخترانهٔ جوان — سازگار با کنترلر: همان نام‌گذاری اجزا و همان data-* ها.
// اصلاحات VLM اعمال‌شده: چشم کمی باریک‌تر از سورا (rx 12.6 — خوانش سن بالا‌تر) + هایلایت درشت
// (درخشان‌ترین صدا) · چتری مورب با فرق تمیز تک‌خط · هیچ stroke جزئی بسته نمی‌شود (opath).
import { f, smooth, open as opath, catmull, sliver, P, S, G, smoothCircle } from './core.mjs';

// ═══════════ پالت — هم‌جهت خانواده، اکوی speaker-4 ═══════════
export const C = {
  // پوست — هم‌خانواده/هم‌ردهٔ سورا (#F5D3B4)
  skin: '#F5D3B4', skinSh: '#E2B391', skinDeep: '#C99270', skinLine: '#AD7B5C',
  // مو — ماهاگونی-شکلاتی گرم و سرخ‌تر (R4: عمیق‌تر از شکلات هانا در مقیاس بندانگشتی)
  hair: '#46281A', hairSh: '#371D10', hairDeep: '#28130B', hairHi: '#65402A', hairGlow: '#93613E',
  // جوهر — همان خانواده (قهوه‌ای گرم، نه مشکی)
  ink: '#2E2620', lash: '#3A2A1E', inkHair: '#2C2624', inkCloth: '#3E342C',
  brow: '#5C4337',
  // چشم — بنفشک (اکوی مستقیم speaker-4 #6b4a7a — پاسخ چهارم به نیلی Aizen)
  iris: '#7A5E92', irisDeep: '#553F6B', irisGlow: '#AB92C9', pupil: '#221830',
  // لباس
  blouse: '#FCF8EF', blouseSh: '#EDE5D3',
  collar: '#6E4F7E', collarSh: '#593E68', collarDeep: '#463052',
  sleeveBand: '#6E4F7E',
  // نشانهٔ سرخ — چهارمین اکوی سرخ گروه (پاپیون هانا / نوار یامادا / درنای سورا / دستمال گردن کیم)
  red: '#B8472E', redDeep: '#93331E',
  // دهان — خانوادهٔ گرم زنانه
  mouthIn: '#A34A3C', mouthLine: '#A85847', teeth: '#FFFFFF', tongue: '#D97B6C',
};

export function headDefs(idp = '') {
  return `
<linearGradient id="${idp}g-hair" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#59341F"/><stop offset="0.55" stop-color="#46281A"/><stop offset="1" stop-color="#331C0E"/>
</linearGradient>
<radialGradient id="${idp}g-iris" cx="0.5" cy="0.38" r="0.62">
  <stop offset="0" stop-color="#8E72A8"/><stop offset="0.62" stop-color="#70548A"/><stop offset="1" stop-color="#523E68"/>
</radialGradient>
<linearGradient id="${idp}g-face" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#F7D7BA"/><stop offset="0.7" stop-color="#F5D3B4"/><stop offset="1" stop-color="#EBC49F"/>
</linearGradient>
<linearGradient id="${idp}g-lid" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#F7DABC"/><stop offset="1" stop-color="#EFCBAD"/>
</linearGradient>
<linearGradient id="${idp}g-shine" x1="0" y1="0" x2="0" y2="1">
  <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.30"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
</linearGradient>
<radialGradient id="${idp}g-blush" cx="0.5" cy="0.5" r="0.5">
  <stop offset="0" stop-color="#F4A8A2" stop-opacity="0.62"/><stop offset="1" stop-color="#F4A8A2" stop-opacity="0"/>
</radialGradient>`;
}

// ═══════════ چشم دخترانهٔ جوان — ساختار EXACT هانا (v2.2 level-lid)، مقیاس کیم ═══════════
// rx 12.6 (کمی باریک‌تر از سورا 13.6 — خوانش سن بالاتر) + هایلایت اصلی درشت (درخشندگی)
// سازگاری کنترلر: #eye-<s> > #eye-<s>-white(کلیپ) + #eye-<s>-lid > #eye-<s>-lidrot
export function eyeRig({ cx, cy, rx, ry, tilt = 0, look = [0, 0], open = 1, pupilScale = 1, idp = '', side = 'l', sq = 1, lidTilt = 0, squint = 0 }) {
  const id = `${idp}eye-${side}`;
  const eo = side === 'l' ? -1 : 1;
  const reveal = Math.max(0, Math.min(0.3, open - 1));
  // — الگوی هانا: گوشهٔ داخلی تراز، مرکز/قله هم‌ارتفاع، مژه رو‌به‌بیرون سنگین‌تر —
  const E = [
    [cx - eo * rx * 0.86, cy - ry * 0.36, 0.30],
    [cx - eo * rx * 0.36, cy - ry * 0.82, 0.55],
    [cx + eo * rx * 0.10, cy - ry * 0.90, 0.66],
    [cx + eo * rx * 0.46, cy - ry * 0.90, 0.78],
    [cx + eo * rx * 0.97, cy - ry * 0.42, 0.92],
  ];
  const edgeY = E[2][1];
  const lashTop = E.map(([x, y, h]) => [x, y - h * 0.78]);   // بدون فلیک (هانا v2.2)
  const lashBot = E.map(([x, y, h]) => [x, y + h * 0.30]);
  const lash = smooth([...lashTop, ...lashBot.slice().reverse()]);
  const white = smooth([
    [E[0][0] - eo * rx * 0.03, E[0][1] + 0.55],
    [E[1][0], E[1][1] - 0.34],
    [E[2][0], E[2][1] - 0.34],
    [E[3][0], E[3][1] - 0.34],
    [E[4][0] + eo * rx * 0.05, E[4][1] + 0.30],
    [cx + eo * rx * 0.52, cy + ry * 0.84],
    [cx, cy + ry * 0.98],
    [cx - eo * rx * 0.55, cy + ry * 0.82],
  ]);
  const closedY = cy + ry * 0.98;
  const liftDy = ry * 0.40;
  const closedDy = closedY - edgeY;
  const ir = ry * sq * 0.80 * pupilScale; // عنبیهٔ درشت دخترانه
  const ix = cx + look[0], iy = cy - ry * 0.02 + look[1];
  const winTop = edgeY - 3.2;
  const window = smooth([
    [cx - rx * 1.20, edgeY - 2.8],
    [cx - rx * 0.5, winTop],
    [cx + rx * 0.5, winTop],
    [cx + rx * 1.20, edgeY - 2.8],
    [cx + rx * 0.95, cy + ry * 0.9],
    [cx, cy + ry * 1.05],
    [cx - rx * 0.95, cy + ry * 0.9],
  ]);
  const flapTop = edgeY - closedDy - 6.5;
  const flapBottom = eo < 0 ? lashTop : lashTop.slice().reverse();
  const flapTopPts = [
    [cx - rx * 1.08, flapTop + 3],
    [cx - rx * 0.46, flapTop],
    [cx + rx * 0.46, flapTop],
    [cx + rx * 1.08, flapTop + 3],
  ];
  const flap = `M${f(flapTopPts[0][0])} ${f(flapTopPts[0][1])} ${catmull([...flapTopPts, flapBottom[0]])} ${catmull(flapBottom)} ${catmull([flapBottom[flapBottom.length - 1], flapTopPts[0]])} Z`;
  const lidDy = -reveal * liftDy + (1 - Math.min(1, open)) * closedDy;
  const wsy = 1 + reveal * 0.3;
  const whiteT = wsy !== 1 ? `translate(0 ${f(cy)}) scale(1 ${f(wsy)}) translate(0 ${f(-cy)})` : '';
  const parts = [];
  parts.push(G(`${id}-white`, whiteT,
    `<clipPath id="${id}-clip"><path d="${white}"/></clipPath>` +
    P(white, '#FFFFFF') +
    G(`${id}-iris-pos`, `translate(${f(ix)} ${f(iy)})`, G(`${id}-iris`, '',
      P(smoothCircle(0, 0, ir), `url(#${idp}g-iris)`) +
      P(`M${f(-ir)} ${f(-ir * 0.08)} C${f(-ir * 0.9)} ${f(-ir * 0.8)} ${f(ir * 0.9)} ${f(-ir * 0.8)} ${f(ir)} ${f(-ir * 0.08)} C${f(ir * 0.8)} ${f(-ir * 0.4)} ${f(-ir * 0.8)} ${f(-ir * 0.4)} ${f(-ir)} ${f(-ir * 0.08)} Z`, '#221830', 'opacity="0.24"') +
      S(smoothCircle(0, 0, ir - 0.5), C.irisDeep, 1, 'opacity="0.45"') +
      P(smoothCircle(0, 0, ir * 0.46), C.pupil) +
      P(smoothCircle(-ir * 0.32, -ir * 0.38, ir * 0.24), '#FFFFFF', 'opacity="0.95"') +
      P(smoothCircle(ir * 0.26, ir * 0.34, ir * 0.13), '#FFFFFF', 'opacity="0.8"') +
      P(smoothCircle(0, ir * 0.62, ir * 0.14), C.irisGlow, 'opacity="0.6"')
    )),
    `clip-path="url(#${id}-clip)" data-wsy="${f(wsy)}"`));
  parts.push(G(`${id}-lower`, `translate(0 ${f(-squint * 3.0)})`,
    S(opath([[cx + eo * rx * 0.44, cy + ry * 0.82], [cx - eo * rx * 0.06, cy + ry * 1.00], [cx - eo * rx * 0.46, cy + ry * 0.80]]), C.skinLine, 1.1, 'opacity="0.55"') +
    (squint > 0.3 ? S(opath([[cx + eo * rx * 0.38, cy + ry * 1.14], [cx - eo * rx * 0.05, cy + ry * 1.24], [cx - eo * rx * 0.40, cy + ry * 1.12]]), C.skinLine, 1.2, `opacity="${f(Math.min(0.42, (squint - 0.3) * 1.05))}"`) : ''),
    `data-squint-px="3.0"`));
  parts.push(G(`${id}-lidclip`, '',
    `<clipPath id="${id}-lidwin"><path d="${window}"/></clipPath>` +
    G(`${id}-lid`, `translate(0 ${f(lidDy)})`,
      G(`${id}-lidrot`, lidTilt ? `rotate(${f(lidTilt)} ${f(cx)} ${f(edgeY)})` : '',
        P(flap, `url(#${idp}g-lid)`) +
        P(lash, C.lash),
        `data-origin="${f(cx)} ${f(edgeY)}"`),
      `data-lid-closed-dy="${f(closedDy)}" data-lid-lift-dy="${f(liftDy)}"`),
    `clip-path="url(#${id}-lidwin)"`));
  return G(id, `rotate(${f(tilt)} ${f(cx)} ${f(cy)})`, parts.join(''), `data-tilt="${f(tilt)}" data-origin="${f(cx)} ${f(cy)}"`);
}

// ═══════════ ابرو — دخترانهٔ جوان: باریک، قوس نرم، هم‌عرض دو طرف ═══════════
export function browRig({ cx, cy, w = 23, flip = 1, dy = 0, rot = 0, idp = '', side = 'l' }) {
  const cl = flip === 1
    ? [[cx - w * 0.5, cy + 0.6], [cx - w * 0.15, cy - 1.9], [cx + w * 0.15, cy - 2.0], [cx + w * 0.5, cy - 0.2]]
    : [[cx - w * 0.5, cy - 0.2], [cx - w * 0.15, cy - 2.0], [cx + w * 0.15, cy - 1.9], [cx + w * 0.5, cy + 0.6]];
  const hh = [1.0, 2.0, 2.1, 1.05];   // تیغهٔ باریک جوان
  const top = cl.map(([x, y], i) => [x, y - hh[i]]);
  const bot = cl.map(([x, y], i) => [x, y + hh[i]]);
  const d = smooth([...top, ...bot.reverse()]);
  return G(`${idp}brow-${side}`, `translate(0 ${f(dy)}) rotate(${f(rot)} ${f(cx)} ${f(cy)})`,
    P(d, C.brow) +
    S(smooth([...top.map(([x, y]) => [x, y - 0.2]), ...bot.reverse().map(([x, y]) => [x, y - 0.2])]), C.hairDeep, 1.0, 'opacity="0.35"'),
    `data-origin="${f(cx)} ${f(cy)}"`);
}

// ═══════════ بینی — دکمه‌ای جوان (الگوی هانا v2.3: گوه + زیرقوس، بدون خط پل) ═══════════
export function nose(cx, cy) {
  return P(smooth([[cx - 4.8, cy + 0.5], [cx - 2.7, cy + 2.8], [cx + 1.3, cy + 3.1], [cx + 4.6, cy + 1.6], [cx + 3.6, cy - 0.6], [cx + 0.7, cy - 1.3], [cx - 2.9, cy - 0.7]]), C.skinDeep, 'opacity="0.55"') +
    S(opath([[cx - 4.2, cy + 4.1], [cx, cy + 5.4], [cx + 4.2, cy + 4.1]]), C.skinLine, 1.9, 'opacity="0.55"') +
    P(smoothCircle(cx - 1.5, cy - 1.7, 1.2, true), '#FFF6EC', 'opacity="0.75"');
}

// ═══════════ دهان — همان خانوادهٔ شکل‌ها (زبان احساسی «درخشانِ مؤدب») ═══════════
export function mouthShape(kind, { cx = 300, cy = 261, w = 33, open = 1 }) {
  const hw = w / 2;
  const k = kind;
  if (k === 'line-soft') return { stroke: S(opath([[cx - hw * 0.7, cy - 0.3], [cx, cy + 1.8], [cx + hw * 0.7, cy - 0.3]]), C.mouthLine, 2.3), fill: '' };
  if (k === 'line-tilted') return { stroke: S(opath([[cx - hw * 0.7, cy + 2], [cx, cy + 1], [cx + hw * 0.7, cy - 2.6]]), C.mouthLine, 2.3), fill: '' };
  if (k === 'smile') return { stroke: '', fill:
    P(smooth([[cx - hw * 0.82, cy - 0.5], [cx - hw * 0.48, cy + 1.3], [cx, cy + 2.2], [cx + hw * 0.48, cy + 1.3], [cx + hw * 0.82, cy - 0.5], [cx + hw * 0.55, cy + 2.9], [cx, cy + 5.0], [cx - hw * 0.55, cy + 2.9]]), C.mouthLine) };
  if (k === 'smile-big') return { stroke: '', fill:
    P(smooth([[cx - hw * 0.90, cy - 0.8], [cx - hw * 0.46, cy + 1.8], [cx, cy + 2.9], [cx + hw * 0.46, cy + 1.8], [cx + hw * 0.90, cy - 0.8], [cx + hw * 0.58, cy + 3.6], [cx, cy + 6.4], [cx - hw * 0.58, cy + 3.6]]), C.mouthLine) };
  if (k === 'frown') return { stroke: S(opath([[cx - hw * 0.70, cy + 2.6], [cx, cy - 2.4], [cx + hw * 0.70, cy + 2.6]]), C.mouthLine, 2.4), fill: '' };
  if (k === 'frown-flat') return { stroke: S(opath([[cx - hw * 0.7, cy + 2], [cx, cy - 0.5], [cx + hw * 0.7, cy + 2]]), C.mouthLine, 2.5), fill: '' };
  if (k === 'frown-firm') return { stroke: S(opath([[cx - hw * 0.72, cy + 3.2], [cx, cy - 3.0], [cx + hw * 0.72, cy + 3.2]]), C.mouthLine, 2.8), fill: '' };
  if (k === 'line-pressed') return { stroke: S(opath([[cx - hw * 0.58, cy + 0.7], [cx, cy + 1.7], [cx + hw * 0.58, cy + 0.7]]), C.mouthLine, 2.4), fill: '' };
  if (k === 'squiggle') return { stroke: S(opath([[cx - hw * 0.8, cy + 1], [cx - hw * 0.35, cy - 3], [cx + hw * 0.1, cy + 2], [cx + hw * 0.5, cy - 2], [cx + hw * 0.85, cy + 1.5]]), C.mouthLine, 2.3), fill: '' };
  if (k === 'wavy') return { stroke: S(opath([[cx - hw * 0.75, cy], [cx - hw * 0.3, cy - 3.4], [cx + hw * 0.2, cy + 2.4], [cx + hw * 0.75, cy - 1]]), C.mouthLine, 2.3), fill: '' };
  if (k === 'smile-open') {
    const o = 9 * open;
    return { stroke: '', fill:
      P(smooth([[cx - hw * 0.85, cy - 1], [cx, cy + 3], [cx + hw * 0.85, cy - 1], [cx + hw * 0.62, cy + o], [cx, cy + o + 3.4], [cx - hw * 0.62, cy + o]]), C.mouthIn) +
      P(smooth([[cx - hw * 0.72, cy], [cx, cy + 2.6], [cx + hw * 0.72, cy], [cx + hw * 0.6, cy + o * 0.34], [cx, cy + o * 0.42], [cx - hw * 0.6, cy + o * 0.34]]), C.teeth) +
      P(smooth([[cx - hw * 0.4, cy + o * 0.72], [cx, cy + o * 0.66], [cx + hw * 0.4, cy + o * 0.72], [cx, cy + o + 2.6]]), C.tongue, 'opacity="0.9"')
    };
  }
  if (k === 'o-small' || k === 'o-big') {
    const r = (k === 'o-big' ? 10 : 6.2) * Math.max(0.5, open);
    const my = cy - 2;
    return { stroke: '', fill: P(smooth([[cx, my - r * 0.9], [cx + r * 0.72, my], [cx, my + r * 1.05], [cx - r * 0.72, my]]), C.mouthIn) + P(smooth([[cx - r * 0.34, my - r * 0.5], [cx, my - r * 0.74], [cx + r * 0.1, my - r * 0.2]]), C.teeth, 'opacity="0.9"') };
  }
  return { stroke: S(opath([[cx - hw * 0.7, cy], [cx, cy + 2.4], [cx + hw * 0.7, cy]]), C.mouthLine, 2.6), fill: '' };
}

export const MOUTH_KINDS = ['line-soft', 'line-tilted', 'line-pressed', 'smile', 'smile-big', 'smile-open', 'o-small', 'o-big', 'frown', 'frown-flat', 'frown-firm', 'squiggle', 'wavy'];

export function mouthRig(params, { cx = 300, cy = 261, w = 33, idp = '', all = false } = {}) {
  const { kind = 'line-soft', open = 1 } = params;
  if (all) {
    const kids = MOUTH_KINDS.map(k => {
      const { stroke, fill } = mouthShape(k, { cx, cy, w, open });
      return G(`${idp}mouth-${k}`, '', (fill || '') + (stroke || ''), k === kind ? '' : 'opacity="0"');
    }).join('');
    return G(`${idp}mouth`, '', kids);
  }
  const { stroke, fill } = mouthShape(kind, { cx, cy, w, open });
  return G(`${idp}mouth`, '', (fill || '') + (stroke || ''));
}

// ═══════════ Extras — همان زبان علائم خانواده ═══════════
export function extras(list, { idp = '' } = {}) {
  const out = [];
  for (const e of list) {
    if (e === 'sweat-drop') out.push(G(`${idp}x-sweat`, '',
      P(smooth([[366, 172], [372, 186], [376, 195], [369, 201], [361, 195], [364, 186]]), '#A8D8E8', 'opacity="0.92"') +
      S(opath([[367, 178], [365, 188]]), '#FFFFFF', 1.6, 'opacity="0.9"')));
    if (e === 'surprise-lines') out.push(G(`${idp}x-surp`, '',
      S(opath([[243, 146], [237, 137]]), '#C9A227', 1.8) +
      S(opath([[256, 136], [254, 125]]), '#C9A227', 1.8) +
      S(opath([[358, 148], [364, 139]]), '#C9A227', 1.8) +
      S(opath([[350, 134], [353, 123]]), '#C9A227', 1.8)));
    if (e === 'question-mark') out.push(G(`${idp}x-question`, '',
      S(opath([[365, 166], [365, 162.5], [368.5, 160.5], [370.5, 163], [368.5, 165.5], [366, 166.5], [366, 170]]), C.ink, 2.2) +
      P(smoothCircle(366.3, 174.2, 1.5), C.ink)));
    if (e === 'thought-bubble') out.push(G(`${idp}x-thought`, '',
      P(smoothCircle(373, 158, 8), '#FFFFFF', 'opacity="0.85" stroke="#D8CFC0" stroke-width="1.2"') +
      P(smoothCircle(360, 172, 4), '#FFFFFF', 'opacity="0.85" stroke="#D8CFC0" stroke-width="1"') +
      P(smoothCircle(353, 181, 2.2), '#FFFFFF', 'opacity="0.85" stroke="#D8CFC0" stroke-width="0.9"')));
    if (e === 'listening-note') out.push(G(`${idp}x-note`, '',
      P(smoothCircle(371, 155, 4.2), C.ink) +
      S(opath([[375, 155], [375, 140]]), C.ink, 1.9) +
      S(opath([[375, 140], [380.5, 142.6]]), C.ink, 1.9)));
  }
  return out.join('');
}
