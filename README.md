# NOVA — Everyday Essentials

A considered React storefront for useful pieces across audio, desk setup, bags and accessories. **Live demo:** [nova-five-ebon.vercel.app](https://nova-five-ebon.vercel.app/) — start at [/shop](https://nova-five-ebon.vercel.app/shop).

This project is a front-end demo. It has no backend, database, customer accounts, payment gateway or real inventory. Checkout creates a simulated order in the browser only.

## Stack

React 18, Vite, React Router DOM, Context API with `useReducer`, Local Storage, plain CSS and Lucide React.

## Shopping features

- Responsive home, shop, product, wishlist, bag, checkout, confirmation and not-found pages.
- Product search across names, categories and descriptions, plus category, maximum price and sorting filters that stay in the URL.
- Quick view in an accessible native dialog, with Escape-to-close and browser-managed focus.
- Persistent wishlist and recently viewed products.
- Mini bag drawer, quantity controls, removal actions and toast feedback.
- Persistent bag with invalid storage cleanup, a quantity cap of 10, an $8 flat shipping fee below $100, and free shipping from $100.
- Inline checkout validation and a simulated order confirmation. No card details are collected or transmitted.

The twelve sample products and their representative product photos are in `src/data/products.js` and `public/images/`. Each photo is credited in [IMAGE-CREDITS.md](IMAGE-CREDITS.md). Product names, descriptions, prices and stock labels are sample data; the photos may show a different item than the one described.

## Run locally

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Project structure

- `src/pages` — route-level pages
- `src/components` — shared navigation, product cards, dialogs, bag controls and page sections
- `src/context/CartContext.jsx` — reducer state and local persistence
- `src/utils/cart.js` — cart validation, totals, shipping and price formatting
- `src/utils/order.js` — simulated order stored in `sessionStorage`
- `src/hooks/usePageMeta.js` — route titles and descriptions
- `src/styles/main.css` — design tokens, component styling and responsive layouts

## Existing Vercel project

The Vercel project and public URL should remain the ones already associated with the deployment. This ZIP checkout has no Git metadata or local Vercel link file. To deploy it, install and sign in to the Vercel CLI, then link this folder to the **existing** NOVA project before deploying:

```bash
npm install -g vercel
vercel login
vercel link
npm run build
vercel deploy --prod
```

During `vercel link`, select the scope that owns the current site and choose the existing NOVA project. Stop if that project is not listed; do not create a new one. The `vercel deploy --prod` command publishes to the production domains assigned to the linked project.
