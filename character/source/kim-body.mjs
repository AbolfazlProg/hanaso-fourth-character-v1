// kim-body.mjs — بدن، لباس و مونتاژ «کیم» (شخصیت چهارم HANASO) — نیم‌تنه
// کانسپت C منتخب (باب موجی با فرق مورب + یقهٔ ملوانی بنفش + دستمال گردن سرخ).
// Rig: #rig-root > #rig-torso{#neck, #rig-arm-r/l, #rig-chest, #collar, #neckerchief} + #rig-head{#hair-back,
// #ears, #face{#blush,#eye-*,#brow-*,#nose,#mouth}, #hair-front}
// Z-order (الگوی خانواده): موی پشت → گوش → صورت → اجزا → موی جلو → extras
// R2/R3 VLM: مو موجی با پیچش بیرونی نوک‌ها (گوهٔ پر + گوه‌های بیرونی جدا) · فرق مورب با اوجِ
// خط رویش + شیار داخلی · قفل‌های بلند آب‌بندشده به لبهٔ صورت · گوش حذف (سابقهٔ هانا v2.4/سورا) ·
// یقهٔ ملوانی = باند پشت + دو پَنل جلو با V باز (نه بیب) · دستمال گردن = گره + دو دنبالهٔ صاف با
// برش تخت · آستین تا زیر شانه (بدون جدایی). هیچ stroke جزئی بسته نمی‌شود (opath).
import { f, smooth, open as opath, sliver, P, S, G, smoothCircle } from './core.mjs';
import { C, eyeRig, browRig, nose, mouthRig, extras } from './kim-head.mjs';

const INKH = C.inkHair, INKC = C.inkCloth;

// ═══════════ ریتم عمودی صورت — هم‌تراز خانواده، پلکان جوان ═══════════
// موی بالا ۱۳۳-۱۳۴ | خط رویش (چتری مورب موجی) ۱۷۷-۲۰۱ | ابرو ۲۰۲.۵ | مژه ۲۰۹ | چشم ۲۱۸ | بینی ۲۳۶ | دهان ۲۵۹ | چانه ۲۶۹
export const GEOM = {
  eyes: { cxL: 273, cxR: 327, cy: 218, rx: 12.6, ry: 9.5 },  // کمی باریک‌تر از سورا (13.6) — خوانش سن بالاتر
  brows: { cy: 202.5, w: 23 },
  nose: 236,
  mouth: { cy: 259, w: 33 },
};

// ═══════════ فرم صورت — بیضی قلب‌گون جوان (هم‌خانواده) ═══════════
export const FACE = [
  [300, 147], [319, 151], [334, 160], [346, 177], [350, 197], [351, 216], [348, 234], [343, 248], [333, 259], [317, 266],
  [300, 269], [283, 266], [267, 259], [257, 248], [252, 234], [249, 216], [250, 197], [254, 177], [266, 160], [281, 151],
];

// ═══════════ خط رویش مو — چتری مورب موجی؛ اوجِ فرق در (328,177) ═══════════
// راست→چپ: شقیقهٔ راست ۱۹۲-۱۹۳ → اوج فرق ۱۷۷ → شیب موجی به چپ تا ۲۰۱
export const HAIRLINE = [
  [341, 193], [334, 184], [328, 177], [321, 180], [312, 183], [301, 184], [290, 187], [279, 191], [270, 196], [263, 201],
];

// —— L1: باب موجی تا چانه — لبه‌های جانبی S-منحنی + نوک‌های بیرونی
export function hairBack(idp = '') {
  const mass = [
    [300, 133], [326, 137], [343, 151], [353, 171], [356, 192], [358, 212], [357, 230], [359, 246], [366, 256], [362, 268],
    [300, 272],
    [238, 268], [234, 256], [241, 246], [243, 230], [242, 212], [244, 192], [247, 171], [257, 151], [274, 137],
  ];
  return G(`${idp}hair-back`, '',
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(mass.slice(0, 9)), INKH, 2.2) +
    S(opath([mass[11], mass[12], mass[13], mass[14], mass[15], mass[16], mass[17], mass[18], mass[19], mass[0]]), INKH, 2.2) +
    // موج‌های S داخلی حجم — کاملاً داخل مو (ریشه‌دار، نه شناور)
    S(opath([[352, 204], [356, 218], [352, 232], [356, 246]]), C.hairHi, 1.3, 'opacity="0.5"') +
    S(opath([[248, 204], [244, 218], [248, 232], [244, 246]]), C.hairHi, 1.3, 'opacity="0.5"') +
    S(opath([[340, 218], [346, 228], [342, 240]]), C.hairDeep, 1.2, 'opacity="0.45"') +
    S(opath([[260, 218], [254, 228], [258, 240]]), C.hairDeep, 1.2, 'opacity="0.45"') +
    // برق گنبد
    P(smooth([[272, 154], [300, 140], [328, 152], [328, 158], [300, 147], [272, 161]]), `url(#${idp}g-shine)`, 'opacity="0.5"'),
    'data-pivot-px="300 196"');
}

