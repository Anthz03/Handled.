# Technical Documentation

## Stack
Next.js 15.5 (App Router), React 19, TypeScript, Tailwind CSS v4, lucide-react, framer-motion. Planned: Supabase (Postgres, Auth, Storage), Resend, Vercel.

## Structure
```
STARTUP/
├── claude.md, instructions.md   # project brief and working rules
├── docs/                        # this documentation
└── web/                         # Next.js app
    └── src/
        ├── app/
        │   ├── layout.tsx       # fonts, Navbar, Footer, metadata
        │   ├── page.tsx         # Home (sections A–K)
        │   ├── about/ services/ services/[slug]/ projects/ projects/[slug]/
        │   ├── team/ process/ insights/ insights/[slug]/ contact/
        │   ├── start-project/   # interim mailto page (Phase 2: real form)
        │   ├── privacy/ terms/ not-found.tsx
        │   └── sitemap.ts robots.ts icon.svg globals.css
        ├── components/          # shared UI
        └── lib/
            ├── site.ts          # company name, contact info, nav (edit to rebrand)
            └── data.ts          # services, projects, founders, process, values, posts
```

## Key components
| Component | Purpose |
|---|---|
| `SiteShell` (client) | Site navigation. Anchored Menu button (top right) and the diagonal full-screen menu; the page is transformed in place (not re-scrolled), made inert, and scroll is locked while it is open. Wraps `main` and the footer |
| `WindowHero` (client) | Pinned dark homepage hero under a spotlight: a browser window on the sample café site tilts flat and grows as you scroll, the site scrolls inside it, then the window moves on with the page |
| `SampleSiteCanvas` (client, lazy) | The sample café site at full width: painted on a canvas as a desktop page on wide screens (`lib/sampleSite.ts`), the exported phone layout as an image on narrow ones |
| `IndexList` (client) | Big numbered rows with hairlines and a cursor-following preview (homepage Services and Work) |
| `Statement` (client) | Sentence that lights up word by word on scroll |
| `Steps` (client) | Homepage process cards on a drawing track |
| `WorkGrid` (client) | Image-led project cards: wipe in, scroll drift, cursor tilt |
| `PlanPicker` (client) | Pricing cards with a "What do you need?" picker |
| `Faq` (client) | Accordion of owner questions, one open at a time |
| `LiveClock` (client) | Manila time (header on wide screens, footer) |
| `SceneRail` (client) | Fixed right-edge list of homepage sections (by `id`); marks the one crossing mid-screen and scrolls to one on click. Shown at `xl` and up |
| `Footer` | Logo, nav, services, socials, legal links |
| `Section.tsx` | `Eyebrow`, `SectionHeading`, `PageHeader` |
| `Button` | Link button: primary, secondary, ghost, light |
| `Reveal` (client) | Fade-up on scroll, respects reduced motion |
| `Mockup` / `MockupPanel` | Code-drawn UI previews (site, dashboard, chart, table, erd, calendar) |
| `ProjectCard`, `ProjectFilter` (client) | Portfolio cards and category filter |
| `ServiceCard`, `ServiceIcon` | Service grid |
| `FounderCard` | Founder profile (compact or `full`) |
| `PostCard`, `PostCover` | Article cards and generated covers |
| `ContactForm` (client) | Contact and free-preview form; posts to `/api/contact`, shows a direct-contact fallback if sending is unavailable |
| `MessengerButton` | Messenger link; renders nothing until `site.socials.messenger` is set |

## Rendering
All pages are static (SSG) except `/start-project`, which reads `?service=` to pre-fill the message, and the `/api/contact` route.

## API routes and integrations
`POST /api/contact` (`web/src/app/api/contact/route.ts`): validates and trims fields server-side (name, email, message required; length caps), drops honeypot submissions, then sends one plain-text email through Resend's HTTP API with `reply_to` set to the visitor. Returns 400 for invalid input, 503 when Resend isn't configured, 502 if Resend rejects the send. No database; inquiries live in the inbox.

## Security
Resend credentials are server-only env vars, never sent to the browser. Spam protection is a hidden honeypot field; there is no rate limiting yet. `robots.ts` disallows `/admin`.
