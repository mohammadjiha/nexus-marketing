# NEXUS site

The Arabic and English site for **NEXUS** (nexusjo.fit): home, `/support`,
`/terms` and `/delete-account`. Next.js 14, Tailwind and next-intl, exported as
plain HTML.

```bash
npm install
npm run dev     # http://localhost:3000, English at /en
npm run build   # writes the finished site to out/
```

## Publishing

The site is served by Firebase Hosting from the app's repository (`nexus11`,
folder `legal_site/`). After a build, copy it there and deploy from that
repository:

```bash
rm -rf ../nexus11/legal_site/_next
cp -r out/. ../nexus11/legal_site/
cd ../nexus11 && firebase deploy --only hosting:legal
```

`legal_site/privacy/` is written by hand in that repository and is not part of
this build. The old privacy text here was out of date, so it was removed.

## Editing

- Text: `messages/ar.json` and `messages/en.json`. Keep the same keys in both.
- Email, WhatsApp and store links: `src/lib/site.ts`. The Google Play button
  appears once `GOOGLE_PLAY_URL` has a value.
- Colors: `src/styles/tokens.css`, the same palette as the app.
- `public/app-ads.txt` must stay at the root of the domain for AdMob.
- `public/screenshots/` holds guest-mode screenshots, where every name and
  number is made up. Never add screenshots of a real club: this repository and
  the site are public.

## How the export is served

`scripts/postbuild.mjs` moves Arabic from `/ar` to the root after the build, so
links are plain anchors (`src/i18n/navigation.tsx`), not client-side navigation.
Arabic is the default whatever the browser's language is.
