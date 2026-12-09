# Pola — Hexagon Pharm web app

The Hexagon Pharm website as a real web app, built from the Hexagon Pharm design system
(`../hexagon-pharm-design-system`). Vite + React 18 + React Router.

## Run it

```
npm install
npm run dev        # http://localhost:5173
npm run build      # production files in dist/
npm run preview    # serve the built dist/ locally
```

## Pages

| URL | Page |
|---|---|
| `/` | Home (hero, featured products, nanotechnology, families, FAQ, newsletter) |
| `/products` | Product portfolio; `?family=NanoBee` etc. filters it |
| `/products/:id` | Product detail (e.g. `/products/nano-gutis`) |
| `/about` | About, values (`#values`), contact (`#contact`) |
| anything else | 404 page |

The header's Innovation / Quality / Contact links jump to `/#innovation`, `/about#values` and
`/about#contact`; those pages don't exist yet.

## Where things are

- `src/components/` — design system components, copied from `hexagon-pharm-design-system/components`
  (each has a `.d.ts` with its props). `src/components/index.js` exports them all.
- `src/styles/styles.css` + `tokens/` + `fonts/` — design tokens and local fonts from the design system.
  `src/styles/app.css` — page layout and the phone/tablet overrides (components use inline styles,
  so the overrides use `!important`).
- `src/data/products.js` — all product and FAQ copy. Only use label-approved claims.
- `public/assets/` — logo and product images, served from `/assets/...`.
- `vercel.json` — sends every URL to `index.html` so direct links work when hosted.

## Not done yet

- The cart only counts items in the browser (`localStorage`); there is no checkout.
- The newsletter form validates the email but doesn't save it anywhere yet. The planned backend is
  the Supabase project "pola hexagonpharm".
- The عربي button does nothing yet; there is no Arabic content.
