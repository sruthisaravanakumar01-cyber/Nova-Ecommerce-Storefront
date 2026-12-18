# Nova — E-Commerce Storefront (React)

A responsive shopping storefront built for **Milestone Project 2: E-Commerce Storefront**. Product data is fetched from the free Fake Store API; cart state is managed in React and persisted in localStorage. No database or custom backend is required.

## Features
- Product listing from `https://fakestoreapi.com/products`
- Product detail route `/product/:id`
- Search by product title, category filtering and price sorting
- Add to cart from listing and detail pages
- Cart quantity increase/decrease, remove item and accurate totals
- Live cart badge and localStorage persistence
- Loading, error, empty-cart and 404 states
- Responsive desktop, tablet and mobile layout
- Wishlist-style save button (local UI interaction)

## Tech stack
React, Vite, React Router, Context API, Fetch API, plain CSS.

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build
```bash
npm run build
npm run preview
```

## API
- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/:id`
- `GET https://fakestoreapi.com/products/categories`

## Project structure
```text
src/
  components/   Navbar, ProductCard, Footer, Loader
  context/      CartContext
  pages/        Home, ProductDetails, Cart, NotFound
  App.jsx
  main.jsx
  styles.css
```

## AI usage note
AI assistance was used to scaffold the project, suggest component structure, and help with styling/debugging. Review and understand the components and hooks before submission, and customize the design and README as required by your trainer.

## Submission checklist
- Create a public GitHub repository and push this project.
- Make at least 12 meaningful commits.
- Deploy to Vercel or Netlify and add the live URL here.
- Add desktop and mobile screenshots before final submission.
- Be prepared to explain `useState`, `useEffect`, Context API, routing and localStorage.
