# Development Log

## 2026-11-26: Phase 1, public website
**Done**
- Scaffolded Next.js 15 + TS + Tailwind v4 in `web/` (`create-next-app`). Added `lucide-react`, `framer-motion`.
- Built all Phase 1 pages and shared components (see `TECHNICAL_DOCUMENTATION.md`).
- Wrote the founding story: two Benildean students who started Coreform on a whim because they love technology and want to solve real-world problems.

**Files created**
- `web/src/lib/site.ts`, `web/src/lib/data.ts`
- `web/src/components/*` (Logo, Button, Section, Reveal, ServiceIcon, ServiceCard, DemoBadge, Mockup, ProjectCard, ProjectFilter, CTA, Navbar, Footer, HeroVisual, FounderCard, PostCard, ContactForm)
- `web/src/app/**` (all routes), `sitemap.ts`, `robots.ts`, `icon.svg`, `not-found.tsx`
- Removed default `favicon.ico` and template SVGs in `public/`

**Bugs and fixes**
- `next/font/google` failed with "Cannot read properties of null (reading '1')" (the font loader can't parse the font file URLs Google now returns). Fixed by loading the fonts from a Google Fonts `<link>` in `layout.tsx`, with font families set in `globals.css`.
- `lucide-react` v1 has no `Linkedin` brand icon. Used `ExternalLink` instead.

**Decisions**
- Content is in typed static files (`data.ts`), not a database, for Phase 1. It is shaped like the planned Supabase tables so it can be migrated later.
- Project screenshots are drawn in code (`Mockup.tsx`) instead of stock images. They are light, consistent, and clearly concept visuals.
- Inquiry and contact use mailto until Phase 2, so no button pretends to submit to a backend that doesn't exist.

## 2026-11-26: Visual redesign (palette, type, motion)
**Why:** the user said the site didn't follow the font and color palette and asked for a more appealing design with parallax, transitions and animations.

**Findings:** fonts were loading correctly, but the palette leaked: amber, emerald, orange, violet, indigo, cyan and red appeared in badges, mockups, post covers and form messages.

**Done**
- Strict palette: only #101D35, #2563EB, #F5F7FA, #64748B and #FFFFFF, plus tints and opacity variants of them. No other Tailwind color scales are used anywhere in `src/`.
- Stronger type: `.display-xl` / `.display-lg` Manrope 800 with tight tracking; IBM Plex Mono for labels.
- Dark navy page tops on every page, with a grid texture and a blue glow.
- Motion (all respect `prefers-reduced-motion`):
  - Page transitions (`app/template.tsx`)
  - Scroll progress bar at the top
  - Navbar: hides on scroll down, shrinks, sliding active pill, animated mobile menu
  - Hero: word-by-word headline reveal, layered parallax mockups, tilt toward the pointer
  - Scrolling marquee of services
  - Count-up numbers (real counts: services, projects, steps, founders)
  - Staggered reveals on grids; alternating parallax project columns
  - Cursor spotlight on service cards; hover lift, rotate and colour changes on cards
  - Process timeline line fills as you scroll; Gantt bars grow in
  - Project filter: sliding pill and animated re-layout
  - FAQ accordions turn navy when open
  - Parallax shapes in the CTA, and a parallax "PURPOSE" word on About
  - Large "COREFORM" wordmark in the footer
- Buttons are now pills with a sliding-arrow hover and a press effect.

**Files**
- New: `components/Motion.tsx` (Reveal, Stagger, StaggerItem, SplitWords, Parallax, ScrollProgress, CountUp, Spotlight), `components/Marquee.tsx`, `components/ProcessTimeline.tsx`, `components/TimelineBar.tsx`, `app/template.tsx`
- Removed: `components/Reveal.tsx` (merged into Motion.tsx)
- Restyled: globals.css, Button, DemoBadge, Section, Mockup, ServiceCard, ProjectCard, PostCard, FounderCard, Navbar, HeroVisual, CTA, Footer, ContactForm, ProjectFilter, and all pages

**Bugs fixed**
- SplitWords used non-breaking spaces, so the headline couldn't wrap: 611px of sideways scroll at 390px. Now uses normal spaces between the word blocks.
- In the hero, parallax and the entrance animation both animated `y` and fought each other. They are now split into nested layers.
- Running `next build` while `next dev` is running corrupts `.next` (Internal Server Error). Stop the dev server before building, or delete `.next` and restart.

## 2026-11-26: Palette and typography lock-down
**Why:** the user asked again to follow the design palette and typography.

**Done**
- Removed all Tailwind default colors and fonts (`--color-*: initial`, `--font-*: initial`). Only the five brand colors and three brand fonts are defined.
- Replaced the invented shades (navy-800, brand-600, brand-50, line, black shadows) with brand colors or their opacity variants. Body text is pure Midnight Navy (no more navy/80).
- Fonts are now self-hosted with `@fontsource-variable/manrope`, `@fontsource-variable/inter` and `@fontsource/ibm-plex-mono`. The Google Fonts `<link>` is removed, so fonts load on any network.
- Font roles enforced: buttons moved from mono to Inter; in-card sub-headings moved from mono to Manrope.
- `next.config.ts`: `devIndicators: false` hides the dev-only "N" badge.

**Verified:** a browser audit of 13 pages found no computed color outside the palette (except the dev overlay, now hidden). Only the three brand fonts load, each in its role. Production build passes (39 pages); typecheck and lint are clean.

## 2026-11-26: Re-theme to Monochrome Industrial / Stone Loft
**Why:** the user updated `claude.md` §2 (the file was modified at 17:38) with a new theme, palette and typography rule, and asked to follow it. The two previous rounds had enforced the old navy/blue palette, which was the misunderstanding.

**Done**
- Palette replaced with Stone Loft. Component class names kept as role aliases (navy→charcoal, slate→steel, white→off-white, soft→light-steel tint), so no layouts changed.
- New context-aware accent: `--accent` is charcoal on light and sand under the `on-dark` utility. `text-on-brand` handles contrast. A script added `on-dark` to every `bg-navy` surface and swapped `text-white` for `text-on-brand` on accent fills.
- CTA block is now sand with charcoal text. The progress bar and selection are sand. Logo accent is steel on light and sand on dark. The favicon is redrawn. Article covers use charcoal, steel and light steel.
- Fonts: Archivo (expanded) for headings, Instrument Sans for body, IBM Plex Mono for labels. Manrope and Inter were removed (Inter is excluded by the brief).
- Resized the hero headline and footer wordmark for Archivo's wider letters.

**Verified:** the browser audit (13 pages) loads only Archivo, Instrument Sans and IBM Plex Mono, and finds no solid colors outside Stone Loft (blended tints aren't read by the script). Screenshots checked at 1440 and 390. Production build passes.

**Note:** Steel (#6C7478) on off-white (#EEF1F2) is about 4.2:1 contrast, just under WCAG AA for small text. It's used for secondary text only.

## 2026-11-26: Rebrand to Handled. and repositioning
**Why:** the founders settled the business direction (see "Decisions 2026-11-26" in `PROJECT_OVERVIEW.md`): local SMEs in Metro Manila, "see it before you pay", published prices, reduced scope.

**Done**
- `site.ts`: name Handled., new tagline and description, Messenger link field, Pricing in the nav in place of Our Process.
- Replaced "Coreform" in all page copy, metadata, and the blog author name. Logo wordmark shows "Handled." with an accent-colored period.
- Homepage: new hero and CTAs (free preview, pricing), a 3-step "how it works" strip replacing the stats counters, and industry chips.
- New `/pricing` page driven by `packages`, `addOns`, and `pricingTerms` in `data.ts`.
- New `POST /api/contact` (Resend over HTTP, no new dependency) and rewritten `ContactForm` used on `/contact` and `/start-project`. `/start-project` is now the free-preview request.
- New `MessengerButton`, hidden until a Messenger link is set.
- CTA block defaults, nav and footer buttons updated to the free-preview offer. Footer keeps a link to Our Process; sitemap includes `/process` and `/pricing`.

**Verified:** typecheck, lint, and production build pass. The endpoint returns 400 for missing fields, a bad email, or bad JSON; 200 for honeypot submissions; and 503 without Resend credentials. In the browser, the home and pricing pages render, and at 375px the free-preview form shows the direct-contact fallback when sending is unavailable. Not yet tested: a real send through Resend.


## 2026-11-27: Playful redesign ("sticker workbench")
**Why:** the user liked the 3D models but felt the design looked too professional, and asked for something fun and engaging.

**Done** (branch `feat/playful-design`; the 3D laptop and phone were not changed)
- `globals.css`: `.pop`, `.pop-hover`, `.pop-sm`, `.tape-stripes`, `--pop-shadow`, `--ease-bounce`, wiggle/spin-slow/bob animations.
- New: `components/TapeBand.tsx`, `components/Doodle.tsx`.
- Restyled: Button (sticker buttons, no wrapping), Navbar CTA, ServiceCard, FounderCard, ProcessTimeline, PostCard, DemoBadge (dashed stamp), CTA, Footer (yellow wordmark, sticker button, fixed "Handled.." in the copyright), MacbookHero (hand-drawn arrow by "or scroll to watch one get built").
- Homepage: tilted step cards joined by doodle arrows, outlined industry chips, caution tape band before the projects, price tags.

**Bugs fixed**
- `node_modules` was missing three.js, @react-three and lenis (listed in package.json, never installed), so the homepage failed to compile. `npm ci` fixed it.

**Verified:** typecheck and lint pass. Screenshots checked at 1440px and 390px. Production build passes (checked 2026-11-27 before merging).

## 2026-11-27: MacBook-style laptop, screen drift fix
**Why:** the user reported that the sample site on the hero laptop slid off the screen (sticking out above the bezel and leaving a black band at the bottom), and asked for the laptop to look like a MacBook.

**Cause:** the screen was a DOM page laid over the WebGL canvas with drei `<Html transform>` (CSS 3D). Its CSS projection can disagree with the WebGL drawing (browser zoom, pixel ratio, GPU), so the two drifted apart. It could not be reproduced in headless Chromium, but the design made it possible on any machine.

**Done**
- New `components/Macbook.tsx`: a MacBook-style laptop built from shapes (rounded aluminium slabs with bevelled edges, black glass bezel with notch and camera, black keyboard area with the MacBook layout including half-height function row and inverted-T arrows, speaker grilles, wide trackpad, hinge in the base, rubber feet). No maker's logo; the lid shows the "h." mark.
- New `lib/sampleSite.ts`: paints the café sample site (and the lid logo) onto a canvas with the brand fonts. It becomes the screen's texture, so it is part of the model and cannot drift. The page scroll moves the texture window; the screen fades up from black as the lid opens.
- `LaptopScene.tsx`: uses the new model and texture, adds a local light-panel environment for the aluminium sheen (no network fetch). Pose and scroll timeline unchanged.
- Removed `components/SampleSite.tsx` (replaced by the canvas version). `public/models/laptop.glb` is no longer used but kept.

**Verified:** typecheck and lint pass; screenshots at 1440x900 (closed, opening, open, scrolled, closing) and 390px.

## 2026-11-27: Realistic matcha café on the laptop screen
**Why:** the user asked for the screen content to look like a real website, imagined as a matcha café.

**Done**
- `lib/sampleSite.ts` rewritten: a made-up matcha café, "leaf & whisk", laid out like a real desktop site (announcement bar, nav with order button, hero with a painted table scene of an iced matcha latte, tea bowl and bamboo whisk in window light, bestsellers with painted drinks and a cheesecake and ₱ prices, a dark-green "our matcha" band with an overhead shot, a visit section with hours and a drawn map, footer). Everything is painted on canvas with a seeded random, so it looks the same on every load and downloads no images.
- The footer says "A sample website made by Handled." The address uses a placeholder street ("24 Sample Street") so it doesn't point at a real place.
- A fixed browser toolbar (window buttons, back/forward, address field "leafandwhisk.ph") sits across the top of the screen; the page scrolls under it, and the notch sits inside it.
- New dependency: `@fontsource-variable/fraunces` (serif for the café site), imported only in the lazily loaded `LaptopScene` chunk.
- Texture size is capped at 1.25x and by the GPU's max texture size.

**Verified:** typecheck and lint pass; screenshots of the open laptop at the top, middle and end of the page scroll.

## 2026-11-27: Promo video
- Added `video/`: a Remotion project that renders a ~62s motion graphics promo (story opening, services, free preview, prices, AI add-on, end card) with an ElevenLabs voiceover, Scribe-timed captions and ElevenLabs SFX. See `video/README.md`.

## 2026-11-29: Real founder profiles
**Done**
- Added both founders' details to `founders` in `web/src/lib/data.ts`: Jed Lawrence Engbino (Co-Founder / Technical Lead) and Kyle Anthony Magalona (Co-Founder / Solutions Lead). Bios, skills, and background come only from each founder's LinkedIn profile. Current projects and activities are deliberately left out.
- Portraits added at `web/public/team/` and an optional `photo` field on `Founder`. `FounderCard` shows the photo with `next/image` (cropped toward the face) and falls back to the initials tile when no photo is set. LinkedIn links open in a new tab.

**Verified:** typecheck and lint pass; the team page shows both photos and details in the browser.

## 2026-11-29: Real projects in the portfolio
**Why:** the founders' own work is stronger proof than made-up concepts.

**Done**
- Replaced five of the six concept projects in `projects` (`web/src/lib/data.ts`) with: Heron Freight Corporate Website (client), One Optics Clinic Booking Platform (prototype), Barangay Management System (client, team project), Supplier & Inventory System (course), ClickShift Staff Scheduling (course), and Revora Verified Onboarding (course). The Restaurant Business Website concept stays as the food and drinks example.
- New `kind`, `credit`, and `link` fields on `Project`, with `projectKindLabel`. `DemoBadge` now shows the real status (client projects get a solid border). Detail pages show the credit line and an outside link when there is one; page titles carry the status.
- Removed "concept projects" wording from the projects page, related-projects heading, filter empty state, homepage phone section, and Terms.
- Details come from the founders' portfolio write-ups and the live Heron Freight site. Removed slugs (inventory-management-system, employee-management-system, database-architecture-erd, business-analytics-dashboard, appointment-booking-system) now return 404.

**Verified:** typecheck and lint pass; all seven project pages and the projects list load, and labels, credits, and links render in the browser.

## 2026-12-02: iPad menu replaces the menu bar
**Done**
- Removed the top menu bar (`Navbar.tsx` deleted). Navigation is now one anchored Menu button at the top right (`SiteShell.tsx`), with an icon and label that switch to Close.
- Opening the menu zooms the live page out until it is the screen of an iPad (metal rim, bezel, front camera, thickness layers, top button, same build as the projects phone), then the iPad swings out diagonally and the menu fades in on its screen. Landscape iPad (1.43:1) on wide windows, portrait (0.72:1) on tall ones.
- The page is scaled and clipped in place, never re-scrolled, so sticky and scroll-driven sections stay where they were. While open the page is inert and scroll is locked; Escape, the Close button, or clicking the background closes it. Choosing a link loads the new page at its top behind the menu, then zooms back in.
- Behind the iPad: a dark gray wire grid (`WireGrid.tsx`) whose points are pulled toward the cursor like gravity. Under reduced motion there is no zoom or warp.
- `html { scrollbar-gutter: stable; }` in `globals.css`: Lenis hides the scrollbar when stopped, which made the page reflow 15px wider and misalign with the iPad screen.

**Verified:** typecheck and lint pass. In the browser at 1024x768 and 375x812: open, cursor warp, menu link navigation, and Escape close all work, and the page returns to the same scroll position.

## 2026-12-02: CSS iPad hero, laptop menu, three.js removed
**Why:** the three.js laptop glitched. All three devices are now CSS 3D, built the same way as the projects phone.

**Done**
- Deleted `Macbook.tsx`, `LaptopScene.tsx`, and `public/models/laptop.glb`; uninstalled `three`, `@react-three/fiber`, `@react-three/drei`, and `@types/three` (56 packages). Removed the unused `drawLidLogo` from `lib/sampleSite.ts`.
- `MacbookHero.tsx` renamed to `IpadHero.tsx`; same pinned timeline and glide. New `IpadScene.tsx` (lazy loaded): the iPad lies asleep in portrait under the headline, wakes to a lock screen, rises and turns into landscape (the lock screen unlocks to the sample site), the site scrolls, then it sleeps and lies back down where the next section picks it up. The sample site and browser bar canvases are placed on the screen directly.
- The menu device is now a laptop (`SiteShell.tsx`): 16:10 lid with rim, bezel, camera, and thickness layers, plus a keyboard deck (keys and trackpad) hinged at the lid's bottom edge. It is edge-on while the page zooms out and shows once the laptop tilts; seen from slightly above. The menu screen has a desktop menu bar; on phones the links sit in three columns with a compact free-preview bar.

**Verified:** typecheck and lint pass. In the browser at 1024x768: the hero story from start to the glide, and the menu open with cursor warp. At 375x812: the menu.

## 2026-12-02: Review fixes (UI/UX and taste review)
**Done**
- Phone menu: the laptop is wider (96% of the width) and flatter on phones, the in-screen menu bar is left out, and links are at least 44px tall (measured 104x47px at 375px wide).
- Hero on phones: the iPad stays in portrait and shows a new phone-width layout of the sample site (`drawSampleSiteMobile` in `lib/sampleSite.ts`).
- The sample site is now pre-made WebP images in `public/sample/` (about 240 KB each layout), made by the development-only `/dev/sample-site` page and its `save` route, instead of being painted in the browser on every visit. The Fraunces font now loads only on that development page.
- "Skip the intro" link under the hero button jumps to the end of the scroll story.
- Secondary text color darkened to #5F676B (5.08:1 measured on the hero subtitle; was 4.2:1).
- The placeholder email and phone are never shown: `hasEmail` and `hasPhone` in `site.ts` hide them in the footer, menu, and contact page; the team, terms, and privacy pages and the form fallback point to the contact page or Messenger instead.
- Menu labels match the page names; "Our Process" is "Process" in the menu.
- One label for starting a project: "Get my free preview" (was also "Build Something Similar", "Request this service", "Start a project").
- The menu's wire grid only redraws while it is moving.
- Project illustrations are hidden from screen readers (decorative; the card names the project).
- Not changed: keyboard focus already has a global outline in `globals.css`, so the review's focus finding was a false alarm.

**Verified:** typecheck and lint pass. In the browser at 1024x768: hero story with the images, skip link (lands at the end of the story), contact and terms pages without placeholders, text color. At 375x812: portrait hero with the phone layout, menu link sizes.

## 2026-12-02: Laptop hero back, diagonal full-screen menu
**Done**
- Removed the iPad (`IpadScene.tsx`) and its phone-width sample layout and images. `IpadHero.tsx` is now `LaptopHero.tsx` with the original open, scroll, close story.
- New `LaptopScene.tsx`: a CSS 3D laptop (no WebGL) with a lid that hinges shut onto the keyboard deck, rim, bezel, thickness layers, and the "h." mark on the lid. Shows the pre-made sample site images.
- Removed the zoom-out menu and the wire grid (`WireGrid.tsx`). `SiteShell.tsx` is now a diagonal full-screen menu, after a reference the founders chose: the site moves down off the screen while the dark panel comes in from the top as one sheet, tilting mid-swing; big staggered links with a hover preview (projects, services, pricing, team photos, contact); small links; footer row with the free-preview button. Dialog semantics, Escape closes, focus moves to the first link, page inert and scroll locked while open.

**Verified:** typecheck and lint pass. In the browser at 1024x768: the hero from closed to open to resting (the lid mark reads upright), and the menu open, hover preview and close. At 375x812: the menu (main links 50px tall, small links and buttons 44px) and the hero laptop.

## 2026-12-02: Laptop rebuilt to the original model, menu motion matched to the reference
**Done**
- `LaptopScene.tsx` rebuilt from the measurements in the old three.js model (`Macbook.tsx` on `main`): base and lid sizes and thickness, display and notch, the 14.5-unit keyboard with inverted-T arrows, speaker grilles, trackpad, hinge bar, contact shadow, lid mark.
- Restored the original scroll poses and camera: start closed at rx 54° / ry -37° under the headline, open at 105° seen from about 11° above with the whole laptop about fitting the view, rest as a slim slab at 80% down, all anchored at the base's centre; perspective matches the old 28° lens.
- Menu motion re-matched to the reference (#7): the panel no longer tilts; it waits flat under the site. The site turns clockwise about the screen's top-left corner while dropping off the screen and never straightens; the menu content (not its header row) drifts down 18% of the screen into place. The turn is gentler on tall screens.

**Verified:** typecheck and lint pass. In the browser at 1024x768: the laptop at start, open (keyboard and trackpad zoomed in), closing and resting; the menu mid-swing and settled, and closing. At 375x812: the hero laptop and the menu.

## 2026-12-02: Menu card keeps its sides on the screen
**Done**
- The site now moves as one card clipped to what was on screen (so opening the menu partway down a page no longer slides the content above it into view).
- The card turns about its centre (up to 8°) and zooms by cos θ + (H/W)·sin θ, the least that keeps its rotated sides covering the screen's edges, so the menu shows only above the sloping top edge, as in the reference. It drops far enough that its highest corner has left the screen at the end.

**Verified:** typecheck and lint pass. In the browser, frames set by hand at 30% and 55% (1024x768) and 40% (375x812): sides stay on the screen's edges, only the top edge slopes; opening partway down the About page shows that part of the page, not the content above it; Escape closes and the page is restored (no clip left).

## 2026-12-02: Menu card corners stay off screen
**Why:** the earlier zoom only covered the screen while the card was centred; as it dropped, its top-left corner swung inside the left edge and showed a gap.

**Done**
- Zoom is now 1 / (cos θ - (H/W) sin θ), which keeps all four of the card's corners outside the screen's left and right edges at every point of the drop. The turn is scaled by min(1, 1.3 W/H) so tall phone screens don't need a large zoom.

**Verified:** computed the card's corners at 21 points through the drop for 1009x768, 1440x900, 375x812 and 390x844: the left edge never goes right of 0 and the right edge never left of the screen width. Frames set by hand at 40% and 75% (1024x768) show no gap at the sides.

## 2026-12-02: Menu comes in front of the page
**Why:** the founders want the menu to cover the page rather than the page sliding away to reveal it. In the reference the menu's content stays level while the seam slopes, so the menu is uncovered by a sloped edge rather than tilted.

**Done**
- The menu panel is now in front (page z-index 50, panel 60). A `clip-path` polygon on the panel gives it a bottom edge sloping down to the right (tan 8° × width) that sweeps from above the screen to below it.
- The page underneath is pushed: it turns clockwise (up to 8°, less on tall screens), zooms by 1 / (cos θ - (H/W) sin θ) so it always fills the screen, and drifts down only as far as that zoom allows, so no gap ever shows. It is still clipped to what was on screen.

**Verified:** typecheck and lint pass. Frames set by hand at 35% and 65% (1024x768) and 50% (375x812): the menu covers the page from the top with a sloped edge, its content level; the page underneath turns and fills the screen. Escape closes.

## 2026-12-02: No gap at the top of the turned page
**Why:** on pages with a dark top (e.g. Start a Project), a thin light wedge showed above the turned page's top edge. A clockwise turn puts the top-right corner lower than the top-left; the downward drift only kept the top-left corner off screen, and the wrapper's light background showed in the gap.

**Done**
- The page underneath no longer drifts down. It turns in place with zoom max(cos θ + (H/W) sin θ, cos θ + (W/H) sin θ), which keeps all four of the screen's corners inside the turned page.
- Removed the light background the wrapper got while the menu was open (no longer needed with the menu in front).

**Verified:** computed at 21 points through the turn for 1009x768, 1440x900, 1920x1080, 375x812 and 390x844: every screen corner stays inside the page. In the browser on Start a Project at 15% and 50%: no wedge at the top.

## 2026-12-02: Sleek editorial redesign, phone hero
**Why:** the founders asked for the whole site to share the menu's sleekness. References: Awwwards Site of the Day (Casa Momo) and the five latest winners; Prägen Hätlen chosen as the main reference (dark, product-first, numbered labels), Casa Momo for the word-by-word statement. The founders chose a phone over the laptop for the hero.

**Done**
- Design system (`globals.css`): sticker shadows and tilts replaced by hairline borders; calm easing (no overshoot); `.index` mono labels and `.hairline`; sharper type scale (`display-row` added). Removed wiggle/bob/spin animations and caution tape.
- Shared components rewritten: `Button` (pills with turning arrow), `Section` (`Index`, labelled `SectionHeading`, dark `PageHeader`), `ServiceCard`, `FounderCard` (greyscale portraits), `PostCard`, `DemoBadge`, `CTA`, `ProcessTimeline`, `Footer`. Fixed "Handled." wordmark top-left (difference blend).
- Homepage rebuilt: dark `PhoneHero` with `PhoneScene` and side labels; word-by-word `Statement`; numbered sections (How it works, Services and Work as `IndexList` rows with cursor previews, Pricing, Team, Insights); dark CTA.
- Pricing, About, project and service detail, contact, process, start-project, team and article pages restyled to match.
- Removed: laptop scene, iPad-era leftovers, `PhoneProjects`, `Sticker`, `TapeBand`, `Doodle`, `Marquee`, `HeroVisual`, the desktop sample-site painter and images. The phone-width sample site is back.

**Verified:** typecheck and lint pass. Browser at 1024x768: homepage top to footer, hover previews, project/service detail, pricing. At 375x812: hero phone and service rows. Not run: production build.

## 2026-12-04: Motion polish
**Why:** a second pass over Awwwards sites with a monochrome or industrial look and parallax or 3D motion. References: Ironflow (heat glow, one accent), Artem Gavrysh (section rail), Epione (masked line reveals), Andrew (dark stage, light beams, tilting object).

**Done**
- Hero: warm glow and light beams fade in behind the phone as it wakes; the open phone leans toward the cursor (spring, fine pointers only, off under reduced motion).
- Section headings reveal word by word when scrolled into view (`SplitWords inView`). The in-view check sits on the outer line, since the clipped words themselves never count as visible.
- Founder portraits drift inside their frames on scroll (`ParallaxFrame`).
- `SceneRail`: numbered section rail on the right at wide screens; homepage sections got ids.
- Hero phone: the scroll story is 1.5x longer (450svh) so it is harder to skim past; the phone's own moves (rise, lie down) keep their old scroll length and the extra goes to the site scrolling on its screen. Solid side walls and a back panel, so it holds up side-on. A darker spotlight drops the stage around the phone toward black. The phone follows the scroll through a spring, the site on its screen eases in and out, and the turn across the preview is a cosine (no corners). It sways gently when idle, can be dragged to turn (sideways turns, up and down tips; springs back with a small wobble; vertical touch scrolling still scrolls), and its glass glare moves with the angle. A "Drag the phone to turn it" hint shows while it stands.
- Menu: a layered wipe. White, light grey and grey bands sweep ahead of the black menu along the same diagonal edge, each a step behind the last; reversed on close. Open 1.15s, close 1s.

**Verified:** typecheck and lint pass. Scripted headless browser tour at 1440x900 and 390x844: no console errors, rail tracks sections, portrait drift moves, headings reveal. Not run: production build.

## 2026-12-04: Site review fixes
**Why:** a review of the whole site against Awwwards patterns found the section rail covering content, technical articles on an owner-facing homepage, no project images on phones, and pricing that said what it costs but not what you get.

**Done**
- Section rail: names show on hover only and sit outside the buttons' boxes, so nothing covers or blocks the content column at 1440px.
- Homepage: Insights shows owner-facing articles only (databases and documentation stay on /insights). Team heading now "The two people building your site."
- Work list: each row shows its preview as a thumbnail below lg (the cursor preview only exists with a mouse).
- Pricing cards list the first three included items; the intro adds that a one-page site is usually live in one to two weeks (from the FAQ).
- Motion: mono section labels decode once in view (`DecodeText`); founder portraits, article covers and the work thumbnails wipe in along the menu's diagonal with a light grey band ahead (`WipeReveal`); the footer wordmark rises letter by letter (`RiseLetters`). All off under reduced motion.

**Verified:** typecheck and lint pass. Headless browser at 1440x900 and 390x844: no console errors, rail clear of the content column, label decode captured mid-animation, thumbnails, pricing lists and footer checked by screenshot. Not run: production build.

**Open:** proof (client results, quotes) needs real material from the founders.

## 2026-12-04: Moderate homepage redesign
**Why:** a comparison with 18 Awwwards-listed studio and agency sites close to our business (The Web Alchemist, Tovmach, Free Agency, Eightythree, MISC, Deco Code, Expand, ad.boutique, Shortscut, Nelty, JanesHaus, Program, Piyon, Propagande, Garcy, Kiss, Zapiens, Wix Studio for agencies). They show price and timeline up front, keep one action always in reach, vary section layouts, lead their work with images, and answer owners' questions on the homepage. Ours did none of these. The menu stays as it is.

**Done**
- Header: a yellow "Free preview" pill beside Menu, shown once the first screen is passed (the hero has its own button); Manila's live time beside the wordmark on wide screens and in the footer (`LiveClock`).
- Hero: "From ₱8,000 · live in 1–2 weeks" under the promise.
- How it works: three step cards on a track that draws across as it comes into view, each dot lighting up in turn (`Steps`).
- The offer in numbers: ₱0 preview, 50% down only after you like it, 1–2 weeks to launch, 30 days of free fixes (counters).
- Work: three image-led cards that wipe in, drift on scroll and tilt toward the cursor (`WorkGrid`), replacing the text rows.
- Pricing: a "What do you need?" picker that highlights the plan that fits (`PlanPicker`).
- Questions: a new FAQ accordion with six owner questions, answered from the pricing terms (`Faq`). Insights is now section 08.

**Verified:** typecheck and lint pass. Headless browser at 1440x900 and 390x844: no console errors; hero, steps, facts, work, pricing picker (click) and FAQ (click) checked by screenshot. Not run: production build.

**Open:** client results and quotes for proof; real project screenshots in place of the drawn previews.

## 2026-12-04: Window hero
**Why:** the owner disliked the phone hero's direction. After trying a 3D laptop again and weighing the options (3D parallax, motion graphics, cursor effects, storyboard scrubbing, scroll-linked transforms): our visitors are mostly owners on mid-range Android phones arriving from social links, so WebGL is heavy for them and device demos are common on agency sites; cursor effects miss phones; motion graphics do not show the product; frame sequences need footage we do not have. Scroll-linked transforms on the real sample site are the smoothest on cheap phones, download nothing extra and show what we sell. A full-screen takeover was tried and dropped (too much); the window stops short of the edges.

**Done**
- `WindowHero` replaces `PhoneHero` and `PhoneScene`. The browser window starts under the headline leaning back, rises, straightens and grows to most of the screen, the café site scrolls inside it, then the pin lets go and the next section follows in the normal flow.
- `SampleSiteCanvas`: the café site painted as a desktop page on wide screens (no download), the phone export on narrow ones. `sampleSite.ts` paints the desktop page again.
- The story is 200svh. "Skip the intro" jumps to the end of it.
- The spotlight starts on the headline and follows the window; at first only a sliver of the window shows. The window turns from facing left to facing right across the story. The scroll spring is light (stiffness 260, damping 40) and the site scroll eases in and out.
- Fix: closing the menu at the top of the page no longer leaves the hero mid-animation. The menu turns and zooms the page, and the pin read that transformed box; it now reads layout positions (`usePinProgress`).
- Fix: opening the menu after a flick back to the top no longer freezes the page partway; a smooth scroll still gliding is landed first.
- Menu speed: opening it dropped frames. Lenis rewrote `<html>`'s class on every stop and start, restyling all ~1,800 elements in one frame; it now keeps its first class (`SmoothScroll`), which also removes a hitch as each scroll begins. The wipe bands move as turned blocks instead of animated clip paths, the page behind is no longer clipped, the menu stays mounted (hidden) instead of being built on the click, and `inert` is set once the swing ends. The hero's beams use gradients instead of blur and its vignette is smaller. Opening at 4x CPU slowdown, dev build: longest frame about 300ms down to 80–100ms, about 45 up to 57 fps.
- Fix: a dark strip across the top of the hero on load. The soft pin eased the stage in from 67px down, which a pin at the very top of the page does not need; `usePinProgress` skips the ease in there.

**Verified:** typecheck and lint pass. Headless browser at 1440x900 and 390x844: no console errors (a hydration mismatch found on the way was fixed by keeping sizes in CSS units); the story checked by screenshot at eight points. Production build passes (menu open at 4x CPU slowdown: about 38ms of main-thread work). Not run: real phones.

## 2026-12-08: Liquid glass
**Why:** the site had some generic traits. The concept and Stone Loft palette stay; the menu's diagonal and a liquid, glass look set it apart.

**Done**
- Soft corners throughout, wavy section edges, main buttons that fill like liquid (`Liquid`, `Pour`).
- Header glass that stretches and splits with the scroll, both ways (`GlassBar`).
- Frosted glass menu with a capsule that slides between links (`SiteShell`, `MenuLinks`).
- A diagonal pour between pages (`PageWipe`), replacing `app/template.tsx`.
- Hero glass that magnifies the moving headline (`WindowHero`), and an eased hold on the large project card (`WorkGrid`).
- Audit fixes: error messages per form field, dead social links hidden, small-phone header, keyboard focus after page changes, "from" on homepage prices.

**Verified:** typecheck, lint and production build pass. Looked at in a desktop browser, with the main parts also at phone size. Not run: real phones, Safari, reduced motion, a real form send.
