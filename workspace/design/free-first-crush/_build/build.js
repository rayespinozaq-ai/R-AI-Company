// Build script for the Free First Crush visual assets (pixel, 2026-12-21).
// Writes one self-contained HTML file per asset to ../html/, renders each to ../png/
// at the exact channel size with Playwright Chromium, and writes ../index.html (contact sheet).
// Run: node workspace/design/free-first-crush/_build/build.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const HTML = path.join(ROOT, 'html');
const PNG = path.join(ROOT, 'png');
fs.mkdirSync(HTML, { recursive: true });
fs.mkdirSync(PNG, { recursive: true });

const C = { navy: '#070928', ink: '#0B0D26', mid: '#1C2160', orange: '#F35C1C', yellow: '#FED501', green: '#8CC731', white: '#FFFFFF', gray: '#E2DFD6' };
const SRC = '../source/';
const POSTER = SRC + 'trexcrush-crush-poster.jpg';
const BEFORE = SRC + 'trexcrush-before.jpg';
const AFTER = SRC + 'trexcrush-after.jpg';
const ICON = SRC + 'T-REX-CRUSH-LOGO_WHITE-1-300x254.png';
const WORD = SRC + 'trexcrush-wordmark-white.png';

// ---------- shared building blocks ----------
const css = (W, H) => `
:root{--navy:${C.navy};--ink:${C.ink};--mid:${C.mid};--orange:${C.orange};--yellow:${C.yellow};--green:${C.green};--gray:${C.gray}}
*{box-sizing:border-box}
html,body{margin:0;padding:0;width:${W}px;height:${H}px;overflow:hidden;background:var(--navy)}
.c{position:relative;width:${W}px;height:${H}px;overflow:hidden;background:var(--navy);color:#fff;font-family:'Lato',sans-serif}
.h{font-family:'Barlow Condensed',sans-serif;font-weight:800;line-height:.96;letter-spacing:-.005em;margin:0}
.y{color:var(--yellow)} .w{color:#fff} .o{color:var(--orange)}
.bg{position:absolute;inset:0;background-size:cover;background-repeat:no-repeat}
.ov{position:absolute;inset:0}
.col{position:absolute;inset:0;display:flex;flex-direction:column}
.pair{display:flex;gap:20px;flex:1;min-height:0}
.ph{position:relative;flex:1;border-radius:14px;overflow:hidden;background-size:cover;background-position:center}
.tag{position:absolute;top:22px;left:22px;font-family:'Barlow Condensed';font-weight:800;color:var(--ink);border-radius:6px;padding:6px 18px 4px;letter-spacing:.06em}
.tag.b{background:var(--yellow)} .tag.a{background:var(--green)}
.btn{display:inline-flex;align-items:center;justify-content:center;background:var(--orange);color:var(--ink);border-radius:6px;font-family:'Barlow Condensed';font-weight:800;line-height:1;white-space:nowrap}
.badge{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:50%;background:var(--orange);color:var(--ink);font-family:'Barlow Condensed';font-weight:800;line-height:.9;box-shadow:0 0 0 8px var(--navy)}
.logo{display:flex;align-items:center}
.logo img{display:block}
.rule{background:var(--orange);border-radius:3px}
.ph-needed{position:relative;flex:1;border-radius:14px;border:4px dashed var(--yellow);background:repeating-linear-gradient(135deg,var(--mid) 0 22px,#141850 22px 44px);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:40px;font-family:'Lato';color:#fff}
`;
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Lato:wght@400;700;900&display=block" rel="stylesheet">`;
const page = (a, body) => `<!doctype html>
<!-- ${a.id} · ${a.W}x${a.H} · ${a.brief} · ${a.usedBy}. Source: workspace/design/free-first-crush/_build/build.js. Spec: ../SPEC.md -->
<html lang="en"><head><meta charset="utf-8"><title>${a.id} (${a.W}x${a.H})</title>${FONTS}<style>${css(a.W, a.H)}</style></head>
<body><div class="c">${body}</div></body></html>`;

