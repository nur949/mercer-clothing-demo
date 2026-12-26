# MERCER & CO. — US Women's & Men's Clothing Storefront (Portfolio Demo)

Static, zero-build-step e-commerce demo built with **HTML5, CSS3, Alpine.js 3, and `fetch()` AJAX** (`data/products.json`). All paths are relative for instant **GitHub Pages** hosting.

## Features
- **Catalog (`index.html`)**: 16 Women's & Men's clothing items (`ASOS DESIGN`, `Topshop`, `& Other Stories`, `Mango`, `Brunello Cucinelli`, `Reiss`, `Topman`, etc.) loaded via `fetch("data/products.json")`.
- **Variation Image Swatches**: Clicking any color swatch thumbnail on cards or PDP switches the garment photo live.
- **Product Details (`product.html`)**: Variation image swatches, size selector, `Add to Bag`, `Buy Now`, `Add to Wishlist`, `US Size Guide`, `Fabric & Care`, and 5+ pre-populated US buyer reviews + `Write a Review` (`localStorage`).
- **Checkout (`checkout.html`)**: Direct `Buy Now` & Bag Checkout with US shipping address, `Cash on Delivery (COD)` / `Card (Demo)`, tax calculation, and order confirmation.
- **Account (`signin.html`)**: `Sign In` & `Create Account` (`localStorage` session).
- **Floating Stylist (`MERCER & CO. Stylist`)**: Catalog-aware outfit & sizing assistant.

## Deploy to GitHub Pages (2 Options)

### Option A: Upload via GitHub Website (No Git CLI Needed)
1. Create a new public repository on GitHub (e.g. `mercer-clothing-demo`).
2. Click **Add file → Upload files**, drag everything inside `C:\Users\Nur\.gemini\antigravity\scratch\nordstrom-luxury-demo` (including `assets/`, `data/`, `.nojekyll`, `index.html`, `product.html`, `checkout.html`, `signin.html`, `styles.css`, `app.js`), and commit to `main`.
3. Open **Settings → Pages → Build and deployment**.
4. Under **Source**, choose **Deploy from a branch** → `main` / `/ (root)` → **Save**.
5. Live in ~1 minute at `https://<your-username>.github.io/mercer-clothing-demo/`.

### Option B: Push via Git CLI
```bash
cd "C:\Users\Nur\.gemini\antigravity\scratch\nordstrom-luxury-demo"
git init
git add .
git commit -m "feat: MERCER & CO. clothing storefront demo"
git branch -M main
git remote add origin https://github.com/<your-username>/mercer-clothing-demo.git
git push -u origin main
```
Then enable **Settings → Pages → Deploy from branch (`main` / `/root`)**.