// —— L3: کلاه‌مو + چتری مورب موجی + قفل‌های بلند + گوه‌های پیچش بیرونی
export function hairFront(idp = '', expr = {}) {
  const sway = expr.hairSway || 0;
  const mass = [
    // تاج → پایین لبهٔ بیرونی راست (S-منحنی)
    [300, 134], [323, 136], [340, 147], [350, 163], [354, 183], [356, 201], [355, 215], [351, 227],
    // نوک پیچ بیرونی راست — گوهٔ پر
    [357, 239], [351, 247],
    // لبهٔ داخلی قفل راست — بالا تا ابتدای چتری
    [346, 236], [345, 222], [346, 208], [344, 197],
    // خط رویش چتری (راست→چپ) — با اوج فرق در ۳۲۸
    ...HAIRLINE,
    // قفل چپ — پایین با نوک پیچ بیرونی
    [259, 209], [256, 221], [252, 233], [247, 244], [243, 240],
    // لبهٔ بیرونی قفل چپ — بالا به تاج
    [245, 224], [246, 208], [248, 192], [252, 174], [259, 156], [277, 137],
  ];
  const outerR = mass.slice(0, 9);                        // تاج تا نوک پیچ راست
  const innerR = [mass[8], mass[9], mass[10], mass[11], mass[12], mass[13]]; // دور پیچ + لبهٔ داخلی راست
  const fringe = [mass[13], ...HAIRLINE];                 // لبهٔ چتری
  const lockL = [mass[23], mass[24], mass[25], mass[26], mass[27]]; // لبهٔ چهره‌چسب قفل چپ تا نوک
  const outerL = [mass[28], mass[29], mass[30], mass[31], mass[32], mass[33], mass[34], mass[0]];
  const detail =
    // شیار فرق — از اوج خط رویش به بالا داخل حجم (خوانش جهت فرق)
    S(opath([[328, 175], [324, 164], [320, 152]]), C.hairDeep, 1.4, 'opacity="0.6"') +
    // تارهای موج چتری — S-منحنی‌های کوتاه، کاملاً بالای خط رویش (فقط چپِ فرق — سمت راست نازک است)
    S(opath([[316, 181], [308, 183], [300, 185]]), C.hairDeep, 1.2, 'opacity="0.5"') +
    S(opath([[291, 184], [282, 187], [273, 191]]), C.hairHi, 1.2, 'opacity="0.5"') +
    // موج داخل قفل‌ها — پیچش نوک به بیرون
    S(opath([[351, 212], [353, 222], [350, 232], [353, 241]]), C.hairHi, 1.2, 'opacity="0.5"') +
    S(opath([[253, 212], [251, 222], [254, 232], [250, 241]]), C.hairHi, 1.2, 'opacity="0.5"') +
    // برق تاج — هم‌قوس گنبد
    P(smooth([[272, 154], [300, 140], [328, 152], [328, 158], [300, 147], [272, 161]]), `url(#${idp}g-shine)`, 'opacity="0.55"') +
    // ریم‌لایت مسی-گرم بال-چپ گنبد — گرمای ماهاگونی در صحنه‌های تیره
    S(opath([[268, 158], [284, 145], [302, 140]]), C.hairGlow, 2.6, 'opacity="0.55"');
  // R4 VLM (پولیش غیرمسدودکننده): گوه‌های بیرونی کمی درشت‌تر — تمایز از باب صاف سورا بدون اتکا به رنگ یقه
  const flickR = P('M344 222 L354 234 L372 247 L361 248 L346 236 Z', `url(#${idp}g-hair)`) +
    S(opath([[344, 222], [354, 234], [372, 247]]), INKH, 1.8) +
    S(opath([[372, 247], [361, 248], [346, 236]]), INKH, 1.6);
  const flickL = P('M256 222 L246 234 L228 247 L239 248 L254 236 Z', `url(#${idp}g-hair)`) +
    S(opath([[256, 222], [246, 234], [228, 247]]), INKH, 1.8) +
    S(opath([[228, 247], [239, 248], [254, 236]]), INKH, 1.6);
  return G(`${idp}hair-front`, `rotate(${f(sway)} 300 170)`,
    P(smooth(mass), `url(#${idp}g-hair)`) +
    S(opath(outerR), INKH, 2.2) +
    S(opath(innerR), INKH, 1.8) +
    S(opath(fringe), INKH, 1.8) +
    S(opath(lockL), INKH, 1.8) +
    S(opath(outerL), INKH, 2.2) +
    detail + flickR + flickL,
    'data-pivot-px="300 170"');
}

