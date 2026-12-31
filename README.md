# Lets Eat It

A polished, front-end-only food delivery storefront built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS v4**. Designed for calm visual elegance and fast, low-click ordering.

> **Demo Notice:** This is a static demo website. There is no backend server, database, API key, or real payment gateway. All cart and order data is stored locally in your browser's `localStorage`, and no real orders are delivered.

## Features

- **8 Fictional Kitchens & 64 Dishes (₹):** All restaurant metadata, dishes, categories, and coupon definitions live in a single easy-to-edit file: `src/data/restaurants.ts`.
- **Productive Ordering Flow:** Sticky header with live search and cart counter, quick category filters, one-click `Add` with inline quantity steppers, kitchen-switch protection, and one-click `Reorder` from past orders.
- **Filtering & Sorting:** Filter restaurants by cuisine, Pure Veg, rating (4.7+), or dish/kitchen search; sort by recommended, highest rating, fastest delivery, or cost for two.
- **Cart & Coupons:** Persistent cart with free-delivery progress threshold (free above ₹399), GST (5%), delivery fee (₹39), and demo coupons:
  - `WELCOME15` — 15% off up to ₹150 (min ₹249)
  - `FEAST100` — Flat ₹100 off (min ₹499)
  - `FREEDEL` — Free delivery (min ₹199)
- **Single-Page Validated Checkout:** Full name, 10-digit Indian mobile number, address, area/city, and 6-digit pincode validation, plus Cash on Delivery or Online Payment (Demo).
- **Live Order Tracking & 60-Second Cancellation:**
  - Stages: `Placed` → `Accepted` → `Preparing` → `Out for Delivery` → `Delivered`
  - Cancellation is allowed **only** during `Placed` or `Accepted` (first 60 seconds total), with a live countdown.
  - Once `Preparing` begins, the Cancel button is disabled with a clear explanation.
  - Cancelling requires selecting a reason and confirming; tracking stops immediately and saves the reason and timestamp.
  - Online Payment (Demo) displays **“Refund initiated (demo)”**; Cash on Delivery displays **“No payment was taken”**.
- **Accessible & Responsive:** Mobile-first layout, `HashRouter` for static hosting compatibility, veg/non-veg symbols, focus styles, reduced-motion support, and image fallbacks.

## Pages

- Home (`/`)
- Restaurants (`/restaurants`)
- Restaurant Menu (`/restaurants/:slug`)
- Cart (`/cart`)
- Checkout (`/checkout`)
- My Orders (`/orders`)
- Order Tracking (`/orders/:id`)
- About (`/about`)
- Contact (`/contact`)
- Cancellation and Refund Policy (`/policy`)

## Local Development

```bash
npm install
npm run dev
```

Build and preview production bundle:

```bash
npm run build
npm run preview
```

Type check:

```bash
npm run lint
```

## GitHub Pages Deployment

This project is pre-configured for GitHub Pages:

- `vite.config.ts` sets `base: '/lets-eat-it/'`.
- `src/App.tsx` uses `HashRouter` so nested routes refresh cleanly on static hosting.
- `.github/workflows/deploy.yml` runs automatically on push to `main` (and via manual `workflow_dispatch`), installs dependencies, builds `dist/`, and deploys using the official GitHub Pages actions.

To enable deployment on GitHub:
1. Push this repository to a GitHub repository named `lets-eat-it` (or update `base` in `vite.config.ts` to match your repo name).
2. In your repository, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main` or run the **Deploy to GitHub Pages** workflow manually from the **Actions** tab.
