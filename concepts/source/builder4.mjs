// builder4.mjs — مونتاژ سه کانسپت «کیم» (شخصیت چهارم HANASO)
// چهره/چشم/پوست مشترک (قواعد خانواده)؛ مو/لباس/نشانه متغیر بین A/B/C.
// z-order: تنه → موی پشت (+ دم‌ها) → گوش → صورت → اجزا → موی جلو (+ نشانه‌ها)
import { f, smooth, open as opath, catmull, sliver, tube, P, S, G, smoothCircle } from './core.mjs';
import { C, eyeConcept, browConcept, noseConcept, mouthConcept, daenggi } from './kit4.mjs';

const INKH = C.inkHair, INKC = C.inkCloth;

// ═══════════ ریتم عمودی صورت — هم‌تراز خانواده (هانا/یامادا/سورا)، پلکان جوان ═══════════
// موی بالا ۱۳۳-۱۳۴ | خط رویش ~۱۸۵ | ابرو ۲۰۲.۵ | چشم ۲۱۸ | بینی ۲۳۶ | دهان ۲۶۱ | چانه ۲۶۹
export const GEOM = {
  eyes: { cxL: 273, cxR: 327, cy: 218, rx: 13.0, ry: 9.8 },
  brows: { cy: 202.5, w: 23 },
  nose: 236,
  mouth: { cy: 261, w: 33 },
};

// صورت — بیضیِ قلب‌گونِ جوان (عرض ~۱۰۲)
export const FACE = [
  [300, 147], [319, 151], [335, 160], [347, 177], [352, 197], [353, 216], [350, 234], [345, 248], [334, 259], [318, 266],
  [300, 269], [282, 266], [266, 259], [255, 248], [250, 234], [247, 216], [248, 197], [253, 177], [265, 160], [281, 151],
];

// ═══════════ صورت مشترک (بدون مو) ═══════════
export function faceShared(idp = '', opts = {}) {
  const gaze = opts.gaze || [0, 0];
  const mouthKind = opts.mouthKind || 'smile';
  const blush = opts.blush ?? 0.15;
  const FACE_INK = '#AD7B5C';
  const parts = [];
  parts.push(G(`${idp}ears`, '',
    P(smooth([[244, 208], [252, 206], [255, 218], [251, 230], [244, 231], [241, 219]]), C.skin) +
    S(smooth([[244, 208], [252, 206], [255, 218], [251, 230], [244, 231], [241, 219]]), C.skinLine, 1.6) +
    P(smooth([[356, 208], [348, 206], [345, 218], [349, 230], [356, 231], [359, 219]]), C.skin) +
    S(smooth([[356, 208], [348, 206], [345, 218], [349, 230], [356, 231], [359, 219]]), C.skinLine, 1.6)));
  parts.push(G(`${idp}face`, '',
    P(smooth(FACE), `url(#${idp}g-face)`) +
    S(smooth(FACE), FACE_INK, 1.6) +
    P(sliver([[254, 212], [251, 232], [258, 248]], 7), C.skinSh, 'opacity="0.25"') +
    P(sliver([[346, 212], [349, 232], [342, 248]], 7), C.skinSh, 'opacity="0.25"')));
  if (blush > 0.02) {
    parts.push(G(`${idp}blush`, '',
      P(smoothCircle(258, 242, 11, true), `url(#${idp}g-blush)`) +
      P(smoothCircle(342, 242, 11, true), `url(#${idp}g-blush)`), `opacity="${f(Math.min(1, blush))}"`));
  }
  parts.push(eyeConcept({ cx: GEOM.eyes.cxL, cy: GEOM.eyes.cy, rx: GEOM.eyes.rx, ry: GEOM.eyes.ry, tilt: 3, look: gaze, idp, side: 'l' }));
  parts.push(eyeConcept({ cx: GEOM.eyes.cxR, cy: GEOM.eyes.cy, rx: GEOM.eyes.rx, ry: GEOM.eyes.ry, tilt: -3, look: gaze, idp, side: 'r' }));
  parts.push(browConcept({ cx: GEOM.eyes.cxL + 1, cy: GEOM.brows.cy, w: GEOM.brows.w, flip: 1, idp, side: 'l' }));
  parts.push(browConcept({ cx: GEOM.eyes.cxR - 1, cy: GEOM.brows.cy, w: GEOM.brows.w, flip: -1, idp, side: 'r' }));
  parts.push(G(`${idp}nose`, '', noseConcept(300, GEOM.nose)));
  parts.push(G(`${idp}mouth`, '', mouthConcept(mouthKind, { cx: 300, cy: GEOM.mouth.cy, w: GEOM.mouth.w })));
  return parts.join('');
}