// ═══════════ گوش — حذف از نمای روبرو (سابقهٔ هانا v2.4 و سورا) ═══════════
export function ears(idp = '') {
  return G(`${idp}ears`, '', '');
}

// ═══════════ سر — مونتاژ (نمای روبرو) ═══════════
export function headFront(expr = {}, idp = 'k-') {
  const e = {
    browDyL: 0, browRotL: 0, browDyR: 0, browRotR: 0,
    eyeOpenL: 1, eyeOpenR: 1, pupilScale: 1, gaze: [0, 0],
    lidTiltL: 0, lidTiltR: 0, squint: 0,
    mouthKind: 'smile', mouthOpen: 1, blush: 0, extras: [],
    hairSway: 0, headRot: 0, mouthAll: false, ...expr,
  };
  const parts = [];
  parts.push(hairBack(idp));
  parts.push(G(`${idp}ears`, '', ears(idp)));
  // سایهٔ چتری روی پیشانی — باند نرم هم‌شکل لبهٔ چتری (تعریف لبه بدون خط)
  const shTop = HAIRLINE.map(([x, y]) => [x, y + 2]);
  const shBot = HAIRLINE.map(([x, y]) => [x, y + 7]).reverse();
  // کانتور جوهری صورت — سیلوئت پوست قاب‌شده (قاعدهٔ خانواده)
  const FACE_INK = '#AD7B5C';
  parts.push(G(`${idp}face`, '',
    P(smooth(FACE), `url(#${idp}g-face)`) +
    S(smooth(FACE), FACE_INK, 1.6) +
    P(smooth([...shTop, ...shBot]), C.skinSh, 'opacity="0.24"') +
    P(sliver([[254, 212], [251, 232], [258, 248]], 7), C.skinSh, 'opacity="0.26"') +
    P(sliver([[346, 212], [349, 232], [342, 248]], 7), C.skinSh, 'opacity="0.26"')));
  if (e.blush > 0.02) {
    parts.push(G(`${idp}blush`, '',
      P(smoothCircle(258, 242, 11, true), `url(#${idp}g-blush)`) +
      P(smoothCircle(342, 242, 11, true), `url(#${idp}g-blush)`),
      `opacity="${f(Math.min(1, e.blush))}"`));
  }
  parts.push(eyeRig({ cx: GEOM.eyes.cxL, cy: GEOM.eyes.cy, rx: GEOM.eyes.rx, ry: GEOM.eyes.ry, tilt: 3, look: e.gaze, open: e.eyeOpenL, pupilScale: e.pupilScale, idp, side: 'l', lidTilt: e.lidTiltL, squint: e.squint }));
  parts.push(eyeRig({ cx: GEOM.eyes.cxR, cy: GEOM.eyes.cy, rx: GEOM.eyes.rx, ry: GEOM.eyes.ry, tilt: -3, look: e.gaze, open: e.eyeOpenR, pupilScale: e.pupilScale, idp, side: 'r', lidTilt: e.lidTiltR, squint: e.squint }));
  parts.push(browRig({ cx: GEOM.eyes.cxL + 1, cy: GEOM.brows.cy, w: GEOM.brows.w, flip: 1, dy: e.browDyL, rot: e.browRotL, idp, side: 'l' }));
  parts.push(browRig({ cx: GEOM.eyes.cxR - 1, cy: GEOM.brows.cy, w: GEOM.brows.w, flip: -1, dy: e.browDyR, rot: e.browRotR, idp, side: 'r' }));
  parts.push(G(`${idp}nose`, '', nose(300, GEOM.nose), `data-cy="${f(GEOM.nose)}"`));
  parts.push(mouthRig({ kind: e.mouthKind, open: e.mouthOpen }, { cx: 300, cy: GEOM.mouth.cy, w: GEOM.mouth.w, idp, all: !!e.mouthAll }));
  parts.push(hairFront(idp, e));
  if (e.extras.length) parts.push(extras(e.extras, { idp }));
  return G(`${idp}rig-head`, e.headRot ? `rotate(${f(e.headRot)} 300 332)` : '', parts.join(''), 'data-pivot="50% 92%" data-pivot-px="300 332"');
}

