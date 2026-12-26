# MERCER & CO. — US Women's & Men's Clothing Storefront (Portfolio Demo)

Static, zero-build-step e-commerce demo built with **HTML5, CSS3, Alpine.js 3, and `fetch()` AJAX** (`data/products.json`). All paths are relative for instant **GitHub Pages** hosting.

## Features
- **Catalog (`index.html`)**: 16 Women's & Men's clothing items (`ASOS DESIGN`, `Topshop`, `& Other Stories`, `Mango`, `Brunello Cucinelli`, `Reiss`, `Topman`, etc.) loaded via `fetch("data/products.json")`.
- **Variation Image Swatches**: Clicking any color swatch thumbnail on cards or PDP switches the garment photo live.
- **Product Details (`product.html`)**: Variation image swatches, size selector, `Add to Bag`, `Buy Now`, `Add to Wishlist`, `US Size Guide`, `Fabric & Care`, and 5+ pre-populated US buyer reviews + `Write a Review` (`localStorage`).
- **Checkout (`checkout.html`)**: Direct `Buy Now` & Bag Checkout with US shipping address, `Cash on Delivery (COD)` / `Card (Demo)`, tax calculation, and order confirmation.
- **Account (`signin.html`)**: `Sign In` & `Create Account` (`localStorage` session).
- **Floating Stylist (`MERCER & CO. Stylist`)**: Catalog-aware outfit & sizing assistant.