// گردن جوان + سایهٔ فک (الگوی خانواده)
export function neckShared(idp = '') {
  return G(`${idp}neck`, '',
    P(smooth([[287, 256], [313, 256], [315, 266], [317, 286], [283, 286], [285, 266]]), C.skin) +
    S(opath([[287, 256], [285, 266], [283, 286]]), '#AD7B5C', 1.6) +
    S(opath([[313, 256], [315, 266], [317, 286]]), '#AD7B5C', 1.6) +
    P(smooth([[292, 259], [300, 264], [308, 259], [310, 266], [300, 271], [290, 266]]), C.skinSh, 'opacity="0.28"'));
}

// ═══════════════════════════════════════════════════════════════
// کانسپت A — «تویین‌تیل + چتری پرده‌ای + جاکت جوگوریِ بنفش + اتگوروم» — پیشنهاد اصلی
// ═══════════════════════════════════════════════════════════════
export function hairBackA(idp = '') {
  // جمجمهٔ کوتاه (دم‌ها بالا جمع می‌شوند) + دو دمِ لوله‌ای بلند روی شانه‌ها
  const mass = [
    [300, 133], [324, 137], [340, 148], [350, 164], [353, 182], [354, 200], [353, 214], [350, 224], [346, 230],
    [300, 236], [254, 230], [250, 224], [247, 214], [246, 200], [247, 182], [250, 164], [260, 148], [276, 137],
  ];
  // دم‌ها — لولهٔ باریک‌شونده با موج؛ ریشه بالا (شقیقه)، جریان بیرون-پایین، نوک در y~385
  const tail = (sx, dir, side) => G(`${idp}hair-tail-${side}`, '',
    P(tube([
      [sx, 184, 15], [sx + dir * 16, 212, 14], [sx + dir * 22, 248, 13], [sx + dir * 18, 288, 12],
      [sx + dir * 10, 328, 11], [sx + dir * 4, 362, 9],
    ]), `url(#${idp}g-hair)`) +
    S(opath([
      [sx + dir * 7.5, 186], [sx + dir * 23, 214], [sx + dir * 29, 250], [sx + dir * 25, 290],
      [sx + dir * 16, 330], [sx + dir * 8.5, 360],
    ]), INKH, 2.0) +
    S(opath([
      [sx - dir * 7.5, 190], [sx + dir * 9, 218], [sx + dir * 15, 252], [sx + dir * 12, 292],
      [sx + dir * 4, 330],
    ]), INKH, 1.6, 'opacity="0.85"') +
    // موج‌های داخلی دم
    S(opath([[sx + dir * 2, 208], [sx + dir * 8, 226], [sx + dir * 4, 244]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[sx + dir * 14, 252], [sx + dir * 8, 272], [sx + dir * 13, 292]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[sx + dir * 6, 300], [sx + dir * 10, 320], [sx + dir * 5, 340]]), C.hairDeep, 1.1, 'opacity="0.45"') +
    // برق ریشهٔ دم
    S(opath([[sx - dir * 2, 192], [sx + dir * 8, 210], [sx + dir * 12, 228]]), C.hairGlow, 2.2, 'opacity="0.5"') +
    daenggi(idp, sx + dir * 3, 190, dir * 18, 1),
    `data-pivot-px="${f(sx + dir * 3)} 190"`);
  return G(`${idp}hair-back`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(mass.slice(0, 8)), INKH, 2.2) +
    S(opath([mass[10], mass[11], mass[12], mass[13], mass[14], mass[15], mass[16], mass[17], mass[0]]), INKH, 2.2),
    'data-pivot-px="300 196"') + tail(251, -1, 'r') + tail(349, 1, 'l');
}

