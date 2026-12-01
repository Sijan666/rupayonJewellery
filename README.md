# Rupayon Jewellery

A responsive jewellery storefront landing page built with the Next.js App Router,
React, and Tailwind CSS.

## Requirements

- Node.js 20.19 or newer
- npm

## Getting started

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm start` | Run the production server |
| `npm run check` | Run lint and a production build |

## Project structure

```text
src/
  app/          Route, layout, metadata, and global styles
  components/   Shared UI and storefront sections
  constants/    Site, collection, and product content
```

Tailwind CSS 4 is configured through PostCSS. `next.config.mjs` enables Cache
Components, partial prefetching, and the React Compiler. The storefront uses
temporary stock photography; replace it with approved product photography
before launch.

The contact form is currently a frontend-only preview and does not send or store
submissions. Connect a form service before collecting real enquiries.

Product detail pages, the shopping bag, and checkout are also frontend previews.
They do not place orders or collect payments; connect an order and payment
service before accepting purchases.

## Before launch

- Replace the example domain in `src/constants/site.js` with the production domain.
- Replace sample prices, product descriptions, and placeholder photography
  with verified business information and approved product photography.
- Confirm delivery, returns, and payment details before publishing.
- Add a real Open Graph image and any product-specific metadata.
- Run `npm run check` before publishing.
