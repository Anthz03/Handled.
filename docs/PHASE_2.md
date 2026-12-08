# Phase 2: inquiries and launch

**Goal:** a visitor can reach us from the live site, and the message lands in our inbox.
**Where it stands (2026-12-08):** the design is done. The contact form and the Messenger button are built but not switched on. The form has never sent a real message.

Not part of this phase (on hold since 2026-11-26): the six-step form, uploads, database, admin dashboard and blog CMS.

## 1. Fill in our real details
All in `web/src/lib/site.ts`:
- [ ] `email`: business email (the site hides the placeholder until this is set)
- [ ] `socials.messenger`: for example `https://m.me/yourpage`. The Messenger button appears once this is filled in.
- [ ] `phone`, and `socials` for Facebook, LinkedIn and Instagram, if we want them shown. Placeholders stay hidden.
- [ ] `location` and `hours`: shown on the site now, so confirm they are right

## 2. Turn on the form
- [ ] Create a Resend account. Without our own domain, Resend only delivers to the email address the account was made with, so sign up with the inbox that should receive inquiries.
- [ ] Set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `web/.env.local` and in the Vercel project settings. Never commit the key. Details are in `SETUP_AND_DEPLOYMENT.md`.
- [ ] Send a test inquiry from `/start-project` and one from `/contact`. Check that both arrive and that replying goes to the visitor.

The sending code is `web/src/app/api/contact/route.ts`; the form is `web/src/components/ContactForm.tsx`.

## 3. Get permission
- [ ] Heron Freight (`heron-freight-website`)
- [ ] Barangay 43 (`barangay-management-system`)
- [ ] The partner optical clinic (`one-optics-clinic`)

If one says no, remove its entry from `projects` in `web/src/lib/data.ts`.

## 4. Check on real devices
So far the new glass and motion have only been checked in a desktop browser, including at phone size.
- [ ] A real Android phone, mid-range if possible: the hero, opening the menu (its blur is the heaviest part), changing pages
- [ ] Safari on an iPhone and on a Mac
- [ ] Reduced motion turned on in the device settings. Known issue: the homepage's first load can log a React hydration mismatch in this mode.

## 5. Go live
- [ ] Deploy to Vercel with Root Directory `web` (steps in `SETUP_AND_DEPLOYMENT.md`)
- [ ] Set `url` in `web/src/lib/site.ts` to the real address
- [ ] Review the Privacy Policy and Terms, which are still drafts
- [ ] Send one more test inquiry from the live site

## Later
- Automatic "we got your message" email to the client: needs our own domain verified in Resend, then `CONTACT_FROM_EMAIL`
- Rate limiting on the form if spam gets past the hidden field
