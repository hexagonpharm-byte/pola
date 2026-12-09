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

## Supabase

The app talks to the Supabase project **"pola hexagonpharm"** (`ozkgbtpuejtwgeearjby`).
Copy `.env.example` to `.env.local` (git-ignored) with the project URL and its **publishable** key.
Never put the secret / service_role key in a `VITE_` variable: those end up in the browser.
When hosting (e.g. Vercel), add the same two variables in the host's environment settings.

`src/lib/supabase.js` creates the client (`null` if the variables are missing).

| Table | What it holds | Visitors can |
|---|---|---|
| `subscribers` | Newsletter signups from the home page (`email`, `source`, `created_at`); one row per address, case-insensitive | insert only: no read, update or delete |

Read the signup list in the Supabase dashboard → Table Editor → `subscribers`.
Database changes are made as migrations (see the project's Migrations list in the dashboard).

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
- The عربي button does nothing yet; there is no Arabic content.
