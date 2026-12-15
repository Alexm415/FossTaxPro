# Foss Professional Tax Services ("Foss Tax Pro")

Marketing site for Foss Professional Tax Services, Roseville, CA. React + Vite + plain CSS. All content and facts live in `src/siteConfig.js`.

```bash
npm install
npm run dev        # local dev
npm run build      # production build into dist/
npm run lint
```

Base path: the build defaults to `/FossTaxPro/` (GitHub Pages project site). For a custom domain at the root, build with `VITE_BASE=/ npm run build`.

## Images

- Alexander supplied the originals (kept outside the repo). With his permission, the site uses **compressed, downsized copies** in `public/img/`: WebP (quality about 78) with JPG fallbacks (quality about 80), at 800w and 1600w for photos. Nothing is cropped, recolored, retouched or otherwise changed, and aspect ratios are kept (1792x1008 originals become 1600x900 and 800x450).
- The logo copies are 512x512 and 192x192 (WebP and JPG) for the header, plus a 180x180 PNG for the apple-touch icon. The favicon uses the 192px copies and og:image uses `logo-512.jpg`.
- Photos use `<picture>` with `srcset`/`sizes` (`src/components/ResponsivePicture.jsx`). The hero background uses CSS `image-set()` (800w below 900px wide, 1600w from 900px) and is preloaded per breakpoint.
- Placements:
  - Hero background: `owl-desk-hero` (dark desk with the gold owl on a notebook and an owl figurine), with a dark gradient overlay. The separate logo panel was removed from the hero so the photo's owls stay visible; the logo stays in the header.
  - Services, beside the heading: `filler-hands-documents`, lazy-loaded, alt "Reviewing tax documents with a calculator".
  - Appointments, beside the heading: `owl-handshake`, lazy-loaded, alt "Client and tax professional shaking hands".
  - Contact: `office-exterior`, lazy-loaded, alt "Foss Professional Tax Services office building in Roseville".
  - The About portrait is still a labeled layout block (`PhotoSlot`).
- The filler and owl-branded photos are stock-style images. No copy says they show Karl or his office.
- Not used: `filler-flatlay.jpg` (replaced by `owl-desk-hero`) and `filler-meeting-grow-sign.jpg` (it shows another company's sign).

| File (public/img) | 800w WebP | 1600w WebP | 1600w JPG |
| --- | --- | --- | --- |
| owl-desk-hero | 32 KB | 103 KB | 177 KB |
| owl-handshake | 35 KB | 86 KB | 169 KB |
| filler-hands-documents | 19 KB | 46 KB | 106 KB |
| office-exterior | 84 KB | 289 KB | 348 KB |

## Verified facts and sources

See the header of `src/siteConfig.js`. Sources: Karl's business card, and the current Wix site (home, `/blank-1` Services, `/blank-2` About, `/book-online` and the four booking/service pages).

## Placeholders still to fill

- Karl's bio, credentials (EA, CPA, PTIN...), years in business
- Office hours
- Client reviews (real quotes, with permission)
- Prices (the current site only says "Depends on Services")
- Final live URL: canonical link, og:url and an absolute og:image URL (TODO in `index.html`)
- Confirm the office address: the card and Wix home page say 2436 Professional Dr., Ste 300; the Wix Contact and booking pages say 3001 Douglas Blvd, Ste 120. The site uses the card.

## Photos needed

| Where | Shape | Minimum size | Suggested subject |
| --- | --- | --- | --- |
| About (portrait slot) | Portrait 4:5 | 1200 x 1500 | Karl Foss, head and shoulders or waist-up, office setting, good light |
| Hero background (optional; currently the owl-branded desk photo `owl-desk-hero`) | Wide 16:9 | 1920 x 1080 | Real photo of Karl at his desk or the office, ideally darker on the left for the headline |
| Social share image (optional) | 1.91:1 | 1200 x 630 | Anything representative; currently uses the logo file as is |