export function hairFrontA(idp = '') {
  // چتری پرده‌ای — وسط باز (V در خط رویش)، دو گونهٔ فرینج مورب به طرفین
  const mass = [
    [300, 133], [322, 136], [339, 146], [349, 163], [353, 183], [354, 200], [352, 212], [348, 220], [344, 224],
    [342, 212], [341, 200],
    [334, 190], [322, 182], [308, 178], [300, 176],
    [292, 178], [278, 182], [266, 190], [258, 200], [257, 212], [255, 220], [251, 224], [247, 220], [245, 212], [246, 200], [248, 182], [252, 163], [262, 146], [279, 136],
  ];
  const outerR = mass.slice(0, 9);
  const fringeR = [mass[9], mass[10], mass[11], mass[12], mass[13]];
  const fringeL = [mass[14], mass[15], mass[16], mass[17], mass[18]];
  const outerL = [mass[19], mass[20], mass[21], mass[22], mass[23], mass[24], mass[25], mass[26], mass[27], mass[28], mass[0]];
  const detail =
    // تارهای جهت‌دار فرینج — خوانش جهتِ پرده
    S(opath([[292, 180], [283, 188], [276, 198]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[308, 180], [317, 188], [324, 198]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    // ریشهٔ وسط — خط ظریف مرز وسط
    S(opath([[300, 172], [300, 178]]), C.hairDeep, 1.1, 'opacity="0.4"') +
    // برق تاج
    P(smooth([[272, 154], [300, 140], [328, 152], [328, 158], [300, 147], [272, 161]]), `url(#${idp}g-shine)`, 'opacity="0.55"') +
    // ریم‌لایت مسی-گرم
    S(opath([[268, 158], [284, 145], [302, 140]]), C.hairGlow, 2.6, 'opacity="0.55"');
  return G(`${idp}hair-front`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(outerR), INKH, 2.2) +
    S(opath(fringeR), INKH, 1.8) +
    S(opath(fringeL), INKH, 1.8) +
    S(opath(outerL), INKH, 2.2) +
    detail,
    'data-pivot-px="300 170"');
}

export function torsoA(idp = '') {
  const B = [];
  // آستین‌های جاکت بنفش — «پشت» تنه (قاعدهٔ Union خانواده)
  const arm = (sideX, dir, side) => G(`${idp}rig-arm-${side}`, '',
    P(smooth([
      [sideX + dir * 13, 322], [sideX + dir * 14, 352], [sideX + dir * 12, 380], [sideX + dir * 11, 402],
      [sideX - dir * 10, 402], [sideX - dir * 9, 376], [sideX - dir * 12, 344], [sideX - dir * 11, 324],
    ]), C.jacket) +
    S(opath([
      [sideX - dir * 11, 324], [sideX - dir * 12, 344], [sideX - dir * 9, 376], [sideX - dir * 10, 402],
    ]), INKC, 2.0) +
    // سرآستین بلوز کرم — لبهٔ مچ جاکت با زیرلایهٔ کرم
    P(smooth([[sideX - dir * 10, 384], [sideX + dir * 11, 384], [sideX + dir * 10.5, 398], [sideX - dir * 9.5, 398]]), C.blouse) +
    S(opath([[sideX - dir * 10, 384], [sideX + dir * 11, 384]]), INKC, 1.5, 'opacity="0.6"') +
    P(sliver([[sideX - dir * 6, 340], [sideX - dir * 7, 372], [sideX - dir * 6, 398]], 5), C.jacketSh, 'opacity="0.35"'),
    `data-pivot-px="${f(sideX)} 328"`);
  B.push(arm(240, 1, 'r'));
  B.push(arm(360, -1, 'l'));
  // بلوز کرم — بدنهٔ زیر (پنل مرکزی پیدا در V جاکت)
  const blouse = [[272, 290], [300, 286], [328, 290], [350, 302], [358, 326], [362, 356], [364, 384], [364, 402], [236, 402], [236, 384], [238, 356], [242, 326], [250, 302]];
  B.push(G(`${idp}rig-chest`, '',
    P(smooth(blouse), C.blouse) +
    S(opath(blouse), INKC, 2.2) +
    // یقهٔ گرد بلوز
    S(opath([[284, 288], [300, 297], [316, 288]]), INKC, 1.8) +
    S(opath([[287, 291], [300, 298.5], [313, 291]]), C.blouseSh, 1.2, 'opacity="0.6"'),
    'data-pivot-px="300 338"'));
  // جاکت جوگوری — دو پنل باز جلو + یقهٔ ایستادهٔ کوتاه
  B.push(G(`${idp}jacket`, '',
    // پنل راستِ بیننده
    P(smooth([[258, 298], [272, 292], [288, 296], [294, 312], [296, 340], [294, 372], [293, 402], [240, 402], [240, 372], [244, 336], [250, 310]]), C.jacket) +
    S(opath([[258, 298], [272, 292], [288, 296], [294, 312], [296, 340], [294, 372], [293, 402]]), INKC, 2.2) +
    S(opath([[293, 402], [240, 402], [240, 372], [244, 336], [250, 310]]), INKC, 2.0, 'opacity="0.85"') +
    // پنل چپِ بیننده
    P(smooth([[342, 298], [328, 292], [312, 296], [306, 312], [304, 340], [306, 372], [307, 402], [360, 402], [360, 372], [356, 336], [350, 310]]), C.jacket) +
    S(opath([[342, 298], [328, 292], [312, 296], [306, 312], [304, 340], [306, 372], [307, 402]]), INKC, 2.2) +
    S(opath([[307, 402], [360, 402], [360, 372], [356, 336], [350, 310]]), INKC, 2.0, 'opacity="0.85"') +
    // یقهٔ ایستادهٔ جوگوری — دو لبهٔ کوتاه مورب کنار گردن
    P(smooth([[284, 288], [294, 290], [297, 300], [288, 299]]), C.jacketSh) +
    S(opath([[284, 288], [294, 290], [297, 300]]), INKC, 1.6) +
    P(smooth([[316, 288], [306, 290], [303, 300], [312, 299]]), C.jacketSh) +
    S(opath([[316, 288], [306, 290], [303, 300]]), INKC, 1.6) +
    // دوخت لبهٔ جلو
    S(opath([[291, 316], [293, 344], [292, 372]]), C.jacketDeep, 1.2, 'opacity="0.5"') +
    S(opath([[309, 316], [307, 344], [308, 372]]), C.jacketDeep, 1.2, 'opacity="0.5"') +
    // سایه‌های نرم پنل‌ها
    P(sliver([[246, 344], [242, 380], [245, 402]], 7), C.jacketDeep, 'opacity="0.45"') +
    P(sliver([[354, 344], [358, 380], [355, 402]], 7), C.jacketDeep, 'opacity="0.5"')));
  // ═══ اتگوروم — رشتهٔ کلاسیک هانبوک: نیم‌گره روی سینه + دو دنباله ═══
  B.push(G(`${idp}otgoreum`, '',
    // بند عبوری: از لبهٔ راستِ بیننده به سمت چپ، روی پنل بلوز
    P(smooth([[296, 306], [304, 310], [310, 318], [312, 326]]), C.red) +
    S(opath([[296, 303.5], [304, 307.5], [310, 315.5], [312, 323.5]]), C.redDeep, 1.1, 'opacity="0.8"') +
    S(opath([[296, 308.5], [304, 312.5], [310, 320.5], [312, 328.5]]), C.redDeep, 1.1, 'opacity="0.8"') +
    // نیم‌گره — گرهٔ کوتاه
    P(smooth([[306, 318], [316, 316], [318, 325], [308, 328]]), C.red) +
    S(smooth([[306, 318], [316, 316], [318, 325], [308, 328], [306, 318]]), C.redDeep, 1.2) +
    // دنبالهٔ بلند — رو به پایین با نوک تیز
    P(smooth([[309, 328], [315, 327], [318, 340], [316, 362], [311, 384], [306, 398], [303, 397], [307, 380], [309, 360], [308, 342], [305, 332]]), C.red) +
    S(opath([[309, 328], [315, 327], [318, 340], [316, 362], [311, 384], [306, 398]]), C.redDeep, 1.1, 'opacity="0.85"') +
    S(opath([[305, 332], [308, 342], [309, 360], [307, 380], [303, 397]]), C.redDeep, 1.1, 'opacity="0.85"') +
    // دنبالهٔ کوتاه
    P(smooth([[305, 328], [299, 330], [296, 342], [298, 358], [295, 368], [292, 367], [294, 352], [293, 340], [297, 332]]), C.red) +
    S(opath([[305, 328], [299, 330], [296, 342], [298, 358], [295, 368]]), C.redDeep, 1.1, 'opacity="0.85"') +
    S(opath([[297, 332], [293, 340], [294, 352], [292, 367]]), C.redDeep, 1.1, 'opacity="0.85"') +
    // برق بند
    S(opath([[307, 332], [310, 348], [310, 366]]), '#D4684F', 1.2, 'opacity="0.6"')));
  // شیب گردن→شانه
  B.push(S(opath([[272, 292], [264, 300], [252, 308]]), C.blouseSh, 2.0, 'opacity="0.4"') +
    S(opath([[328, 292], [336, 300], [348, 308]]), C.blouseSh, 2.0, 'opacity="0.4"'));
  return G(`${idp}rig-torso`, '', B.join(''), 'data-pivot-px="300 500"');
}

export function conceptA(idp = '', opts = {}) {
  return G(`${idp}rig-root`, '',
    neckShared(idp) + torsoA(idp) +
    hairBackA(idp) + faceShared(idp, opts) + hairFrontA(idp));
}

// ═══════════════════════════════════════════════════════════════
// کانسپت B — «موج بلند آزاد + هودی بنفش» — ورزشی-درخشان
// ═══════════════════════════════════════════════════════════════
export function hairBackB(idp = '') {
  const mass = [
    [300, 133], [326, 137], [343, 151], [353, 170], [356, 192], [357, 214], [358, 238], [361, 264], [363, 292], [362, 322], [358, 352], [352, 380], [344, 400],
    [300, 406], [256, 400], [248, 380], [242, 352], [238, 322], [237, 292], [239, 264], [242, 238], [243, 214], [244, 192], [247, 170], [257, 151], [274, 137],
  ];
  const waves =
    S(opath([[357, 230], [362, 248], [358, 268], [362, 290], [357, 312]]), C.hairDeep, 1.3, 'opacity="0.45"') +
    S(opath([[243, 230], [238, 248], [242, 268], [238, 290], [243, 312]]), C.hairDeep, 1.3, 'opacity="0.45"') +
    S(opath([[350, 340], [356, 358], [350, 376]]), C.hairDeep, 1.2, 'opacity="0.4"') +
    S(opath([[250, 340], [244, 358], [250, 376]]), C.hairDeep, 1.2, 'opacity="0.4"');
  return G(`${idp}hair-back`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(mass.slice(0, 12)), INKH, 2.2) +
    S(opath([mass[14], mass[15], mass[16], mass[17], mass[18], mass[19], mass[20], mass[21], mass[22], mass[23], mass[24], mass[25], mass[0]]), INKH, 2.2) +
    waves +
    P(smooth([[272, 154], [300, 140], [328, 152], [328, 158], [300, 147], [272, 161]]), `url(#${idp}g-shine)`, 'opacity="0.55"') +
    S(opath([[268, 158], [284, 145], [302, 140]]), C.hairGlow, 2.6, 'opacity="0.5"'),
    'data-pivot-px="300 196"');
}

export function hairFrontB(idp = '') {
  // وسط‌باز با دو قاب صورت موج‌دار بلند
  const mass = [
    [300, 133], [324, 136], [340, 147], [350, 164], [353, 186], [352, 206], [350, 220], [347, 226],
    [344, 216], [343, 204],
    [336, 190], [324, 182], [310, 178], [300, 177],
    [290, 178], [276, 182], [264, 190], [256, 202], [254, 214], [251, 222], [248, 226], [245, 222], [244, 214], [246, 202], [248, 188], [253, 172], [263, 152], [280, 138],
  ];
  const outerR = mass.slice(0, 8);
  const outerL = [mass[17], mass[18], mass[19], mass[20], mass[21], mass[22], mass[23], mass[24], mass[25], mass[26], mass[27], mass[0]];
  const detail =
    S(opath([[292, 180], [284, 190], [277, 202]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[308, 180], [316, 190], [323, 202]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[300, 174], [300, 180]]), C.hairDeep, 1.1, 'opacity="0.4"') +
    S(opath([[255, 208], [251, 226], [247, 246]]), C.hairHi, 1.3, 'opacity="0.45"') +
    S(opath([[345, 208], [349, 226], [353, 246]]), C.hairHi, 1.3, 'opacity="0.45"') +
    P(smooth([[272, 154], [300, 140], [328, 152], [328, 158], [300, 147], [272, 161]]), `url(#${idp}g-shine)`, 'opacity="0.55"') +
    S(opath([[268, 158], [284, 145], [302, 140]]), C.hairGlow, 2.6, 'opacity="0.5"');
  return G(`${idp}hair-front`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(outerR), INKH, 2.2) + S(opath(outerL), INKH, 2.2) + detail,
    'data-pivot-px="300 170"');
}

