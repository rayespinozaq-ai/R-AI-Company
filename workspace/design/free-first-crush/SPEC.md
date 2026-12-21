# Design Spec: Free First Crush visual assets

- **Owner:** pixel (Design), 2026-12-21. **Status:** DRAFT. Nothing here is approved for publishing.
- **Answers:** the 10 visual briefs (V1, V2, V3, V4a, V4b, V5, V6, V7, V8, V9) in `workspace/marketing/2026-12-21-free-first-crush-copy.md` §6, for the campaign in `workspace/marketing/2026-12-21-free-first-crush-campaign.md`.
- **Approval:** these assets are bundled under Nova's existing `PENDING` rows in `company/approvals.md` (organic posts, Meta lead ads, email, landing section). No new rows were added. Approving a Nova row approves its visuals listed below.
- **Contact sheet:** `index.html` (open it in a browser; every render with its name, size and the post/ad it belongs to).

## Folder layout

| Path | What |
|---|---|
| `png/` | 27 renders at the exact pixel size (25 publishable drafts + 2 placeholder layouts marked `PLACEHOLDER`) |
| `html/` | The source for each render: one self-contained HTML/CSS file per asset. Images load from `../source/` by relative path; fonts load from Google Fonts |
| `source/` | Photos and logos downloaded from trexcrush.com on 2026-12-21 (see "Source files") |
| `_build/build.js` | Generator. `node workspace/design/free-first-crush/_build/build.js` rebuilds every HTML file, PNG and `index.html`. Change copy here, never in the PNGs |

## Global spec (applies to every asset)

**Colors (exact hex from `company/brand.md`):**

| Use | Color | Hex |
|---|---|---|
| Background, overlays (photo overlays are this navy at 85–97% opacity behind text) | Deep Navy | `#070928` |
| Text on orange, yellow and green (button text, badges, BEFORE/AFTER tags, stats band) | Ink Navy | `#0B0D26` |
| Buttons, "$125 flat after" badge, step numbers, rules, V9 stats band, V9 arrow | Crush Orange | `#F35C1C` |
| Key words in headlines on navy; BEFORE tag | T-REX Yellow | `#FED501` |
| AFTER tag | Savings Green | `#8CC731` |
| Main headline text on navy | White | `#FFFFFF` |
| Placeholder hatch only (not in publishable assets) | Mid Navy | `#1C2160` |

**Contrast (WCAG ratio, calculated by the build script):** white on navy 19.47 · yellow on navy 13.66 · orange on navy 5.89 · ink on orange 5.78 · ink on yellow 13.40 · ink on green 9.39. **White on orange is 3.30 and is not used anywhere.**

