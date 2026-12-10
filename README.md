# Whatbytes — Frontend Developer Intern Assignment

A responsive demo e-commerce storefront inspired by the supplied assignment reference, built with Next.js App Router, TypeScript, Tailwind CSS and Zustand.

## Live deployment

**Pending:** deploy this repository to Vercel and replace this line with the verified production URL before submitting the assignment. No deployment URL has been invented.

## Run locally

Requirements: Node.js 22+ (verified with Node.js 24), npm and Git.

```bash
npm ci
npm run dev
```

Visit http://localhost:3000. No environment variables or backend are required.

## Features

- Home page with responsive 1/2/3-column product grid, local product imagery, header, social icons and footer.
- Case-insensitive search, category filters and inclusive minimum/maximum price filters.
- Shareable URL state: `/?category=electronics&price=0-250&q=watch`.
- Dynamic product detail pages at `/product/[id]`, ratings and quantity selection; invalid IDs return a 404.
- Quick add, live cart badge, cart quantity editing, item removal and a computed price summary.
- Zustand persistence via localStorage, with hydration handling and validated cart contents.
- Empty states, keyboard-operable controls and responsive layouts.

## Architecture

```text
src/app/          App Router pages and shared layout
src/components/   Reusable storefront, filter and cart components
src/data/         Typed local product catalogue
src/lib/          Pure filtering and URL serialization helpers
src/store/        Persistent Zustand cart store
public/products/  Local product visual assets
tests/            Playwright end-to-end browser scenarios
```

The URL is the source of truth for search/filter state. Category changes push history entries; typing and slider updates replace the current history entry to avoid excessive navigation entries. Cart state lives separately in Zustand. Product IDs map to trusted catalogue prices.

The reference contains a shoe image labelled as headphones and does not list any Home product. The demo corrects that mismatch with an original headphone illustration and adds a lamp to make the Home filter useful. The phone is highlighted in the unfiltered desktop grid. Seven product image crops are from the provided assignment reference; two are original SVG illustrations. Social icons and guest profile are non-operational demo visuals; authentication, payment and backend functionality are out of scope.

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
```

Playwright uses the production build and tests live search, combined filters, URL back navigation, detail routing, cart quantity/totals, persistence, empty states and responsive grids. Set `CHROMIUM_PATH` only when using a separately installed Chromium binary.

## Deployment checklist

1. Create an empty public GitHub repository (do not initialize it with another README).
2. Connect the local repository to the new remote, preserving the existing feature commits:
   ```bash
   git remote add origin YOUR_GITHUB_REPOSITORY_URL
   git push -u origin main
   ```
3. Import the repository in Vercel, select the Next.js preset, and deploy (no secrets required).
4. Open the deployed site and confirm all routes, images and cart interactions work.
5. Replace the Pending line under Live deployment above with the verified URL.
6. Commit and push the README update, then submit the public repository link, live URL and your resume via Reply All.

## Scope

This is a frontend assessment demo, not a real store. All prices, descriptions and ratings are sample content. No purchase, payment or personal data processing occurs.

## Screenshots

### Desktop catalogue
![Desktop product catalogue](docs/screenshots/home.png)

### Product detail
![Product detail](docs/screenshots/product.png)

### Shopping cart
![Shopping cart](docs/screenshots/cart.png)

### Mobile catalogue
[View mobile screenshot](docs/screenshots/mobile.png)