export function torsoB(idp = '') {
  const B = [];
  const arm = (sideX, dir, side) => G(`${idp}rig-arm-${side}`, '',
    P(smooth([
      [sideX + dir * 14, 324], [sideX + dir * 15, 352], [sideX + dir * 13, 380], [sideX + dir * 12, 402],
      [sideX - dir * 10, 402], [sideX - dir * 9, 376], [sideX - dir * 12, 344], [sideX - dir * 13, 326],
    ]), C.hoodie) +
    S(opath([
      [sideX - dir * 13, 326], [sideX - dir * 12, 344], [sideX - dir * 9, 376], [sideX - dir * 10, 402],
    ]), INKC, 2.0) +
    P(sliver([[sideX - dir * 6, 342], [sideX - dir * 7, 372], [sideX - dir * 6, 398]], 5), C.hoodieSh, 'opacity="0.4"') +
    // مچ با سرآستین
    P(smooth([[sideX - dir * 11, 388], [sideX + dir * 12, 388], [sideX + dir * 11.5, 400], [sideX - dir * 10.5, 400]]), C.blouse) +
    S(opath([[sideX - dir * 11, 388], [sideX + dir * 12, 388]]), INKC, 1.6, 'opacity="0.7"'),
    `data-pivot-px="${f(sideX)} 330"`);
  B.push(arm(240, 1, 'r'));
  B.push(arm(360, -1, 'l'));
  // هودی — بدنه + کلاهِ پشت گردن + زندها
  const body = [[268, 296], [300, 292], [332, 296], [354, 308], [362, 330], [364, 358], [366, 384], [366, 402], [234, 402], [234, 384], [236, 358], [238, 330], [246, 308]];
  B.push(G(`${idp}rig-chest`, '',
    P(smooth(body), C.hoodie) +
    S(opath(body), INKC, 2.2) +
    // کلاهِ افتادهٔ پشت گردن
    P(smooth([[282, 292], [300, 284], [318, 292], [322, 306], [300, 302], [278, 306]]), C.hoodieSh) +
    S(opath([[282, 292], [300, 284], [318, 292], [322, 306]]), INKC, 1.8) +
    // یقهٔ گرد + زندها
    S(opath([[281, 294], [300, 303], [319, 294]]), INKC, 1.8) +
    // جیب کانگرو + سایه
    S(opath([[268, 366], [278, 360], [290, 366]]), INKC, 1.5, 'opacity="0.7"') +
    S(opath([[310, 366], [322, 360], [332, 366]]), INKC, 1.5, 'opacity="0.7"') +
    S(opath([[272, 368], [300, 362], [328, 368]]), INKC, 1.5, 'opacity="0.6"') +
    P(sliver([[244, 340], [240, 380], [243, 402]], 7), C.hoodieSh, 'opacity="0.45"') +
    P(sliver([[356, 340], [360, 380], [357, 402]], 7), C.hoodieSh, 'opacity="0.5"')));
  // زن‌های قرمز هودی — اکوی سرخ
  B.push(G(`${idp}drawstrings`, '',
    S(opath([[293, 304], [291, 332]]), C.red, 2.6) +
    S(opath([[307, 304], [309, 332]]), C.red, 2.6) +
    P(smoothCircle(291, 334, 2.2), C.red) + S(smoothCircle(291, 334, 2.2), C.redDeep, 0.8) +
    P(smoothCircle(309, 334, 2.2), C.red) + S(smoothCircle(309, 334, 2.2), C.redDeep, 0.8)));
  B.push(S(opath([[270, 296], [262, 304], [250, 312]]), C.hoodieSh, 2.0, 'opacity="0.4"') +
    S(opath([[330, 296], [338, 304], [350, 312]]), C.hoodieSh, 2.0, 'opacity="0.4"'));
  return G(`${idp}rig-torso`, '', B.join(''), 'data-pivot-px="300 500"');
}