// Logo lockup: white icon + white wordmark (only white versions exist, so always on navy / dark overlay)
const logo = (h, style = '') => `<div class="logo" style="gap:${Math.round(h * 0.18)}px;${style}">
<img src="${ICON}" alt="T-REX CRUSH logo" style="height:${h}px;width:auto"><img src="${WORD}" alt="T-REX CRUSH" style="height:${Math.round(h * 0.42)}px;width:auto"></div>`;
const tag = (kind, size) => `<div class="tag ${kind}" style="font-size:${size}px">${kind === 'b' ? 'BEFORE' : 'AFTER'}</div>`;
const pair = (tagSize, style = '') => `<div class="pair" style="${style}">
<div class="ph" style="background-image:url(${BEFORE});background-position:50% 40%">${tag('b', tagSize)}</div>
<div class="ph" style="background-image:url(${AFTER});background-position:50% 60%">${tag('a', tagSize)}</div></div>`;
const posterBg = (pos = '93% 50%') => `<div class="bg" style="background-image:url(${POSTER});background-position:${pos}"></div>`;
const placeholder = (title, lines) => `<div class="ph-needed"><div class="h y" style="font-size:72px">PHOTO NEEDED</div>
<div style="font-size:30px;font-weight:700;margin-top:18px;max-width:780px">${title}</div>
<div style="font-size:24px;margin-top:14px;opacity:.85;max-width:780px;line-height:1.4">${lines}</div>
<div style="font-size:22px;margin-top:22px;color:var(--yellow)">Placeholder, not for publishing. See SPEC.md for the shot list.</div></div>`;

// ---------- layouts ----------
// Headline + before/after pair + footer (V1, V5, V4a feed)
function headlinePair(a, { lines, hSize, pad, tagSize, footer, gap = 34 }) {
  return `<div class="col" style="padding:${pad}px;gap:${gap}px">
<div>${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:${hSize}px">${t}</p>`).join('')}</div>
${a.placeholder ? placeholder(a.placeholder[0], a.placeholder[1]) : pair(tagSize)}
${footer}</div>`;
}
const footerLogoRight = (h, left = '') => `<div style="display:flex;align-items:center;justify-content:space-between;gap:24px">${left || '<span></span>'}${logo(h)}</div>`;

// Full-bleed poster with navy overlay, headline at top, logo bottom (V2, V3 cover, V4a alt, V4b feed)
function posterCard(a, { lines, hSize, pad, pos, extra = '', logoH = 86 }) {
  return `${posterBg(pos)}
