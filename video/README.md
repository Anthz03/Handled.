# Handled. promo video (Remotion)

A ~62-second 1920×1080 motion graphics promo: a short story (two Benildean students notice their favourite local spots have no website), then what Handled. builds, the free-preview offer, prices, the AI Messenger add-on, and an end card.

## Commands
```bash
npm install
npm run studio        # live preview + timeline scrubbing in the browser
npm run render        # out/handled-promo.mp4 (with burned-in captions)
npx remotion render src/index.ts HandledPromoClean out/handled-promo-clean.mp4   # no captions
```

## Where things live
- `public/vo.mp3`: voiceover (ElevenLabs, voice "Kalina – Youthful & Friendly", eleven_v4). `vo-take1.mp3` is the alternate take.
- `src/words.ts`: word timestamps (ElevenLabs Scribe). Captions and scene cuts are keyed to these.
- `src/Video.tsx`: scene order and cut times. `src/Sfx.tsx`: sound-effect cues.
- `src/scenes/Story.tsx`: street walk, "nowhere online", lightbulb moment.
- `src/scenes/Offer.tsx`: brand reveal, free preview, prices, AI add-on, tagline, end card.
- `src/theme.ts`: Stone Loft palette + caution yellow, Archivo / Instrument Sans / IBM Plex Mono.

If you change the script: regenerate the voiceover, re-run Scribe for new timestamps, update `words.ts`, then shift the `at…(seconds)` values in each scene and the cuts in `Video.tsx`.

Prices shown come from `web/src/lib/data.ts` (`packages`). The URL on the end card is `handled.vercel.app`, the placeholder in `web/src/lib/site.ts`: change it in `src/scenes/Offer.tsx` once the real address is live. "leaf & whisk", "Kanto Cuts" and "little clinic" are made-up sample businesses.

No music bed yet: the ElevenLabs connector in use cannot generate music. Drop a track in `public/music.mp3` and add `<Audio src={staticFile("music.mp3")} volume={0.12} />` in `src/Video.tsx`.
