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
| #D1BFA8 | Sand | `sand` | accent on dark surfaces, CTA block, progress bar, selection |

**Context-aware accent:** `brand` = charcoal on light surfaces and sand inside `on-dark` surfaces. `text-on-brand` gives the readable text color for either case. Any `bg-navy` surface must also carry `on-dark`.
Sand is never used as text on off-white (contrast is too low).

## Typography (self-hosted via @fontsource; Inter and other generic fonts are excluded per the brief)
| Role | Font | Settings |
|---|---|---|
| Headings | **Archivo** (variable, expanded) | 700–800, `font-stretch` 112–118%, tracking -0.02 to -0.03em |
| Body | **Instrument Sans** (variable) | 400–600; also nav, buttons and forms |
| Technical labels | **IBM Plex Mono** | 400–600; section labels, categories, dates, numbers, badges, DB fields |

## Logo
Four rounded squares in a 2×2 grid forming a "C": the top-left block and connectors use the accent (steel on light, sand on dark), and the bottom-right block is faded (the C's opening). See `components/Logo.tsx` and `app/icon.svg`.

## Layout
- `.container-x`: max 1200px, 20px gutter on mobile, 32px from md up.
- Sections: `py-24`–`py-28`, alternating off-white, light steel (`soft`) and charcoal.
- Cards: `rounded-3xl`, mostly `bg-soft` (no border), with a hover lift. Page tops are charcoal.
- Buttons: pill (`rounded-full`), with a sliding-arrow hover and press scale.
- Breakpoints: Tailwind defaults. Nav collapses below `xl` (1280px).

## Motion (components/Motion.tsx)
- `Reveal`: fade and rise once in view. `Stagger` / `StaggerItem`: staggered children.
- `SplitWords`: word-by-word masked headline reveal (page headers on load; section headings with `inView`, once they scroll in).
- `ParallaxFrame amount={n}`: an image drifts inside its clipped frame on scroll (founder portraits).
- `SceneRail` (separate file): numbered section rail on the right edge, wide screens only; names on hover.
- `DecodeText`: mono labels decode letter by letter once in view (used by `Index`).
- `WipeReveal`: images uncover along the menu's diagonal, a light grey band ahead (portraits, article covers, work thumbnails).
- `RiseLetters`: the footer wordmark rises letter by letter.
- Homepage rhythm: sections alternate between hairline lists, cards (steps, work), a numbers band and an accordion, so no two neighbours share a layout. One yellow action (Free preview) stays in the header once the hero is passed.
- Hero: a browser window on the sample café site, on a dark stage under a spotlight (warm glow, two soft beams). The spotlight starts on the headline and follows the window to the middle as you scroll. The window starts at the bottom of the screen, leaning back 24°, with only its browser bar and the café's nav showing, to invite the scroll; scrolling raises it, straightens it and grows it to most of the screen (never all of it), then the café site scrolls inside it and the window moves on with the page. Across the whole story it turns from facing left to facing right (as the old projects phone did), eased at both ends. The spotlight fades back to plain ink before the next section so there is no seam. Only transform and opacity animate.
- `Parallax speed={n}`: scroll-linked vertical drift.
- `CountUp`, `Spotlight` (cursor glow), `ScrollProgress`.
- Easing: `[0.22, 1, 0.36, 1]`, 0.5–1s. Everything is disabled under `prefers-reduced-motion`.
- Page transitions are in `app/template.tsx`.

## Playful layer: "sticker workbench" (2026-11-27)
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
- Eyebrow label above each section heading.
- Final CTA block (navy, rounded) near the end of most pages.
- Animations are subtle (fade-up, slow float) and turn off with `prefers-reduced-motion`.

## Text color and labels
- Secondary text (`steel` / `slate`) is #5F676B: 5.1:1 on the page ground (it was #6C7478, 4.2:1, under the 4.5:1 minimum).
- Menu labels match the page names (Services, Projects, Pricing, Insights, Contact, Process).
- Every button that starts a project says **Get my free preview**.

## Menu
Diagonal full screen (`SiteShell.tsx`): the dark menu comes in over the page. A diagonal edge (sloping down to the right, 8°) sweeps from the top of the screen to the bottom, uncovering the menu above it, led by three bands in white, light grey and grey (a layered wipe); the menu's content stays level and drifts down slightly into place. Underneath, the page is pushed: it turns clockwise in place, zooming just enough that it always covers the whole screen. Five big links stagger in, with a preview on the left that changes with the hovered link; small links for Home, About, Insights and Process; a footer row with the location and the free-preview button. Closing sweeps the edge back up. Under reduced motion the menu fades in.