**Fonts:**
- Headlines, buttons, badges, tags: **Barlow Condensed 800**, line height 0.96, sentence case (BEFORE/AFTER tags are uppercase labels, as Nova's brief specifies). Google Fonts: `family=Barlow+Condensed:wght@700;800`.
- Small text (the V9 footnote, placeholder notes): **Lato 700/400**. Google Fonts: `family=Lato:wght@400;700;900`.
- Canva: both fonts are in Canva's font library. Figma: install them from Google Fonts.

**Logo:** the lockup is the white icon (`source/T-REX-CRUSH-LOGO_WHITE-1-300x254.png`) followed by the white wordmark (`source/trexcrush-wordmark-white.png`, height = 0.42 × icon height, gap = 0.18 × icon height). It always sits on Deep Navy or on a navy overlay of 90% or more, in a bottom corner. The one exception is the V8 web hero, where it goes top-left as the site header. **Only white raster logos exist** (the icon is 300 px wide). We still need a full-color or dark logo for light backgrounds, plus vector SVG/AI source files. **Pending from the founder.**

**Safe margins:** 56–84 px on social canvases. Stories keep all text and the logo between y = 250 and y = 1670.

**Exports for publishing:** use the PNGs as they are. For Meta and LinkedIn, PNG or high-quality JPG are both fine. For the email header, export a JPG of 200 KB or less and set the alt text to "Your first crush is on us. T-REX CRUSH".

## Source files (downloaded 2026-12-21)

| File | From | Size |
|---|---|---|
| `trexcrush-crush-poster.jpg` | https://trexcrush.com/wp-content/uploads/2026/11/trexcrush-crush-poster.jpg | 1280×720 |
| `trexcrush-before.jpg` | https://trexcrush.com/wp-content/uploads/2026/11/trexcrush-before.jpg | 722×708 (load of pallets and lumber in a roll-off, drum behind) |
| `trexcrush-after.jpg` | https://trexcrush.com/wp-content/uploads/2026/11/trexcrush-after.jpg | 714×766 (same container after crushing) |
| `trexcrush-wordmark-white.png` | https://trexcrush.com/wp-content/uploads/2026/11/trexcrush-wordmark-white.png | 400×76 |
| `T-REX-CRUSH-LOGO_WHITE-1-300x254.png` | https://trexcrush.com/wp-content/uploads/2023/11/T-REX-CRUSH-LOGO_WHITE-1-300x254.png | 300×254 |

All five files are T-REX CRUSH's own published assets. No stock imagery and no third-party logos are used.

---

## V1: Before/after, "Stop paying to haul air."

| | |
|---|---|
| Files | `png/v1-before-after-1080x1350.png` (P1 FB+IG, Jan 4) · `png/v1-before-after-1200x1200.png` (P7 LinkedIn Jan 19, P12 LinkedIn Jan 29) |
| Copy (exact) | "Stop paying to haul air." · tags "BEFORE" / "AFTER" · button "First crush free". 10 words |
| Colors | Navy background; headline yellow; BEFORE tag ink on yellow; AFTER tag ink on green; button orange with ink text |
| Type | Headline Barlow 800, 150 px (1080×1350) / 140 px (1200×1200), on 2 lines ("Stop paying / to haul air."). Tags 40 px. Button 60 px, 96 px tall, 6 px radius |
| Layout | A column with 64 px padding: headline at the top; then the before and after photos side by side (each half the width less a 20 px gap, 14 px radius, cover crop, tags 22 px in from the top-left); then a footer row with the orange button on the left and the logo lockup (86 px icon) on the right |
| Canva/Figma | Start from a 1080×1350 page and fill it navy. Add two rounded image frames side by side for the before and after photos. Use the tag pills as small rectangles (6 px radius). Duplicate to 1200×1200 and shrink the headline to 140 |

## V2: "Keep your hauler. We just crush."

| | |
|---|---|
| Files | `png/v2-keep-your-hauler-1200x1200.png` (P2 LinkedIn Jan 5, P3 FB Jan 7, P10 LinkedIn Jan 26) · `png/v2-keep-your-hauler-1080x1350.png` (IG crop, only if cross-posted) |
| Copy | "Keep your hauler." (white) / "We just crush." (yellow). 6 words |
| Photo | Crush poster, full-bleed, cover crop anchored at 93% horizontal so the boom, drum, dumpster and truck-side logo stay in frame |
| Overlay | A vertical navy gradient: 35% at the top, 15% at 30%, 55% at 48%, 90% at 62%, 96% at the bottom. The drum stays clear and the text sits on 90%+ navy |
| Type | Barlow 800, 150 / 140 px, bottom-left, with the logo below it (86 px icon) |
| Canva/Figma | Full-bleed photo, a gradient rectangle above it, and the text block anchored bottom-left with 72 px padding |

## V3: P5 Instagram carousel (5 slides, 1080×1350)

| Slide | File | Exact on-image text | Notes |
|---|---|---|---|
| 1 | `png/v3-carousel-1-cover-1080x1350.png` | "Your free first crush, in 4 steps" (7 words) | Crush poster with the same overlay as V2. Three lines: white / yellow / white, 150 px |
| 2 | `png/v3-carousel-2-book-1080x1350.png` | "1." + "Book online or call." / "Tell us your site." | Navy. Orange numeral 440 px, 140×12 orange rule, text 118 px white/yellow, block centred vertically |
| 3 | `png/v3-carousel-3-crush-1080x1350.png` | "2." + "We show up." / "Drum goes in." / "Minutes." | Same as slide 2 |
| 4 | `png/v3-carousel-4-decide-1080x1350.png` | "3." + "See the room you got back." / "Then decide." + BEFORE/AFTER tags | Numeral 300 px, text 104 px, before/after pair underneath (per brief) |
| 5 | `png/v3-carousel-5-keep-1080x1350.png` | "4." + "Keep your hauler." / "$125 flat after." / "No contract." | "$125 flat after." in yellow |

- The step numbers come from Nova's slide text ("1. Book online…"). The numeral is set large and orange as the graphic, and the sentence follows.
- **[PHOTO NEEDED: construction job-site crush, if one exists]**. If shot S1 below exists, swap it into slide 1 in place of the poster, with the same overlay and text.
- **Reel option:** Nova's P5 allows a Reel if crush video exists. None exists yet (shot S3). If one arrives, use slides 1–5 as on-screen captions, Barlow 800, in the 1080×1920 safe zone.

## V4a: Lead ad A ("Get your first crush free" + "$125 flat after")

| | |
|---|---|
| Files | `png/v4a-feed-before-after-1080x1080.png` (Ad A v1 and Ad B v2, feed) · `png/v4a-feed-poster-alt-1080x1080.png` (Ad A v2, feed: "V4a alt (crush poster)") · `png/v4a-story-1080x1920.png` (Stories placement, all V4a ads) |
| Copy | "Get your first crush free" (white "Get your first" / yellow "crush free") + badge "$125 / flat after". The feed before/after version adds BEFORE/AFTER tags. 8–10 words |
| Badge | Orange circle, 250 px (feed) / 270 px (story), ink text 60–64 px Barlow 800, 8 px navy ring. Feed before/after version: overlaps the AFTER photo's lower-right. Poster alt: top-right over the sky |
| Story | Navy canvas. Headline at y = 300 (160 px). Poster as a full-width band at y = 680–1288, shown at its native resolution (no upscaling, so it stays sharp). Badge overlapping the band's lower-right. Logo at y = 1480. Nothing sits in the top or bottom 250 px |
| Note | Ad A variant 2's *ad headline* is "Stop paying to haul air", but the brief fixes the on-image text as "Get your first crush free", so the image keeps that text and the ad headline field carries the other line |

## V4b: Lead ad B variant 1 ("Crush the dumpster you have.")

| | |
|---|---|
| Files | `png/v4b-feed-poster-fallback-1080x1080.png` · `png/v4b-story-poster-fallback-1080x1920.png` (both publishable with the fallback photo) · `png/v4b-feed-PLACEHOLDER-1080x1080.png` (layout for the warehouse photo, **not for publishing**) |
| Copy | "Crush the dumpster" (white) / "you have." (yellow). 5 words |
| Photo | **[PHOTO NEEDED: roll-off loaded with cardboard, film or pallets at a warehouse]**, shot S2. The fallback (per brief) is the crush poster, with the same overlay as V2 (feed) or the band layout from V4a (story) |
| Swap-in | When S2 arrives, place it in the placeholder frame (16 px inset, 14 px radius) and delete the hatch |

## V5: Warehouse and plant waste

| | |
|---|---|
| Files | `png/v5-cardboard-1200x1200.png` (P4 LinkedIn Jan 11) · `png/v5-cardboard-1080x1350.png` (P8 IG Jan 21) · `png/v5-pallets-1200x1200.png` (P6 FB Jan 15) · `png/v5-pallets-1080x1350.png` (IG crop of P6, if cross-posted) · `png/v5-cardboard-PLACEHOLDER-1080x1350.png` (**not for publishing**) |
| Copy | P4/P8: "Cardboard fills / on air." (white) + "We crush it." (yellow). P6: "Pallets. Scrap. / Plastic." (white) + "Fewer hauls." (yellow) |
| Photo | **[PHOTO NEEDED: cardboard/pallet load]**, shot S2. The fallback (per brief) is the before/after pair. The pallet version is a good match, because the "before" photo *is* a pallet load. The cardboard version is not: see fix item F2 |
| Layout | Same as V1 without the button: headline, photo pair, logo bottom-right |

## V6: "What we can't crush" (P9, 1080×1350)

| | |
|---|---|
| File | `png/v6-what-we-cant-crush-1080x1350.png` |
| Copy | "What we can’t crush:" (yellow) / "concrete, brick, dirt." (white) / orange rule / "We’ll tell you." (white). 10 words. Curly apostrophes |
| Type | Barlow 800, 168 px / 168 px / 110 px. Rule 180×14 px orange, 3 px radius |
| Layout | Navy, no photo (per brief). Text block left-aligned with 84 px side padding, starting about 216 px from the top. Logo bottom-right |

## V7: Email header (1200×600, optional)

| | |
|---|---|
| File | `png/v7-email-header-1200x600.png` |
| Copy | "Your first crush" (white) / "is on us" (yellow), 118 px. 6 words |
| Photo | Crush poster, cover crop (50% / 45%), with the truck, boom, drum and dumpster across the frame. A horizontal navy overlay runs from 97% on the left to 20% on the right, so the text sits on 93%+ navy |
| Logo | Bottom-left, 70 px icon |
| Use | **Prospects only.** The founder confirmed the free first crush is once per customer, so don't use this header on the existing-customer version of the email. Use no header there, or ask Nova for a "$125 flat" line |

## V8: Landing hero (desktop 1920×1080, mobile 1080×1350), headlines A and B

| | |
|---|---|
| Files | `png/v8-hero-A-desktop-1920x1080.png` · `png/v8-hero-B-desktop-1920x1080.png` · `png/v8-hero-A-mobile-1080x1350.png` · `png/v8-hero-B-mobile-1080x1350.png` |
| Copy | A: "Get your first" (white) / "crush free" (yellow). B: "See it crush." (white) / "Then decide." (yellow). Button: "Get my free first crush" |
| Desktop | Poster full-bleed (16:9, exact fit at 1.5× scale). Overlay is a left-to-right navy gradient: 95% → 88% at 38% → 45% at 70% → 35%. Logo top-left at (120, 64) as the site header. Headline 180 px at (120, 330). Button 92 px tall, 6 px radius, Barlow 800 44 px, orange with ink text |
| Mobile | Poster at 90% horizontal, vertical navy gradient, logo top, headline 150 px, button 104 px tall |
| For forge / web admin | **These are mockups.** Build the headline, subhead and button as live HTML text (needed for accessibility and SEO), on top of `source/trexcrush-crush-poster.jpg` with a CSS overlay: `linear-gradient(90deg, rgba(7,9,40,.95) 0%, rgba(7,9,40,.88) 38%, rgba(7,9,40,.45) 70%, rgba(7,9,40,.35) 100%)`. Nova's §5 subhead and secondary link ("Or call (469) 756-8851") go under the headline on the live page; they were left off the mockup to match the brief |

## V9: The math (P11, 1080×1350)

| | |
|---|---|
| File | `png/v9-the-math-1080x1350.png` |
| Copy | "4 hauls" / "→ 2." · stats band: "About" / "$500/month saved.*" · footnote "*Example. Your numbers will vary." (11 words) |
| Layout | Navy top with "4" and "2." in yellow and "hauls" in white, Barlow 800 250 px. The arrow is a 34 px-stroke orange SVG, because the font's arrow glyph rendered too thin. Full-width orange stats band (y = 600–930) with ink text: "About" 90 px, "$500/month saved.*" 118 px. Footnote in Lato 700, 40 px white on navy, directly below the band. Logo bottom-right |
| Source of figures | The website's published example (4 hauls to 2 at $500 a haul is $1,000 saved, minus $500 of crushes, about $500 a month net). The visual doesn't use the "4 × $125" breakdown that Nova marked `[CONFIRM]`, so the open question stays in the caption, not the image |

---

## Placeholders: shot list and image-generation prompts

The brand guide calls for **real T-REX CRUSH job-site photography**. The prompts below are for internal layout comps only and are **never to be published**. Real shots replace them.

**S1. Construction job-site crush (V3 slide 1; optional swap for V2/V8).**
- **Shot list:** landscape 4:3 or larger, at least 3000 px wide. The truck and drum lowering into an orange open-top roll-off at an active DFW job site (framing, drywall scrap). Shoot from about 30 m at chest height, with the drum mid-crush and the boom fully in frame. Overcast or morning light. Leave sky above the boom for text. No customer signage, GC logos, people's faces or license plates.
- **Image-gen comp prompt:** "Photorealistic wide shot of a white work truck with an orange hydraulic boom lowering a heavy steel drum into an orange open-top roll-off dumpster full of framing lumber scrap and drywall offcuts, active residential construction site in North Texas, overcast morning light, empty sky in upper third, no logos, no text, no people's faces, 35mm, documentary style."

**S2. Warehouse roll-off with cardboard, film and pallets, before and after (V4b, V5).**
- **Shot list:** the same container, same tripod position and same framing, shot twice: before the crush (loose boxes, stretch film, broken pallets heaped above the rim) and after it (load visibly lower). Portrait 4:5 and square crops should both work, so keep the container centred with margin. Dock or yard setting. No customer branding on boxes, trailers or the building.
- **Image-gen comp prompt:** "Photorealistic view of an open-top roll-off dumpster at a warehouse loading dock, overflowing with loose flattened cardboard boxes, clear stretch film and broken wooden pallets, daylight, concrete yard, no brand names or logos on boxes, no text, eye-level, centered composition."

**S3. Vertical crush video for an Instagram Reel (P5 Reel option).**
- **Shot list:** 1080×1920, 15–20 s, phone held vertical on a tripod. Open on the full container (2 s), then the drum lowers (5 s), the crush (5 s) and the drum lifts to reveal the room gained (5 s). Ambient audio is fine. Same no-branding rules as above.

---

## Brand-consistency check (pixel, 2026-12-21)

**PASS**
- [x] **Color:** only brand hex values are used. Text on orange, yellow and green is Ink Navy everywhere. White on orange (3.30:1) is never used.
- [x] **Contrast:** every text-to-background pair is 5.78:1 or better. Text over photos sits on navy overlays of 85%+ (checked visually on the renders of V2, V3 cover, V4a/V4b, V7 and V8).
- [x] **Fonts:** Barlow Condensed 800 for headlines, buttons, badges and tags; Lato for the footnote. Verified as loaded (`document.fonts.check`) before every render.
- [x] **Logo:** white lockup on navy or a dark overlay, in a bottom corner. V8 puts it top-left because it is the site header.
- [x] **On-image text is 12 words or fewer** on every asset (word counts are listed on the contact sheet; the maximum is 11, on V9).
- [x] **One number or one before/after per visual**, as Nova's briefs specify. V4a pairs the before/after with the "$125" badge, and V9 shows "4 → 2" with one savings figure, both exactly as briefed.
- [x] **Copy:** word for word from Nova's §6 / §1 P5 / §5. No invented claims. No disposal-fee claims, no "up to 80%", no customer names, no testimonials.
- [x] **`[CONFIRM GUARANTEE TERMS]`:** no visual carries the 20% guarantee, so no on-image placeholder was needed. The placeholder stays visible in Nova's captions, where the claim lives.
- [x] **Sizes:** they match the briefs. Stories keep text out of the top and bottom 250 px. The rendered PNGs are exactly the stated pixel size.
- [x] **Imagery:** only T-REX CRUSH's own photos. No stock, landfill or green-earth imagery, and no third-party logos.

**FIX / FLAG**
- [ ] **F1. Poster resolution (founder).** `trexcrush-crush-poster.jpg` is only 1280×720 (a video frame). It's upscaled 1.5–1.7× in V2, V3 slide 1, V4a alt, V4b feed and V8, so it looks slightly soft at full size (fine on phones). **Ask:** send the original video or a full-resolution still. The V4a/V4b stories, V7 and the before/after assets are not affected.
- [ ] **F2. V5 cardboard image mismatch (founder/nova).** The "Cardboard fills on air." headline sits on the fallback photo pair, which shows pallets and lumber, not cardboard. It's acceptable as a briefed fallback, but a sharp-eyed ops manager will notice. **Options:** (a) shoot S2 before Jan 11; (b) use the pallet version (`v5-pallets-*`) for P4/P8 too; (c) publish the fallback as is.
- [ ] **F3. Logo files (founder).** Only white raster logos exist (icon 300 px wide). They're fine at the sizes used, but we need a full-color/dark version for light backgrounds and vector (SVG/AI) files for print and large hero use. The wordmark's tagline ("We Crush It Delivering Big Savings To You") is too small to read at social sizes. That's normal for a lockup, but a tagline-free wordmark would be cleaner.
- [ ] **F4. V7 email header is for prospects only.** The free first crush is once per customer (confirmed 2026-12-21), so don't send this header to existing customers.
- [ ] **F5. V8 hero must be built as live text** by forge or the web admin. Don't upload the PNG with text baked in. The CSS overlay is in the V8 section.
- [ ] **F6. Photo backgrounds (founder, quick confirm).** The "before" photo shows a municipal water tower in the far background, and the poster shows a yard and buildings behind the truck. Neither shows customer branding that we can see. Both photos are already public on trexcrush.com. Please confirm the sites can't be identified as a customer's.
- [ ] **F7. LinkedIn format.** Nova's briefs ask for 1200×1200 squares on LinkedIn, and that is what was delivered. If the founder prefers LinkedIn's 1200×627 landscape link format, the generator can add those versions.

## Assumptions
- Square (1200×1200) LinkedIn images are used as briefed, not 1200×627.
- The V8 headline A/B mockups are both delivered. The founder picks one along with Nova's headline A/B choice on the landing-section row.
- The V5 pallet version also gets a 1080×1350 crop in case P6 is cross-posted to Instagram (the brief lists both sizes for V5).
- Placeholder layouts (`*-PLACEHOLDER-*`) are internal and carry their own "not for publishing" label.
