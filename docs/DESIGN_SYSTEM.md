# Design System

## Theme: Monochrome Industrial (claude.md §2, updated by the user 2026-11-26)

## Colors: palette "Stone Loft" (locked in `web/src/app/globals.css`)
Tailwind's default colors are removed, so only these exist.

| Hex | Name | Token (exact) | Role alias used in components |
|---|---|---|---|
| #1F2426 | Charcoal | `ink` | `navy`: primary text, dark sections, primary button on light |
| #6C7478 | Steel | `steel` | `slate`: secondary text, labels, logo accent on light |
| #B8BFC2 | Light steel | `mist` | `soft` = light steel blended 38% into off-white (section and card surfaces); borders |
| #EEF1F2 | Off-white | `paper` | `white`: page background, text on dark |
| #D1BFA8 | Sand | `sand` | the one accent: primary actions on dark, live or selected state, text selection |

**Context-aware accent:** `brand` = charcoal on light surfaces and sand inside `on-dark` surfaces. `text-on-brand` gives the readable text color for either case. Any `bg-navy` surface must also carry `on-dark`.
Sand is never used as text on off-white (contrast is too low). Caution yellow was tried and removed on 2026-12-08.

## Signature: the cut
The menu's 8° diagonal, sloping down to the right, is the site's one recurring shape. `--cut` (14.05vw) is how far it drops across the screen.
- Headlines (`CutText` in `Motion.tsx`): two halves slide along the cut and lock together. A thin gap (`--kerf`) stays only in the hero and the footer wordmark; small type looks broken with it.
- It is drawn as liquid: no straight or sharp edges. The slope stays, the line is a curve.
- Section edges: `<Edge at="top" | "bottom" />` in `Liquid.tsx`, a page-coloured curve laid over a dark section (which needs `relative`, and no vertical clipping). It sloshes with the scroll speed and settles; still under reduced motion.
- Reveals and the chosen plan pour in behind a wavy front (`flow()` in `Liquid.tsx`).
- Buttons fill from below with a rolling drop (`.liquid-fill`) and squash under a press (`--ease-jelly`, for liquid things only). Hovered titles change tone along it (`.cut-hover`: steel on light, sand on dark).
- Project frames have one deep corner (from md up) that fills out on hover. The day bars lean with it.

## Glass
Smoky glass is only for what floats over the page or leads to the free preview. The open menu is the same glass, thicker. Cards and sections stay solid.
- `.glass` (globals.css): charcoal at 76–80% with a light blur, dark enough for an off-white label over any section. Chromium on a computer also bends what is behind it (`BendFilter`, switched on by `html[data-bend]`); other browsers and phones keep the blur. Solid under `prefers-reduced-transparency`.
- Header (`GlassBar.tsx`): tied to the scroll, so scrolling back undoes it and it can rest at any point. Between 45% and 85% of the first screen "Free preview" stretches out of the Menu button, necks and snaps off; it also merges while the menu is open and on the form page. Round capsules at rest; the neck thins to two points that draw back into round ends. The outline is a computed path, so it needs no filter. The wordmark's plate grows from a drop over the first 120px. At 350px and below the label shortens to "Preview" so the two never touch.
- Main button (`Pour.tsx`): a glass vessel of sand-coloured liquid with its surface on the diagonal; the label is charcoal on the liquid and off-white on the glass. Used in the hero, the header and the closing section only. The header one rises with the scroll and replaces the progress bar; its surface never rests across the label.
- Hero slab (`WindowHero.tsx`): lands as a drop on the headline's cut, runs along it into a capsule, then spreads into the window's frame. It is clear and slightly magnifies (10%) whatever part of the headline is under it, live, so the halves are seen sliding through it. The headline is cut out around the glass's outline and a second, larger copy that moves with it is cut to the inside, so it looks the same everywhere and uses no backdrop filter. The halves never fade: they slide off the screen, behind the window.

## Typography (self-hosted via @fontsource; Inter and other generic fonts are excluded per the brief)
| Role | Font | Settings |
|---|---|---|
| Headings | **Archivo** (variable, expanded) | 700–800, `font-stretch` 112–118%, tracking -0.02 to -0.03em |
| Body | **Instrument Sans** (variable) | 400–600; also nav, buttons and forms |
| Technical labels | **IBM Plex Mono** | 400–600; categories, dates, badges, DB fields |

