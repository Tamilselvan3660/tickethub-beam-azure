# TicketHub

> Every journey. Every experience. One ticket hub.

TicketHub is a React front end for booking flights, trains, buses, movies, events and attractions from one place. It currently runs on **mock data**: no live providers, payment gateway or real bookings are connected yet.

## Features

- Search across booking categories and browse results
- Checkout flow and a "My Bookings" page
- Account page for signed-in users
- Authentication: login, signup, forgot/reset password, email verification, invitations
- Light, dark and system themes
- `/integrations`: a public readiness checklist for partner APIs and payment gateways

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | React 19, Vite 8 |
| Routing | React Router 7 |
| State | Redux Toolkit |
| UI | Tailwind CSS 4, shadcn/ui, Radix UI, Framer Motion, Lucide icons |
| Charts | Recharts, ApexCharts |
| Backend / auth | Apper SDK (`src/services/sdk.js`) |

## Getting started

Requires Node.js 20 or newer.

```bash
git clone https://github.com/Tamilselvan3660/tickethub-beam-azure
cd tickethub-beam-azure
npm install
npm run dev
```

Vite prints a local URL, usually http://localhost:5173.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |

## Configuration

Environment variables live in `.env`:

| Variable | Purpose |
| --- | --- |
| `VITE_APPER_PROJECT_ID` | Apper project identifier |
| `VITE_APPER_PUBLIC_KEY` | Apper public key |
| `VITE_APPER_SDK_CDN_URL` | Apper SDK script URL |

`VITE_` variables are bundled into the browser build, so never put private keys or payment secrets in them. Keep secrets server-side.

App name, tagline and auth copy are set in `src/config/app.config.js`.

## Project structure

```
src/
  components/    Shared components and shadcn/ui primitives
  config/        App identity and auth copy
  contexts/      Theme context
  hooks/         Data, profile and layout hooks
  layouts/       Root, public and owner layouts
  pages/         Home, SearchResults, Checkout, MyBookings, Account,
                 Integrations, NotFound, auth/*
  router/        Route registration (pages export their own `route`)
  services/      SDK wrapper, permissions, mock data (mockData/*.json)
  store/         Redux store and user slice
  utils/         Helpers
```

Pages declare their own route by exporting `route`, so adding a page does not require editing a central route table.

## Going live

The app is not ready for real sales until these are done (also listed at `/integrations`):

1. Choose booking partners for each category and obtain sandbox/production access.
2. Store API secrets in the hosting dashboard, never in browser code or git.
3. Build server-side adapters for search, price recheck, booking, cancellation and provider webhooks.
4. Select a payment gateway (for example Razorpay or Cashfree) and verify payments through signed webhooks, not redirects.
5. Test sandbox transactions, duplicates, timeouts, refunds and reconciliation.

## Roadmap

- Apache Beam data pipeline and Azure deployment (planned; not yet in this repository)
- Live provider integrations and payments

## License

No license specified yet.
