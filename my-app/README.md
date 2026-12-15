# Foss Professional Tax Services ("Foss Tax Pro")

Marketing site for Foss Professional Tax Services, Roseville, CA. React + Vite + plain CSS. All content and facts live in `src/siteConfig.js`.

```bash
npm install
npm run dev        # local dev
npm run build      # production build into dist/
npm run lint
```

Base path: the build defaults to `/FossTaxPro/` (GitHub Pages project site). For a custom domain at the root, build with `VITE_BASE=/ npm run build`.

## Images rule

- No images are generated, edited, cropped, recolored or resized. The logo is `public/logo.jpg`, the exact file Alexander supplied (1408x1408, SHA-256 `7d9a6b91bd4e5f8e01780e3c44600a100e96435de1da3b3313b398ef6bbcecbf`), shown at different sizes with HTML/CSS only on a pure black background.
- The favicon, apple-touch-icon and og:image all point at that same file as is.
- Photo slots without a photo are clearly labeled layout blocks (`PhotoSlot`).
- The Contact section shows the supplied office exterior photo, `public/office-exterior.jpg` (1792x1008, unchanged, SHA-256 `871f5b7a5bd1b4efef98347f25a0f7cd4040a41cee9259223c7c069d0f6a6969`), sized and cropped in the layout with CSS only (`object-fit: cover`).
- Filler photos supplied by Alexander, used unchanged as byte-identical copies:
  - `public/filler-flatlay.jpg` (1792x1008, SHA-256 `50ad01feae13486dc4c08836b05bf4e2de4953c28a74de06bf28a5d2585ac635`): hero background via CSS `background-image` with `background-size: cover` and a dark gradient overlay. Preloaded in `index.html` because it is above the fold. The logo sits on its own solid black panel.
  - `public/filler-hands-documents.jpg` (1792x1008, SHA-256 `bd187c1bbd04f869b6fc74ecfd367ee33eda074bc7644fe6bbead887669a9028`): beside the Services heading, lazy-loaded, alt "Reviewing tax documents with a calculator".
  - These are stock-style filler shots. No copy says they show Karl or his office.
  - `filler-meeting-grow-sign.jpg` is not used (it shows another company's sign).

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
| Hero background (optional replacement; currently a filler photo) | Wide 16:9 | 1920 x 1080 | Real photo of Karl at his desk, the office, or Karl with a client, ideally darker on the left for the headline |
| Social share image (optional) | 1.91:1 | 1200 x 630 | Anything representative; currently uses the logo file as is |
