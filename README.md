# ayokunlearts

Portfolio and commissions site for **Ayokunle Doherty** (A.R. Doherty), fine artist working in charcoal, pastels, oil and acrylic.

Built with Next.js 16 (App Router), React 19, Lenis smooth scrolling and plain CSS. No backend: the enquiry form opens a pre-filled message in Instagram DMs (or email / WhatsApp, if configured).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Everything you might change lives in `src/content/site.ts`:

- `site`: name, links, and optional `email` / `whatsapp` for the enquiry form. Leave both empty to send enquiries through Instagram DM (the message is copied to the clipboard).
- `works`: every artwork shown on the wall: title, medium, size, category, image.
- `heroSlides`: which works get brushed onto the hero canvas, in order.
- `rooms`: the three rooms of the gallery walk (River, Table, Faces).
- `hand` on a work: the short handwritten note shown beside it on the gallery wall.
- `processSteps`: the eight studio photos used in the sketch-to-finish scrubber.
- `commissionTypes`, `steps`, `faqs`: commission section and FAQ copy.

Fields marked `CONFIRM` were inferred from Instagram posts and should be checked with the artist.

Images live in `public/works`, `public/process` and `public/media`. Most were cropped from Instagram screenshots, so higher-resolution originals from the artist will look noticeably sharper. Drop them in with the same file names and update `w`/`h` in `site.ts`.

## Deploy

Import the repo on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the final domain so metadata and social previews use it.

---

Site by [oj.dzn](https://ojdzn.vercel.app).
