# Rupayon Jewellery

A feminine, luxury jewellery storefront built with the Next.js 16 App Router, React 19, and Tailwind CSS v4 in a **Peony Pink & Lavender Mist** design system.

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

## Storefront Routes & Structure

```text
src/
  app/
    page.js                Editorial boutique homepage
    shop/page.js           Filterable catalog (category, occasion, budget, search, sort)
    gift-guide/page.js     Budget-curated gifting edit & packaging perks
    products/[slug]/       Multi-image gallery, finish variants, accordion & WhatsApp order
    wishlist/page.js       Persistent wishlist favourites
    cart/page.js           Full shopping bag with free delivery tracker & gift box toggle
    checkout/page.js       Bangladesh delivery zones, COD/bKash/Nagad & order submission
    orders/page.js         Browser-saved orders with timestamped status history
    api/contact/route.js   Validated contact endpoint with optional Resend delivery
    api/orders/route.js    Server-validated order creation and pricing
  components/              Shared design-system primitives (ui/) and feature components
  constants/               Store config (site.js) and product catalog (shop.js)
```

## Before production deployment

- Set `NEXT_PUBLIC_SITE_URL` to the canonical deployment URL and
  `NEXT_PUBLIC_WHATSAPP_NUMBER` to the WhatsApp Business number in international
  format. WhatsApp actions stay hidden until a number is configured.
- Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `CONTACT_EMAIL` to enable email
  delivery for contact enquiries. Without a Resend key, enquiries are accepted
  in local-fallback mode and are not emailed.
- Orders are validated server-side and saved in the customer's browser for the
  local fallback. Connect a database-backed persistence adapter and a payment
  gateway (SSLCommerz / bKash / Nagad) before using order tracking or payment
  processing across devices in production.
- Run `npm run check` before publishing.