// ═══════════ بدن — گردن باریک + شانه‌های جوان + بالاتنه (نمای روبرو) ═══════════
// نسبت کلیدی: عرض شانه ~۱۳۴px = ۱.۳۱× عرض صورت (۱۰۲px) — جمع‌وجورترین عضو گروه؛
// در برابر ۱.۳۶× سورا و ۱.۵۳× یامادا — تمایز نسبت در جمع چهارنفره
export function bodyFront(idp = 'k-') {
  const B = [];
  // گردن — الگوی هانا v2.4 — بدون خط لبه؛ فقط هلال سایهٔ فک
  B.push(G(`${idp}neck`, '',
    P(smooth([[285, 251], [315, 251], [318, 260], [320, 288], [280, 288], [282, 260]]), C.skin) +
    P(smooth([[286, 254], [293, 259], [300, 263], [307, 259], [314, 254], [316, 261], [308, 267], [300, 270], [292, 267], [284, 261]]), C.skinSh, 'opacity="0.30"')));
  // آستین‌های بلوز کرم — «پشت» تنه (قاعدهٔ Union خانواده)؛ R3: تا زیر شانه (بدون جدایی)
  const arm = (sideX, dir, side) => G(`${idp}rig-arm-${side}`, '',
    P(smooth([
      [sideX + dir * 12, 310], [sideX + dir * 13, 352], [sideX + dir * 11, 380], [sideX + dir * 10, 402],
      [sideX - dir * 10, 402], [sideX - dir * 9, 376], [sideX - dir * 12, 344], [sideX - dir * 11, 312],
    ]), C.blouse) +
    S(opath([
      [sideX - dir * 11, 312], [sideX - dir * 12, 344], [sideX - dir * 9, 376], [sideX - dir * 10, 402],
    ]), INKC, 2.0) +
    // سرآستین کرم + باند بنفش توپر مچ — لنگر رنگ گوینده روی آستین
    P(smooth([[sideX - dir * 10, 382], [sideX + dir * 11, 382], [sideX + dir * 10.5, 398], [sideX - dir * 9.5, 398]]), C.blouseSh, 'opacity="0.9"') +
    S(opath([[sideX - dir * 10, 382], [sideX + dir * 11, 382]]), INKC, 1.5, 'opacity="0.7"') +
    P(smooth([[sideX - dir * 9.5, 386], [sideX + dir * 10.5, 386], [sideX + dir * 10, 395], [sideX - dir * 9, 395]]), C.sleeveBand) +
    S(opath([[sideX - dir * 9.5, 386], [sideX + dir * 10.5, 386]]), INKC, 1.4, 'opacity="0.8"') +
    // سایهٔ نرم آستین
    P(sliver([[sideX - dir * 6, 340], [sideX - dir * 7, 372], [sideX - dir * 6, 398]], 5), C.blouseSh, 'opacity="0.45"'),
    `data-pivot="50% 6%" data-pivot-px="${f(sideX)} 316"`);
  B.push(arm(240, 1, 'r'));
  B.push(arm(360, -1, 'l'));

  // بلوز کرم — بدنهٔ اصلی (کرم پیوندی خانواده) — بدون خط یقه (یقه را ملوانی تعریف می‌کند)
  const blouse = [[272, 288], [300, 284], [328, 288], [350, 302], [358, 328], [362, 358], [364, 384], [364, 402], [236, 402], [236, 384], [238, 358], [242, 328], [250, 302]];
  B.push(G(`${idp}rig-chest`, '',
    P(smooth(blouse), C.blouse) +
    S(opath(blouse), INKC, 2.2) +
    // درز شانه — شیب گردن→شانه
    S(opath([[272, 292], [262, 301], [252, 309]]), C.blouseSh, 2.2, 'opacity="0.55"') +
    S(opath([[328, 292], [338, 301], [348, 309]]), C.blouseSh, 2.2, 'opacity="0.55"') +
    // چین ظریف پایین یقه
    S(opath([[268, 330], [278, 326], [290, 324]]), C.blouseSh, 1.2, 'opacity="0.5"') +
    S(opath([[310, 324], [322, 326], [332, 330]]), C.blouseSh, 1.2, 'opacity="0.5"'),
    'data-pivot-px="300 338"'));

  // ═══ یقهٔ ملوانی بنفش — باند پشت گردن + دو پَنل جلو (R3 VLM: باند تخت با V باز، نه بیب) ═══
  B.push(G(`${idp}collar`, '',
    // باند پشت — دو سگمنت کنار گردن (R4: بالاتر — از پشت پَنل‌ها پیدا می‌شود)
    P(smooth([[268, 284], [283, 281], [284, 289], [270, 292]]), C.collar) +
    S(smooth([[268, 284], [283, 281], [284, 289], [270, 292], [268, 284]]), INKC, 1.8) +
    P(smooth([[332, 284], [317, 281], [316, 289], [330, 292]]), C.collar) +
    S(smooth([[332, 284], [317, 281], [316, 289], [330, 292], [332, 284]]), INKC, 1.8) +
    // پَنل جلوِ چپِ بیننده — بادبادک تخت: گوشهٔ شانه → یقه → نوک مرکزی → نوک شانه‌ای
    P(smooth([[266, 296], [289, 287], [296, 315], [291, 320], [272, 308]]), C.collar) +
    S(smooth([[266, 296], [289, 287], [296, 315], [291, 320], [272, 308], [266, 296]]), INKC, 2.0) +
    // پَنل جلوِ راستِ بیننده — آینه
    P(smooth([[334, 296], [311, 287], [304, 315], [309, 320], [328, 308]]), C.collar) +
    S(smooth([[334, 296], [311, 287], [304, 315], [309, 320], [328, 308], [334, 296]]), INKC, 2.0) +
    // دوخت داخلی پَنل‌ها (خط باز)
    S(opath([[271, 297], [290, 290], [295, 312]]), C.collarDeep, 1.2, 'opacity="0.7"') +
    S(opath([[329, 297], [310, 290], [305, 312]]), C.collarDeep, 1.2, 'opacity="0.7"')));

  // ═══ دستمال گردن سرخ — گرهٔ متقارن + دو دنبالهٔ صاف با برش تخت (R3 VLM) ═══
  B.push(G(`${idp}neckerchief`, '',
    // گره — هفت‌ضلعی متقارن روی کف V
    P(smooth([[293, 308], [300, 305], [307, 308], [309, 315], [306, 322], [294, 322], [291, 315]]), C.red) +
    S(smooth([[293, 308], [300, 305], [307, 308], [309, 315], [306, 322], [294, 322], [291, 315], [293, 308]]), C.redDeep, 1.2) +
    // دنبالهٔ چپِ بیننده — صاف با poly (نه منحنی): برش تخت مورب
    P('M294 320 L289 324 L285 335 L283 347 L289 349 L293 337 L297 326 Z', C.red) +
    S(opath([[294, 320], [289, 324], [285, 335], [283, 347]]), C.redDeep, 1.1, 'opacity="0.85"') +
    S(opath([[283, 347], [289, 349], [293, 337], [297, 326]]), C.redDeep, 1.1, 'opacity="0.85"') +
    // دنبالهٔ راستِ بیننده — آینه
    P('M306 320 L311 324 L315 335 L317 347 L311 349 L307 337 L303 326 Z', C.red) +
    S(opath([[306, 320], [311, 324], [315, 335], [317, 347]]), C.redDeep, 1.1, 'opacity="0.85"') +
    S(opath([[317, 347], [311, 349], [307, 337], [303, 326]]), C.redDeep, 1.1, 'opacity="0.85"') +
    // برق گره
    S(opath([[295, 310], [300, 312], [305, 310]]), '#D4684F', 1.3, 'opacity="0.6"')));

  return G(`${idp}rig-torso`, '', B.join(''), 'data-pivot="50% 96%" data-pivot-px="300 500"');
}

// ═══════════ مونتاژ کامل — نیم‌تنه ═══════════
export function characterFront(expr = {}, { idp = 'k-', rig = true } = {}) {
  return G(`${idp}rig-root`, '', bodyFront(idp) + headFront(expr, idp));
}