export function conceptB(idp = '', opts = {}) {
  return G(`${idp}rig-root`, '',
    neckShared(idp) + torsoB(idp) +
    hairBackB(idp) + faceShared(idp, opts) + hairFrontB(idp));
}

// ═══════════════════════════════════════════════════════════════
// کانسپت C — «باب موجی کوتاه + یقهٔ ملوانی بنفش» — مدرسه‌ای-ترندی
// ═══════════════════════════════════════════════════════════════
export function hairBackC(idp = '') {
  const mass = [
    [300, 133], [327, 138], [344, 152], [353, 172], [355, 196], [354, 218], [352, 238], [350, 254], [347, 264],
    [300, 270], [253, 264], [250, 254], [248, 238], [246, 218], [245, 196], [247, 172], [256, 152], [273, 138],
  ];
  return G(`${idp}hair-back`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(mass.slice(0, 8)), INKH, 2.2) +
    S(opath([mass[10], mass[11], mass[12], mass[13], mass[14], mass[15], mass[16], mass[17], mass[0]]), INKH, 2.2) +
    // موج‌های لبهٔ پایین باب
    S(opath([[252, 244], [247, 256], [251, 266]]), INKH, 1.6, 'opacity="0.6"') +
    S(opath([[264, 252], [260, 262], [263, 269]]), INKH, 1.5, 'opacity="0.5"') +
    S(opath([[348, 244], [353, 256], [349, 266]]), INKH, 1.6, 'opacity="0.6"') +
    S(opath([[336, 252], [340, 262], [337, 269]]), INKH, 1.5, 'opacity="0.5"'),
    'data-pivot-px="300 196"');
}

