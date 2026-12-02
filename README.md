# Rupayon Jewellery

A Next.js App Router storefront for browsing DummyJSON women's jewellery and
watches. Product catalogue data, details, ratings, reviews, and product images
are loaded from DummyJSON. Display prices use an approximate USD-to-BDT rate of
110 for this demo.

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

## Routes

- `/` — editorial homepage, categories, featured products, and source reviews
- `/shop` — live catalogue with category, price, search, and sort filters
- `/products/[id]` — live product details, specifications, and reviews
- `/cart` and `/checkout` — browser-persisted cart and demo order flow
- `/track-order` — order history stored in the current browser
- `/about` and `/contact` — store information and configured contact channels

## Configuration

- `NEXT_PUBLIC_SITE_URL` — canonical deployment URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — WhatsApp number in international format
- `NEXT_PUBLIC_CONTACT_EMAIL` — public contact email

Orders are a local demo flow and are not persisted across devices. Connect a
database and payment provider before production use.
