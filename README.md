# UrbanHarvest — Grocery Ordering

A simple React grocery ordering page for fresh groceries delivered to your door.

## Run locally

**Requirements:** Node.js 18+ and npm

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

**Production build:**

```bash
npm run build
npm run preview
```

## Project structure

```
src/
├── data/
│   └── products.js          # Static product catalog
├── constants/
│   └── order.js             # Delivery charge constant
├── context/
│   ├── cart-context.js      # React context instance
│   └── CartProvider.jsx     # Shared cart state and actions
├── hooks/
│   └── useCart.js           # Hook to consume cart context
├── utils/
│   └── formatCurrency.js    # ₹ formatting helper
└── components/
    ├── layout/              # App shell (header, cart badge)
    ├── products/            # Listing, filter, product cards
    ├── cart/                # Cart list and line items
    └── order/               # Order summary and checkout
```

### Why this structure?

- **Data layer** (`data/`, `constants/`) keeps product and business rules separate from UI so the catalog can change without touching components.
- **CartContext** centralizes cart logic (add, update quantity, remove, place order) so Product Listing, Cart, and Order Summary stay in sync without prop drilling.
- **Feature folders** (`products/`, `cart/`, `order/`, `layout/`) group components by responsibility. Each component has a single job (e.g. `ProductCard` only renders one product; `CategoryFilter` only handles filtering).
- **`useCart` hook** gives components a clean API to cart state and keeps context usage consistent.

## Features

- Product list with name, category, price, and unit
- Filter products by category
- Out-of-stock items styled differently; cannot be added to cart
- Cart with quantity controls and persistent item count in the header
- Order summary with subtotal, ₹40 delivery, and total
- Place order clears the cart and shows a confirmation message