export function hairFrontC(idp = '') {
  // چتری مورب یک‌طرفه با موج
  const mass = [
    [300, 133], [323, 136], [339, 146], [349, 163], [352, 184], [351, 202], [349, 216], [345, 224],
    [342, 212], [341, 200],
    [336, 188], [322, 182], [306, 181], [291, 183], [278, 188], [269, 196], [263, 206], [261, 218], [258, 224], [255, 218], [254, 206], [256, 190], [262, 172], [272, 154], [285, 141],
  ];
  const outerR = mass.slice(0, 8);
  const outerL = [mass[17], mass[18], mass[19], mass[20], mass[21], mass[22], mass[23], mass[24], mass[0]];
  const detail =
    S(opath([[290, 184], [298, 180], [308, 180]]), C.hairDeep, 1.1, 'opacity="0.45"') +
    S(opath([[274, 192], [270, 202], [268, 214]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[330, 186], [336, 192], [339, 200]]), C.hairDeep, 1.1, 'opacity="0.45"') +
    P(smooth([[270, 154], [300, 140], [328, 152], [328, 158], [300, 147], [270, 160]]), `url(#${idp}g-shine)`, 'opacity="0.55"') +
    S(opath([[268, 158], [284, 145], [302, 140]]), C.hairGlow, 2.6, 'opacity="0.5"');
  return G(`${idp}hair-front`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(outerR), INKH, 2.2) + S(opath(outerL), INKH, 2.2) + detail,
    'data-pivot-px="300 170"');
}

