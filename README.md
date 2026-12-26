# MERCER & CO. — Contemporary Clothing Storefront

A responsive, multi-page e-commerce storefront for Women's and Men's contemporary clothing, engineered with vanilla HTML5, modular CSS3, **Alpine.js 3**, and asynchronous `fetch()` JSON data loading. Built for zero-dependency static deployment on GitHub Pages.

**Live Demo:** https://nur949.github.io/mercer-clothing-demo/

---

## Architecture & Tech Stack

- **UI & Reactivity:** Alpine.js 3 (`Alpine.data` store with declarative bindings and debounced search)
- **Data Layer:** Asynchronous `fetch("data/products.json")` catalog endpoint with loading skeletons and error recovery
- **Persistence:** `localStorage` synchronization for Shopping Bag (`nd_bag`), Wishlist (`nd_wishlist`), Express Buy Now (`nd_buynow`), Customer Reviews (`nd_reviews`), and Account Session (`nd_user`)
- **Styling:** Custom CSS3 design system using CSS custom properties, responsive CSS Grid (`5 -> 4 -> 3 -> 2` columns), and zero third-party UI frameworks

## Key Features

- **Department Catalog (`index.html`)**: 16 Women's and Men's clothing items with live department filtering (`Women`, `Men`, `Dresses`, `Coats & Jackets`, `Tops`, `Knitwear`, `Trousers & Jeans`, `Blazers`, `Sale`), customer rating/price sorting, and a dynamic per-department hover mega-menu.
- **Variation Image Swatches**: Interactive garment thumbnails on both catalog cards and product pages that switch product imagery and carry the selected color into the bag and checkout.
- **Product Details Page (`product.html`)**: Variation gallery, size selector, US Size Guide table, fabric & care accordions, `Add to Bag`, `Buy Now`, `Add to Wishlist`, and interactive customer reviews with star filtering and live review submission.
- **Direct Checkout (`checkout.html`)**: Supports both Shopping Bag checkout and single-item `Buy Now` flow (`?mode=buynow`) with US shipping address validation, delivery tier selection, **Cash on Delivery (COD)**, and Demo Card payment with order confirmation.
- **Account & Session (`signin.html`)**: `Sign In` / `Create Account` flow with password visibility toggle and persistent header greeting.
- **Floating Style Concierge**: Catalog-aware assistant widget offering instant outfit recommendations, sizing/shipping answers, and direct product links.

## Project Structure

```text
mercer-clothing-demo/
├── index.html          # Main storefront & department catalog
├── product.html        # Product details, size guide & customer reviews
├── checkout.html       # Direct checkout (COD & Demo Card) + confirmation
├── signin.html         # Sign in & account registration
├── styles.css          # Responsive design system & layout rules
├── app.js              # Alpine.js store, AJAX loader & state persistence
├── data/
│   └── products.json   # Product catalog & per-color variation imagery
├── assets/             # Editorial & studio product photography
└── .nojekyll           # Bypasses Jekyll processing on GitHub Pages
```

## Local Development

Because the storefront loads `data/products.json` via `fetch()`, serve the directory over HTTP rather than opening `index.html` via `file://`:

```bash
python -m http.server 8765
```

Then open `http://localhost:8765/` in your browser.

---

**Developed by Nur**