## Logo
Four rounded squares in a 2×2 grid forming a "C": the top-left block and connectors use the accent (steel on light, sand on dark), and the bottom-right block is faded (the C's opening). See `components/Logo.tsx` and `app/icon.svg`.

## Layout
- `.container-x`: max 1200px, 20px gutter on mobile, 32px from md up.
- Sections: `py-24`–`py-28`, alternating off-white, light steel (`soft`) and charcoal.
- Corners: 28px (`rounded-2xl`, `rounded-3xl`), which makes anything up to 56px tall a capsule; 16px (`rounded-xl`) for what sits inside a card. Cards stand apart with a gap, never joined in a grid with square inner corners.
- Cards: flat plates with a hairline border; neighbours share an edge (steps, pricing). No lift or shadow on hover, only a colour change. Page tops are charcoal.
- Buttons: capsules with a turning arrow, a liquid fill and a soft squash on press. The primary action is charcoal on light and sand on dark.
- Form fields: 16px text (smaller makes iPhones zoom), 1px steel outline, charcoal on hover and focus. A field with a problem gets a 2px charcoal outline and its own message below it; the first one is focused.
- Mockups: greys with at most one sand element each, soft corners (`.mock`).
- Breakpoints: Tailwind defaults. Nav collapses below `xl` (1280px).

## Motion (components/Motion.tsx)
- `Reveal`: fade and rise once in view. `Stagger` / `StaggerItem`: staggered children.
- `CutText`: the sliced headline (page headers on load; section headings with `inView`). `split` drives the halves apart again in the hero.
- `ParallaxFrame amount={n}`: an image drifts inside its clipped frame on scroll (founder portraits).
- `SceneRail` (separate file): section rail with slanted ticks on the right edge, wide screens only; names on hover.
- `WipeReveal`: images uncover along the menu's diagonal, a light grey band ahead (portraits, article covers, work thumbnails).
- Homepage rhythm: the payment slab (`Steps`: ₱0 open, the paid steps on a dark slanted plate), the job drawn to scale (`DayRule`: 46 leaning bars, one per day), hairline lists, one large project beside two small ones, and an accordion. One sand action (Free preview) stays in the header once the hero is passed.
- Hero: a browser window on the sample café site, on a dark stage under a spotlight (cool white glow, one band of sand light on the cut). As you scroll, the headline parts along the cut and the window rises. The spotlight starts on the headline and follows the window to the middle as you scroll. The window starts at the bottom of the screen, leaning back 24°, with only its browser bar and the café's nav showing, to invite the scroll; scrolling raises it, straightens it and grows it to most of the screen (never all of it), then the café site scrolls inside it and the window moves on with the page. Across the whole story it turns from facing left to facing right (as the old projects phone did), eased at both ends. The spotlight fades back to plain ink before the next section so there is no seam. Only transform and opacity animate.
- `Parallax speed={n}`: scroll-linked vertical drift.
- `Spotlight` (cursor glow).
- Easing: `[0.22, 1, 0.36, 1]`, 0.5–1s. A press goes down in 0.15s and wobbles back on release.
- Reduced motion: `MotionConfig` in `SiteShell.tsx` turns movement into plain fades; scroll-driven pieces check `useReducedMotion` themselves.
- Page change (`PageWipe.tsx`): a charcoal pour on the diagonal, with a light steel band on both edges, covers the old page, then runs off the bottom of the new one (about 0.9s). Any plain link to another page gets it. Back plays only the second half. A short fade under reduced motion.
- Large project card (`WorkGrid.tsx`): it holds in view while the two beside it pass. `holdShift` eases it into the hold and out again, tied to the scroll. Computers only.

## Playful layer: "sticker workbench" (2026-11-27, retired)
Replaced by the sleek editorial look (2026-12-02) and the industrial refinement (2026-12-08). Kept for history only.

The user asked for a more fun, less corporate feel while keeping the 3D laptop and phone. Pieces now look like stickers on a workbench:
- `.pop` (globals.css): 2px charcoal outline plus a hard 5px offset shadow (`--pop-shadow`: charcoal on light, sand inside `on-dark`). `.pop-hover` lifts it and grows the shadow. `.pop-sm` is the small version for buttons and chips.
- Tilt pieces with `rotate-*` and straighten them on hover with `hover:rotate-0`; the bounce easing is `--ease-bounce`.
- Caution yellow (`signal`, #FFB627) is now used as a surface (service cards, price tag, CTA block, step numbers, primary buttons), alternating with sand and off-white.
- Components: `TapeBand` (scrolling caution tape), `Doodle` (`DoodleArrow`, hand-drawn arrow). Service cards cycle colour and tilt by index (`i` prop), founder cards are taped polaroids (`i` prop), prices are hanging tags, process steps are yellow round badges with tilted cards, the CTA is yellow with a spinning ₱0 sticker, and the footer wordmark is a big yellow "handled." whose letters hop on hover.
- New animations: `animate-wiggle` (icons on hover), `animate-spin-slow` (sticker), `animate-bob` (hero arrow). All are off under reduced motion.

## Devices (CSS 3D)
The two devices share one build: an aluminium rim, a black bezel, stacked frame layers for thickness, and a glass screen. All are plain DOM with CSS 3D transforms (no WebGL).
- **Phone** (`PhoneProjects.tsx`): the projects wheel.
- **Laptop** (`LaptopScene.tsx`, in `LaptopHero.tsx`): a MacBook-style laptop built to the original model's measurements (312 × 221 mm base, 4 px per mm): aluminium base and lid with real thickness, black glass bezel with a notch, keyboard well with speaker grilles, wide trackpad, hinge bar, and the "h." mark on the lid. The hero story uses the original poses: closed and tilted away under the headline, the lid opens to 105° with the laptop about filling the view's width (not full screen), the sample site scrolls, then it closes into a slim slab at the same spot. A "Skip the intro" link jumps to the end.

## Sample site
The hero laptop's screen shows pre-made images in `public/sample/`. To change them, edit `lib/sampleSite.ts`, run `npm run dev`, open `/dev/sample-site` and press Export (development only; the page returns 404 in production). The painter draws a browser toolbar and, under it, `lib/sampleSite.ts`: a canvas painting of a made-up matcha café site ("leaf & whisk") with its own palette (cream, tea greens, wood) and the Fraunces serif. Edit that file to change what's on the screen. The Fraunces font is for this sample only, not for Handled's own pages.

## Conventions
- Every concept project shows the **Concept project** badge (accent tint).
- No labels or numbers above section headings. Numbers appear only where order matters (process steps) and in the menu.
- Final CTA block (navy, rounded) near the end of most pages.
- Animations are subtle (fade-up, slow float) and turn off with `prefers-reduced-motion`.

## Text color and labels
- Secondary text (`steel` / `slate`) is #5F676B: 5.1:1 on the page ground (it was #6C7478, 4.2:1, under the 4.5:1 minimum).
- Menu labels match the page names (Services, Projects, Pricing, Insights, Contact, Process).
- Every button that starts a project says **Get my free preview**.

## Menu
Frosted, smoky charcoal glass over the page you are on (`SiteShell.tsx`, `.frost`). A front on the 8° slope, hanging in the middle like a pour with light along its edge, sweeps from the top of the screen to the bottom; the menu's content stays level and drifts down slightly into place. On computers the page behind turns clockwise in place, zooming just enough that it always covers the screen; on touch screens it holds still. Text on the glass is off-white only: light steel falls below 4.5:1 over light pages. Solid charcoal under reduced transparency.

Five big links stagger in (`MenuLinks.tsx`). One clear glass capsule runs between them like a drop, following the pointer or keyboard focus, and rests on the current page, which also has a sand dot after its name. On the left, a preview in a thick glass frame changes with the link. Below: small links for Home, About, Insights and Process, the location and the free-preview button.

Closing sweeps the front back up, and pressing the button midway turns it back from where it is. Picking a link sends the page pour over the menu, and the new page appears with the menu gone and focus on its content. Under reduced motion the menu fades in.