export function torsoC(idp = '') {
  const B = [];
  const arm = (sideX, dir, side) => G(`${idp}rig-arm-${side}`, '',
    P(smooth([
      [sideX + dir * 14, 320], [sideX + dir * 15, 350], [sideX + dir * 13, 378], [sideX + dir * 12, 402],
      [sideX - dir * 10, 402], [sideX - dir * 9, 376], [sideX - dir * 12, 344], [sideX - dir * 13, 322],
    ]), C.blouse) +
    S(opath([
      [sideX - dir * 13, 322], [sideX - dir * 12, 344], [sideX - dir * 9, 376], [sideX - dir * 10, 402],
    ]), INKC, 2.0) +
    // نوار بنفش سرآستین
    P(smooth([[sideX - dir * 12, 386], [sideX + dir * 13, 386], [sideX + dir * 12.5, 394], [sideX - dir * 11.5, 394]]), C.sailor, 'opacity="0.9"') +
    S(opath([[sideX - dir * 12, 386], [sideX + dir * 13, 386]]), INKC, 1.4, 'opacity="0.7"') +
    P(sliver([[sideX - dir * 6, 340], [sideX - dir * 7, 370], [sideX - dir * 6, 396]], 5), C.blouseSh, 'opacity="0.35"'),
    `data-pivot-px="${f(sideX)} 326"`);
  B.push(arm(240, 1, 'r'));
  B.push(arm(360, -1, 'l'));
  // بلوز کرم — یقهٔ قایق
  const tee = [[272, 294], [300, 290], [328, 294], [348, 306], [356, 330], [360, 358], [362, 384], [362, 402], [238, 402], [238, 384], [240, 358], [244, 330], [252, 306]];
  B.push(G(`${idp}rig-chest`, '',
    P(smooth(tee), C.blouse) + S(opath(tee), INKC, 2.2) +
    S(opath([[280, 292], [300, 297], [320, 292]]), INKC, 1.8),
    'data-pivot-px="300 338"'));
  // یقهٔ ملوانی — دو لبهٔ مثلثی بنفش روی سینه + خط لبه
  B.push(G(`${idp}sailor`, '',
    P(smooth([[276, 292], [300, 286], [324, 292], [316, 306], [300, 312], [284, 306]]), C.sailor) +
    S(opath([[276, 292], [300, 286], [324, 292]]), INKC, 1.8) +
    S(opath([[281, 296], [300, 291], [319, 296]]), C.jacketDeep, 1.2, 'opacity="0.7"') +
    P(smooth([[286, 298], [300, 304], [314, 298], [310, 309], [300, 312], [290, 309]]), C.sailorSh, 'opacity="0.6"')));
  // دستمال گردن قرمز — نیم‌گره کوچک
  B.push(G(`${idp}neckerchief`, '',
    P(smooth([[296, 308], [304, 308], [303, 318], [297, 318]]), C.red) +
    S(smooth([[296, 308], [304, 308], [303, 318], [297, 318], [296, 308]]), C.redDeep, 1.1) +
    P(smooth([[299, 318], [294, 330], [297, 344], [293, 343], [291, 330], [295, 320]]), C.red) +
    P(smooth([[301, 318], [306, 330], [303, 344], [307, 343], [309, 330], [305, 320]]), C.red) +
    S(opath([[299, 318], [294, 330], [297, 344]]), C.redDeep, 1.0, 'opacity="0.8"') +
    S(opath([[301, 318], [306, 330], [303, 344]]), C.redDeep, 1.0, 'opacity="0.8"')));
  B.push(S(opath([[270, 292], [262, 300], [250, 308]]), C.blouseSh, 2.0, 'opacity="0.4"') +
    S(opath([[328, 292], [336, 300], [348, 308]]), C.blouseSh, 2.0, 'opacity="0.4"'));
  return G(`${idp}rig-torso`, '', B.join(''), 'data-pivot-px="300 500"');
}

export function conceptC(idp = '', opts = {}) {
  return G(`${idp}rig-root`, '',
    neckShared(idp) + torsoC(idp) +
    hairBackC(idp) + faceShared(idp, opts) + hairFrontC(idp));
}

export const CONCEPTS = {
  a: { build: conceptA, name: 'کانسپت A — تویین‌تیل + جاکت جوگوری بنفش (اتگوروم سرخ + دنگ‌گی)' },
  b: { build: conceptB, name: 'کانسپت B — موج بلند آزاد + هودی بنفش (زن‌های قرمز)' },
  c: { build: conceptC, name: 'کانسپت C — باب موجی کوتاه + یقهٔ ملوانی بنفش (دستمال گردن سرخ)' },
};