<div class="ov" style="background:linear-gradient(180deg,rgba(7,9,40,.35) 0%,rgba(7,9,40,.15) 30%,rgba(7,9,40,.55) 48%,rgba(7,9,40,.90) 62%,rgba(7,9,40,.96) 100%)"></div>
<div class="col" style="padding:${pad}px;justify-content:flex-end;gap:${Math.round(pad * 0.75)}px">
<div>${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:${hSize}px">${t}</p>`).join('')}</div>
<div style="display:flex;justify-content:flex-start">${logo(logoH)}</div></div>${extra}`;
}

// Story 1080x1920: navy, safe zone y 250..1670, photo band in the middle
function story(a, { lines, hSize, photo, badge }) {
  const band = photo === 'placeholder'
    ? `<div style="position:absolute;left:60px;right:60px;top:680px;height:600px;display:flex">${placeholder(a.placeholder[0], a.placeholder[1])}</div>`
    : `<div style="position:absolute;left:0;right:0;top:680px;height:608px;background:url(${POSTER}) center/cover"></div>`;
  return `<div style="position:absolute;left:72px;right:72px;top:300px">${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:${hSize}px">${t}</p>`).join('')}</div>
${band}
${badge ? `<div class="badge" style="width:270px;height:270px;right:64px;top:1150px;font-size:64px">${badge}</div>` : ''}
<div style="position:absolute;left:72px;top:1480px">${logo(110)}</div>`;
}

// Step slide for V3
function stepSlide(a, { n, lines, withPair }) {
  return `<div class="col" style="padding:80px 76px 76px;gap:30px">${withPair ? '' : '<div style="flex:1"></div>'}
<div class="h o" style="font-size:${withPair ? 300 : 440}px;line-height:.8">${n}</div>
<div class="rule" style="width:140px;height:12px"></div>
<div>${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:118px">${t}</p>`).join('')}</div>
${withPair ? pair(40, 'margin-top:10px') : '<div style="flex:1.3"></div>'}
${footerLogoRight(86)}</div>`;
}

// Web hero V8
function heroDesktop(a, { lines }) {
  return `<div class="bg" style="background-image:url(${POSTER});background-position:center"></div>
<div class="ov" style="background:linear-gradient(90deg,rgba(7,9,40,.95) 0%,rgba(7,9,40,.88) 38%,rgba(7,9,40,.45) 70%,rgba(7,9,40,.35) 100%)"></div>
<div style="position:absolute;left:120px;top:64px">${logo(96)}</div>
<div style="position:absolute;left:120px;top:330px;width:1000px">
${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:180px">${t}</p>`).join('')}
<div class="btn" style="margin-top:56px;height:92px;padding:0 48px;font-size:44px">Get my free first crush</div></div>`;
}
function heroMobile(a, { lines }) {
  return `${posterBg('90% 50%')}
<div class="ov" style="background:linear-gradient(180deg,rgba(7,9,40,.95) 0%,rgba(7,9,40,.85) 45%,rgba(7,9,40,.35) 70%,rgba(7,9,40,.85) 100%)"></div>
<div class="col" style="padding:72px;gap:0">
${logo(84)}
<div style="margin-top:90px">${lines.map(([t, cl]) => `<p class="h ${cl}" style="font-size:150px">${t}</p>`).join('')}</div>
<div><div class="btn" style="margin-top:50px;height:104px;padding:0 44px;font-size:52px">Get my free first crush</div></div></div>`;
}

// ---------- asset list ----------
const A = [];
const add = (o) => A.push(o);

// V1 — before/after, "Stop paying to haul air."
const v1 = (a, hs, pad) => headlinePair(a, {
  lines: [['Stop paying', 'y'], ['to haul air.', 'y']], hSize: hs, pad, tagSize: 40,
  footer: footerLogoRight(86, `<div class="btn" style="height:96px;padding:0 40px;font-size:60px">First crush free</div>`)
});
add({ id: 'v1-before-after-1080x1350', brief: 'V1', W: 1080, H: 1350, usedBy: 'P1 (FB+IG, Jan 4); IG crop for P12/P7 if reused', words: 'Stop paying to haul air. / BEFORE / AFTER / First crush free (10)', render: (a) => v1(a, 150, 64) });
add({ id: 'v1-before-after-1200x1200', brief: 'V1', W: 1200, H: 1200, usedBy: 'P7 (LinkedIn, Jan 19), P12 (LinkedIn, Jan 29)', words: 'Stop paying to haul air. / BEFORE / AFTER / First crush free (10)', render: (a) => v1(a, 140, 64) });

// V2 — poster, "Keep your hauler. We just crush."
const v2 = (a, hs) => posterCard(a, { lines: [['Keep your hauler.', 'w'], ['We just crush.', 'y']], hSize: hs, pad: 72, pos: '93% 50%' });
add({ id: 'v2-keep-your-hauler-1200x1200', brief: 'V2', W: 1200, H: 1200, usedBy: 'P2 (LinkedIn, Jan 5), P3 (FB, Jan 7), P10 (LinkedIn, Jan 26)', words: 'Keep your hauler. We just crush. (6)', render: (a) => v2(a, 150) });
add({ id: 'v2-keep-your-hauler-1080x1350', brief: 'V2', W: 1080, H: 1350, usedBy: 'IG crop of V2 (if P2/P3/P10 is cross-posted)', words: 'Keep your hauler. We just crush. (6)', render: (a) => v2(a, 140) });

// V3 — 5-slide carousel
add({ id: 'v3-carousel-1-cover-1080x1350', brief: 'V3', W: 1080, H: 1350, usedBy: 'P5 IG carousel slide 1 (Jan 13)', words: 'Your free first crush, in 4 steps (7)', render: (a) => posterCard(a, { lines: [['Your free', 'w'], ['first crush,', 'y'], ['in 4 steps', 'w']], hSize: 150, pad: 76, pos: '93% 50%' }) });
add({ id: 'v3-carousel-2-book-1080x1350', brief: 'V3', W: 1080, H: 1350, usedBy: 'P5 IG carousel slide 2', words: '1. Book online or call. Tell us your site. (9)', render: (a) => stepSlide(a, { n: '1.', lines: [['Book online or call.', 'w'], ['Tell us your site.', 'y']] }) });
add({ id: 'v3-carousel-3-crush-1080x1350', brief: 'V3', W: 1080, H: 1350, usedBy: 'P5 IG carousel slide 3', words: '2. We show up. Drum goes in. Minutes. (8)', render: (a) => stepSlide(a, { n: '2.', lines: [['We show up.', 'w'], ['Drum goes in.', 'w'], ['Minutes.', 'y']] }) });
add({ id: 'v3-carousel-4-decide-1080x1350', brief: 'V3', W: 1080, H: 1350, usedBy: 'P5 IG carousel slide 4 (before/after)', words: '3. See the room you got back. Then decide. + BEFORE/AFTER (11)', render: (a) => stepSlide(a, { n: '3.', lines: [['See the room', 'w'], ['you got back.', 'w'], ['Then decide.', 'y']], withPair: true }).replace(/font-size:118px/g, 'font-size:104px') });
add({ id: 'v3-carousel-5-keep-1080x1350', brief: 'V3', W: 1080, H: 1350, usedBy: 'P5 IG carousel slide 5', words: '4. Keep your hauler. $125 flat after. No contract. (9)', render: (a) => stepSlide(a, { n: '4.', lines: [['Keep your hauler.', 'w'], ['$125 flat after.', 'y'], ['No contract.', 'w']] }) });

// V4a — lead ad A
const badge125 = (size, pos) => `<div class="badge" style="width:${size}px;height:${size}px;${pos};font-size:${Math.round(size * 0.24)}px">$125<br>flat after</div>`;
add({ id: 'v4a-feed-before-after-1080x1080', brief: 'V4a', W: 1080, H: 1080, usedBy: 'Lead ad A variant 1, Lead ad B variant 2 (feed)', words: 'Get your first crush free / $125 flat after / BEFORE / AFTER (10)', render: (a) => headlinePair(a, { lines: [['Get your first', 'w'], ['crush free', 'y']], hSize: 128, pad: 56, tagSize: 36, gap: 30, footer: footerLogoRight(78) }) + badge125(250, 'right:40px;top:640px') });
add({ id: 'v4a-feed-poster-alt-1080x1080', brief: 'V4a alt', W: 1080, H: 1080, usedBy: 'Lead ad A variant 2 (feed)', words: 'Get your first crush free / $125 flat after (8)', render: (a) => posterCard(a, { lines: [['Get your first', 'w'], ['crush free', 'y']], hSize: 140, pad: 64, pos: '93% 50%', logoH: 80, extra: badge125(250, 'right:56px;top:56px') }) });
add({ id: 'v4a-story-1080x1920', brief: 'V4a', W: 1080, H: 1920, usedBy: 'Lead ads A (v1+v2) and B v2, Stories placement', words: 'Get your first crush free / $125 flat after (8)', render: (a) => story(a, { lines: [['Get your first', 'w'], ['crush free', 'y']], hSize: 160, badge: '$125<br>flat after' }) });

// V4b — lead ad B variant 1 (fallback: crush poster)
add({ id: 'v4b-feed-poster-fallback-1080x1080', brief: 'V4b', W: 1080, H: 1080, usedBy: 'Lead ad B variant 1 (feed). Fallback photo until warehouse photo exists', words: 'Crush the dumpster you have. (5)', render: (a) => posterCard(a, { lines: [['Crush the dumpster', 'w'], ['you have.', 'y']], hSize: 140, pad: 64, pos: '93% 50%', logoH: 80 }) });
add({ id: 'v4b-story-poster-fallback-1080x1920', brief: 'V4b', W: 1080, H: 1920, usedBy: 'Lead ad B variant 1 (Stories). Fallback photo', words: 'Crush the dumpster you have. (5)', render: (a) => story(a, { lines: [['Crush the', 'w'], ['dumpster', 'w'], ['you have.', 'y']], hSize: 150 }).replace('top:300px', 'top:280px').replace('top:680px', 'top:820px').replace('top:1480px', 'top:1500px') });
add({ id: 'v4b-feed-PLACEHOLDER-1080x1080', brief: 'V4b', W: 1080, H: 1080, usedBy: 'Lead ad B variant 1: layout for the warehouse photo (NOT for publishing)', placeholderAsset: true, words: 'Crush the dumpster you have. (5)',
  placeholder: ['Open-top roll-off at a DFW warehouse, loaded with cardboard, stretch film and pallets', 'Shot list S2 in SPEC.md. Real T-REX CRUSH job only, no customer logos or signage.'],
  render: (a) => headlinePair(a, { lines: [['Crush the dumpster', 'w'], ['you have.', 'y']], hSize: 130, pad: 56, tagSize: 36, footer: footerLogoRight(78) }) });

// V5 — industrial waste (fallback: before/after pair)
const v5 = (lines, hs) => (a) => headlinePair(a, { lines, hSize: hs, pad: 64, tagSize: 40, footer: footerLogoRight(86) });
const CB = [['Cardboard fills', 'w'], ['on air.', 'w'], ['We crush it.', 'y']];
const PAL = [['Pallets. Scrap.', 'w'], ['Plastic.', 'w'], ['Fewer hauls.', 'y']];
add({ id: 'v5-cardboard-1200x1200', brief: 'V5', W: 1200, H: 1200, usedBy: 'P4 (LinkedIn, Jan 11). Fallback before/after photo', words: 'Cardboard fills on air. We crush it. + BEFORE/AFTER (9)', render: v5(CB, 140) });
add({ id: 'v5-cardboard-1080x1350', brief: 'V5', W: 1080, H: 1350, usedBy: 'P8 (IG, Jan 21). Fallback before/after photo', words: 'Cardboard fills on air. We crush it. + BEFORE/AFTER (9)', render: v5(CB, 128) });
add({ id: 'v5-pallets-1200x1200', brief: 'V5', W: 1200, H: 1200, usedBy: 'P6 (FB, Jan 15)', words: 'Pallets. Scrap. Plastic. Fewer hauls. + BEFORE/AFTER (7)', render: v5(PAL, 140) });
add({ id: 'v5-pallets-1080x1350', brief: 'V5', W: 1080, H: 1350, usedBy: 'IG crop of P6 (if cross-posted)', words: 'Pallets. Scrap. Plastic. Fewer hauls. + BEFORE/AFTER (7)', render: v5(PAL, 128) });
add({ id: 'v5-cardboard-PLACEHOLDER-1080x1350', brief: 'V5', W: 1080, H: 1350, usedBy: 'P4/P8: layout for the cardboard before/after pair (NOT for publishing)', placeholderAsset: true, words: 'Cardboard fills on air. We crush it. (7)',
  placeholder: ['Before/after pair of one roll-off loaded with cardboard and stretch film', 'Shot list S2 in SPEC.md. Same container, same angle, before and after one crush.'],
  render: (a) => headlinePair(a, { lines: CB, hSize: 128, pad: 64, tagSize: 40, footer: footerLogoRight(86) }) });

// V6 — honesty text card
add({ id: 'v6-what-we-cant-crush-1080x1350', brief: 'V6', W: 1080, H: 1350, usedBy: 'P9 (FB+IG, Jan 25)', words: "What we can't crush: concrete, brick, dirt. We'll tell you. (10)", render: () => `
<div class="col" style="padding:96px 84px 76px;justify-content:space-between">
<div style="margin-top:120px"><p class="h y" style="font-size:168px">What we can’t crush:</p>
<p class="h w" style="font-size:168px;margin-top:10px">concrete, brick, dirt.</p>
<div class="rule" style="width:180px;height:14px;margin:64px 0 56px"></div>
<p class="h w" style="font-size:110px">We’ll tell you.</p></div>
${footerLogoRight(86)}</div>` });

// V7 — email header
add({ id: 'v7-email-header-1200x600', brief: 'V7', W: 1200, H: 600, usedBy: 'Email to warm contacts (Jan 6), optional. Prospects only (not existing customers)', words: 'Your first crush is on us (6)', render: () => `
<div class="bg" style="background-image:url(${POSTER});background-position:50% 45%"></div>
<div class="ov" style="background:linear-gradient(90deg,rgba(7,9,40,.97) 0%,rgba(7,9,40,.93) 50%,rgba(7,9,40,.45) 75%,rgba(7,9,40,.2) 100%)"></div>
<div class="col" style="padding:56px 64px;justify-content:space-between">
<div><p class="h w" style="font-size:118px">Your first crush</p><p class="h y" style="font-size:118px">is on us</p></div>
${logo(70)}</div>` });

// V8 — landing hero A and B
const HA = [['Get your first', 'w'], ['crush free', 'y']];
const HB = [['See it crush.', 'w'], ['Then decide.', 'y']];
add({ id: 'v8-hero-A-desktop-1920x1080', brief: 'V8', W: 1920, H: 1080, usedBy: 'Landing section hero, headline A (desktop)', words: 'Get your first crush free / Get my free first crush (10)', render: (a) => heroDesktop(a, { lines: HA }) });
add({ id: 'v8-hero-B-desktop-1920x1080', brief: 'V8', W: 1920, H: 1080, usedBy: 'Landing section hero, headline B (desktop)', words: 'See it crush. Then decide. / Get my free first crush (10)', render: (a) => heroDesktop(a, { lines: HB }) });
add({ id: 'v8-hero-A-mobile-1080x1350', brief: 'V8', W: 1080, H: 1350, usedBy: 'Landing section hero, headline A (mobile crop)', words: 'Get your first crush free / Get my free first crush (10)', render: (a) => heroMobile(a, { lines: HA }) });
add({ id: 'v8-hero-B-mobile-1080x1350', brief: 'V8', W: 1080, H: 1350, usedBy: 'Landing section hero, headline B (mobile crop)', words: 'See it crush. Then decide. / Get my free first crush (10)', render: (a) => heroMobile(a, { lines: HB }) });

// V9 — the math
add({ id: 'v9-the-math-1080x1350', brief: 'V9', W: 1080, H: 1350, usedBy: 'P11 (FB+IG, Jan 27)', words: '4 hauls → 2. About $500/month saved.* / *Example. Your numbers will vary. (11)', render: () => `
<div style="position:absolute;left:76px;right:76px;top:110px">
<p class="h w" style="font-size:250px;line-height:.86;white-space:nowrap"><span class="y">4</span> hauls</p>
<p class="h" style="font-size:250px;line-height:.86;white-space:nowrap;display:flex;align-items:center;gap:40px"><svg width="230" height="150" viewBox="0 0 230 150" aria-label="arrow"><path d="M10 75 H170 M120 22 L190 75 L120 128" fill="none" stroke="${C.orange}" stroke-width="34" stroke-linecap="square" stroke-linejoin="miter"/></svg><span class="y">2.</span></p></div>
<div style="position:absolute;left:0;right:0;top:600px;height:330px;background:var(--orange);display:flex;flex-direction:column;justify-content:center;padding:0 76px;color:var(--ink)">
<p class="h" style="font-size:90px">About</p><p class="h" style="font-size:118px;margin-top:4px;white-space:nowrap">$500/month saved.*</p></div>
<p style="position:absolute;left:76px;top:975px;margin:0;font-family:Lato;font-weight:700;font-size:40px;color:#fff">*Example. Your numbers will vary.</p>
<div style="position:absolute;left:76px;right:76px;bottom:76px">${footerLogoRight(86)}</div>` });

// ---------- contrast check ----------
function lum(hex) { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(c => c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };
const pairs = [['white', 'navy'], ['yellow', 'navy'], ['orange', 'navy'], ['ink', 'orange'], ['ink', 'yellow'], ['ink', 'green'], ['white', 'orange']];
console.log('Contrast:', pairs.map(([f, b]) => `${f} on ${b} ${ratio(C[f], C[b])}:1`).join(' | '));

// ---------- render ----------
(async () => {
  const browser = await chromium.launch();
  for (const a of A) {
    const file = path.join(HTML, a.id + '.html');
    fs.writeFileSync(file, page(a, a.render(a)));
    const p = await browser.newPage({ viewport: { width: a.W, height: a.H }, deviceScaleFactor: 1 });
    await p.goto('file://' + file, { waitUntil: 'networkidle', timeout: 60000 });
    const ok = await p.evaluate(async () => {
      await Promise.all(["800 40px 'Barlow Condensed'", "700 40px Lato", "400 40px Lato"].map(f => document.fonts.load(f)));
      await document.fonts.ready;
      const imgs = [...document.images].every(i => i.complete && i.naturalWidth > 0);
      return { barlow: document.fonts.check("800 40px 'Barlow Condensed'"), lato: document.fonts.check("700 40px Lato"), imgs };
    });
    // flag any text overflowing the canvas
    const overflow = await p.evaluate(() => { const c = document.querySelector('.c'); return c.scrollWidth > c.clientWidth || [...document.querySelectorAll('p')].some(e => e.scrollWidth > e.clientWidth + 1); });
    await p.screenshot({ path: path.join(PNG, a.id + '.png'), clip: { x: 0, y: 0, width: a.W, height: a.H } });
    console.log(a.id, JSON.stringify(ok), overflow ? 'OVERFLOW' : '');
    await p.close();
  }
  await browser.close();

  // ---------- contact sheet ----------
  const cards = A.map(a => `<figure class="${a.placeholderAsset ? 'ph' : ''}"><a href="png/${a.id}.png"><img src="png/${a.id}.png" alt="${a.id}" loading="lazy"></a>
<figcaption><b>${a.id}</b><span>${a.W} × ${a.H} · brief ${a.brief}</span><span>${a.usedBy}</span><span class="w">On-image text: ${a.words}</span>
<span><a href="html/${a.id}.html">HTML source</a>${a.placeholderAsset ? ' · <em>placeholder, not for publishing</em>' : ''}</span></figcaption></figure>`).join('\n');
  fs.writeFileSync(path.join(ROOT, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Free First Crush: visual assets (contact sheet)</title>${FONTS}
<style>body{margin:0;background:${C.navy};color:#fff;font-family:Lato,sans-serif}header{padding:40px 48px 8px}h1{font-family:'Barlow Condensed';font-weight:800;font-size:56px;margin:0;color:${C.yellow}}
header p{max-width:900px;line-height:1.6;color:#d9dbe8}main{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:28px;padding:24px 48px 64px}
figure{margin:0;background:#fff;color:${C.ink};border-radius:14px;overflow:hidden;display:flex;flex-direction:column}figure img{width:100%;display:block;background:${C.mid}}
figure.ph{outline:4px dashed ${C.yellow}}figcaption{padding:14px 16px 18px;display:flex;flex-direction:column;gap:5px;font-size:14px;line-height:1.4}figcaption b{font-family:'Barlow Condensed';font-size:22px}
figcaption .w{color:#555}a{color:${C.ink}}</style></head><body><header><h1>Free First Crush: visual assets</h1>
<p>Pixel · 2026-12-21 · DRAFT, nothing here is approved for publishing. Bundled under Nova's PENDING rows in company/approvals.md. Specs, shot lists and the brand check are in <a style="color:${C.yellow}" href="SPEC.md">SPEC.md</a>. Click a thumbnail for the full-size PNG. Dashed yellow outline = placeholder layout waiting for a photo.</p></header>
<main>${cards}</main></body></html>`);
  console.log('assets:', A.length);
})();
