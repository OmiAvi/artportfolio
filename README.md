# Yael Madjar — Art & Architecture

A museum-exhibit-style portfolio site: a 3D gallery hero (React Three Fiber) with
framed work and visitors facing away toward the art, plus a standard scrollable
site (works, about, exhibitions, contact) below it.

## Run it

```
npm install
npm run dev
```

## Where to drop real assets

Everything below renders from placeholders today and swaps automatically once you
add real files at these paths — no code changes needed:

- **Cutout portrait** — `public/images/portrait/yael-cutout.svg`
  Replace with a real transparent-background photo cutout of Yael (PNG/WEBP,
  cropped roughly mid-thigh up, ~820x1180 aspect works best). If you use a
  different filename/extension, update the `src` in
  `src/components/hero/HeroOverlay.jsx`.
- **Studio portrait** (About section) — currently a placeholder box in
  `src/components/AboutSection.jsx`; swap the `.about__portrait-placeholder`
  div for an `<img>`.
- **Artwork photos** — edit `src/data/works.js` and set `image: "/images/artworks/your-file.jpg"`
  on any piece (drop the file in `public/images/artworks/`). Leave `image: null`
  to keep the generated placeholder texture. This feeds both the 3D gallery
  frames and the "Selected Works" grid.
- **Bio, exhibition history, contact details** — plain text in
  `src/components/AboutSection.jsx`, `src/components/ExhibitionsSection.jsx`,
  and `src/components/Footer.jsx`.
- **Gallery visitors** — `public/images/people/visitor-a.png` and `visitor-b.png`
  are real CC0 photo cutouts from [Skalgubbar](https://skalgubbar.se/) (no
  attribution required, but crediting them is appreciated). Swap for photos of
  actual people (friends, real visitors, or Yael herself) — same aspect,
  transparent background, viewed from behind/three-quarter — via the `image`
  prop on the `<PhotoVisitor>` calls in `src/components/hero/MuseumScene.jsx`.

## Real-world lighting & materials

The gallery room lights itself with a real photographed HDRI
(`public/env/sculpture_exhibition_1k.hdr`, CC0 from
[Poly Haven](https://polyhaven.com/a/sculpture_exhibition)) instead of fake
colored lights, and the floor/walls use real PBR photo textures (satin oak
herringbone parquet + white stucco, also CC0 Poly Haven, in
`public/textures/`). This is what makes
reflections and surface shading look photographic instead of illustrated. To
swap the mood/location, replace the `.hdr` file and update the path in
`<Environment files="..."/>` in `MuseumScene.jsx` — browse more free options at
polyhaven.com/hdris.

## Fonts

Cooper and ITC Avant Garde Gothic are commercial fonts without a free web
license, so this uses close, freely-licensed look-alikes loaded from Google
Fonts: **Bevan** for the display wordmark (Cooper Black's rounded slab-serif
feel) and **Poppins** for body/UI text (Avant Garde Gothic's geometric sans
feel), plus **Fraunces** as a secondary serif for pull-quotes and section
headings. If you obtain licensed Cooper / Avant Garde webfont files, add
`@font-face` rules in `src/index.css` and update the `--display`/`--sans`
variables there.

## Notable pieces

- `src/components/hero/MuseumScene.jsx` — the 3D gallery room: reflective
  floor, spotlighting, framed works, visitor figures, and a slow autonomous
  camera drift with mouse parallax.
- `src/utils/texture.js` — generates the abstract placeholder "paintings" so
  every frame reads as real art instead of a flat swatch.
