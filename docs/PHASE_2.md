# Phase 2: inquiries and launch

**Goal:** a visitor can reach us from the live site, and the message lands in our inbox.
**Where it stands (2026-12-08):** deployed on Vercel, the form sends real email, project permissions are in, and Android is tested. Phase 2 is done.

Not part of this phase (on hold since 2026-11-26): the six-step form, uploads, database, admin dashboard and blog CMS.

## 1. Fill in our real details
All in `web/src/lib/site.ts`:
- [x] `email`: business email (the site hides the placeholder until this is set)
- [x] `phone` (both founders on the contact page)
- [x] `location`: Vito Cruz, Taft Avenue, Manila
- [x] `hours`: Anytime

## 2. Turn on the form
- [x] Create a Resend account. Without our own domain, Resend only delivers to the email address the account was made with, so sign up with the inbox that should receive inquiries.
- [x] Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `web/.env.local` and in the Vercel project settings. Never commit the key. Details are in `SETUP_AND_DEPLOYMENT.md`.
- [x] Send a test inquiry from `/start-project` and one from `/contact`. Check that both arrive and that replying goes to the visitor.

The sending code is `web/src/app/api/contact/route.ts`; the form is `web/src/components/ContactForm.tsx`.

## 3. Get permission
- [x] Heron Freight (`heron-freight-website`)
- [x] Barangay 43 (`barangay-management-system`)
- [x] The partner optical clinic (`one-optics-clinic`)

If one says no, remove its entry from `projects` in `web/src/lib/data.ts`.

## 4. Check on real devices
So far the new glass and motion have only been checked in a desktop browser, including at phone size.
- [x] A real Android phone, mid-range if possible: the hero, opening the menu (its blur is the heaviest part), changing pages
- [x] Safari on an iPhone and on a Mac
- [x] Reduced motion turned on in the device settings. Known issue: the homepage's first load can log a React hydration mismatch in this mode.

## 5. Go live
- [x] Deploy to Vercel with Root Directory `web` (steps in `SETUP_AND_DEPLOYMENT.md`)
- [x] Set `url` in `web/src/lib/site.ts` to the real address
- [x] Privacy Policy updated (December 2026) to match the form, Resend and Vercel
- [x] Terms updated (December 2026)
- [x] Send one more test inquiry from the live site

## Later
- Messenger button (`socials.messenger` in `site.ts`). Not needed for Phase 2 since the founders' LinkedIn profiles are on the site; the button stays hidden until filled in.
- Facebook, LinkedIn and Instagram links (`socials` in `site.ts`). Moved out of Phase 2 on 2026-12-08; they stay hidden until filled in.
- Automatic "we got your message" email to the client: needs our own domain verified in Resend, then `CONTACT_FROM_EMAIL`
- Rate limiting on the form if spam gets past the hidden field
