document.addEventListener("alpine:init", () => {
  Alpine.data("nordstromStore", () => ({
    products: [],
    loading: true,
    fetchError: "",
    filter: "all",
    sort: "featured",
    carouselView: true,
    search: "",
    searchLoading: false,
    searchDropdownOpen: false,
    searchResults: [],
    savedOnly: false,
    activeNavIndex: 2,
    heroSlide: 0,
    heroPaused: false,
    heroTimer: null,
    heroSlides: [
      { img: "assets/asos-hero-women.jpg", alt: "MERCER & CO. New Season Edit", cta1: { label: "Shop Women", filter: "women" }, cta2: { label: "Shop Men", filter: "men" } },
      { img: "assets/hero-editorial.jpg", alt: "Tailored Wool Coats", cta1: { label: "Shop Coats", filter: "coats" }, cta2: { label: "New In", filter: "new" } },
      { img: "assets/dresses-shoes.jpg", alt: "Evening Satin Dresses", cta1: { label: "Shop Dresses", filter: "dresses" }, cta2: { label: "Shop Sale", filter: "sale" } },
      { img: "assets/mens-overshirt.jpg", alt: "Men's Outerwear & Tailoring", cta1: { label: "Shop Men", filter: "men" }, cta2: { label: "Shop Knitwear", filter: "knitwear" } },
      { img: "assets/asos-knitwear.jpg", alt: "Chunky Knitwear & Denim", cta1: { label: "Shop Knitwear", filter: "knitwear" }, cta2: { label: "Shop Jeans", filter: "trousers" } }
    ],
    wishlist: JSON.parse(localStorage.getItem("nd_wishlist") || "[]"),
    bag: JSON.parse(localStorage.getItem("nd_bag") || "[]"),
    user: JSON.parse(localStorage.getItem("nd_user") || "null"),
    authMode: "signin",
    authForm: { name: "", email: "", password: "", remember: true },
    authError: "",
    showPassword: false,
    buyNowItem: JSON.parse(localStorage.getItem("nd_buynow") || "null"),
    checkoutForm: {
      fullName: "",
      email: "",
      address: "",
      city: "New York",
      state: "NY",
      zip: "",
      phone: "",
      shippingMethod: "standard",
      paymentMethod: "cod",
      cardNumber: "",
      cardExp: "",
      cardCvc: ""
    },
    orderPlaced: false,
    orderNumber: "",
    confirmedTotal: 0,
    promoHidden: sessionStorage.getItem("nd_promo_hidden") === "1",
    chatOpen: false,
    chatInput: "",
    chatMessages: [
      {
        role: "bot",
        text: "Welcome to MERCER & CO. Ask me for outfit picks, Men's or Women's clothing, sale items, or US sizing & shipping.",
        items: []
      }
    ],
    selectedColors: {},
    megaOpen: false,
    wishlistOpen: false,
    activeMegaKey: "all",
    megaMenus: {
      sale: {
        cols: [
          { title: "Sale by Discount", links: [{ label: "30% Off Knitwear", filter: "knitwear" }, { label: "30% Off Dresses", filter: "dresses" }, { label: "Markdowns Under $60", filter: "sale" }] },
          { title: "Sale by Category", links: [{ label: "Coats & Jackets Sale", filter: "coats" }, { label: "Trousers Sale", filter: "trousers" }, { label: "All Sale Clothing", filter: "sale" }] },
          { title: "Top Sale Brands", links: [{ label: "ASOS DESIGN Sale", filter: "sale" }, { label: "Pull&Bear Sale", filter: "sale" }, { label: "Miss Selfridge Sale", filter: "sale" }] }
        ],
        feature: { img: "assets/asos-denim-jacket.jpg", tag: "Limited-Time Offer", title: "Up to 32% Off Clothing" }
      },
      new: {
        cols: [
          { title: "Just Dropped", links: [{ label: "New Coats & Trenches", filter: "coats" }, { label: "New Satin Dresses", filter: "dresses" }, { label: "New Going-Out Tops", filter: "tops" }] },
          { title: "New by Brand", links: [{ label: "ASOS DESIGN New In", filter: "new" }, { label: "Topshop New In", filter: "new" }, { label: "Mango New In", filter: "new" }] },
          { title: "Trending Edits", links: [{ label: "Autumn Tailoring", filter: "blazers" }, { label: "Weekend Denim", filter: "trousers" }, { label: "All New Clothing", filter: "new" }] }
        ],
        feature: { img: "assets/asos-hero-women.jpg", tag: "Just Landed", title: "New In Women's Clothing" }
      },
      all: {
        cols: [
          { title: "Dresses & Tailoring", links: [{ label: "Satin & Slip Dresses", filter: "dresses" }, { label: "Oversized & Dad Blazers", filter: "blazers" }, { label: "Wool Trenches & Moto Jackets", filter: "coats" }] },
          { title: "Tops & Knitwear", links: [{ label: "Draped Satin Tops", filter: "tops" }, { label: "Chunky Ribbed Sweaters", filter: "knitwear" }, { label: "Everyday Layering Knits", filter: "tops" }] },
          { title: "Denim & Bottoms", links: [{ label: "Wide-Leg & Straight Jeans", filter: "trousers" }, { label: "Pleated Tailored Trousers", filter: "trousers" }, { label: "Clothing Up to 32% Off", filter: "sale" }] }
        ],
        feature: { img: "assets/asos-knitwear.jpg", tag: "ASOS Women US", title: "New Season Clothing Edit" }
      },
      dresses: {
        cols: [
          { title: "Dresses by Length", links: [{ label: "Midi Slip Dresses", filter: "dresses" }, { label: "Cowl-Neck Occasion Dresses", filter: "dresses" }, { label: "Black-Tie & Evening", filter: "dresses" }] },
          { title: "Fabrics & Finishes", links: [{ label: "Bias-Cut Satin", filter: "dresses" }, { label: "Fluid Jersey & Silk", filter: "dresses" }, { label: "Dresses on Sale", filter: "sale" }] },
          { title: "Featured Dress Brands", links: [{ label: "& Other Stories", filter: "dresses" }, { label: "Miss Selfridge", filter: "dresses" }, { label: "ASOS EDITION", filter: "dresses" }] }
        ],
        feature: { img: "assets/dresses-shoes.jpg", tag: "The Dress Shop", title: "Satin & Occasion Dresses" }
      },
      coats: {
        cols: [
          { title: "Coats", links: [{ label: "Double-Breasted Wool Trenches", filter: "coats" }, { label: "Camel & Neutral Coats", filter: "coats" }, { label: "Longline Tailored Coats", filter: "coats" }] },
          { title: "Jackets", links: [{ label: "Faux-Leather Moto Jackets", filter: "coats" }, { label: "Oversized Biker Jackets", filter: "coats" }, { label: "Blazers & Suiting", filter: "blazers" }] },
          { title: "Outerwear Brands", links: [{ label: "ASOS DESIGN Coats", filter: "coats" }, { label: "Pull&Bear Jackets", filter: "coats" }, { label: "Outerwear Sale", filter: "sale" }] }
        ],
        feature: { img: "assets/asos-denim-jacket.jpg", tag: "Outerwear Edit", title: "Trenches & Moto Jackets" }
      },
      tops: {
        cols: [
          { title: "Going-Out & Satin", links: [{ label: "Draped Off-Shoulder Tops", filter: "tops" }, { label: "Chocolate & Ivory Satin", filter: "tops" }, { label: "Date Night Tops", filter: "tops" }] },
          { title: "Everyday Tops", links: [{ label: "Ribbed Layering Knits", filter: "tops" }, { label: "Crewneck Long Sleeves", filter: "tops" }, { label: "Pair with Trousers", filter: "trousers" }] },
          { title: "Top Brands", links: [{ label: "Mango Tops", filter: "tops" }, { label: "Vero Moda Tops", filter: "tops" }, { label: "Tops Under $70", filter: "tops" }] }
        ],
        feature: { img: "assets/asos-tops.jpg", tag: "Tops & Blouses", title: "Draped Satin & Layering Tops" }
      },
      knitwear: {
        cols: [
          { title: "Sweater Styles", links: [{ label: "Chunky Fisherman Knits", filter: "knitwear" }, { label: "Ribbed Crewneck Sweaters", filter: "knitwear" }, { label: "Fine-Gauge Layering Knits", filter: "knitwear" }] },
          { title: "Color Palette", links: [{ label: "Ecru & Cream Sweaters", filter: "knitwear" }, { label: "Oatmeal & Mocha Neutrals", filter: "knitwear" }, { label: "Knitwear on Sale", filter: "sale" }] },
          { title: "Style With", links: [{ label: "Wide-Leg Jeans", filter: "trousers" }, { label: "Wool Trench Coats", filter: "coats" }, { label: "All Knitwear", filter: "knitwear" }] }
        ],
        feature: { img: "assets/asos-knitwear.jpg", tag: "Cozy Essentials", title: "Chunky Ribbed Knitwear" }
      },
      trousers: {
        cols: [
          { title: "Jeans by Fit", links: [{ label: "High-Waisted Wide-Leg Jeans", filter: "trousers" }, { label: "Straight-Leg Vintage Wash", filter: "trousers" }, { label: "Organic Cotton Denim", filter: "trousers" }] },
          { title: "Tailored Trousers", links: [{ label: "Double-Pleat Wide Trousers", filter: "trousers" }, { label: "Workwear & Office Pants", filter: "trousers" }, { label: "Trousers on Sale", filter: "sale" }] },
          { title: "Denim & Pant Brands", links: [{ label: "Weekday Denim", filter: "trousers" }, { label: "Stradivarius Jeans", filter: "trousers" }, { label: "ASOS DESIGN Trousers", filter: "trousers" }] }
        ],
        feature: { img: "assets/hero-editorial.jpg", tag: "Bottoms Edit", title: "Denim & Tailored Trousers" }
      },
      blazers: {
        cols: [
          { title: "Blazer Silhouettes", links: [{ label: "Oversized Dad Blazers", filter: "blazers" }, { label: "Satin-Lapel Tuxedo Blazers", filter: "blazers" }, { label: "Single-Breasted Tailoring", filter: "blazers" }] },
          { title: "Complete the Look", links: [{ label: "Pleated Tailored Trousers", filter: "trousers" }, { label: "Draped Satin Tops", filter: "tops" }, { label: "All Suiting", filter: "blazers" }] },
          { title: "Featured Tailors", links: [{ label: "Topshop Blazers", filter: "blazers" }, { label: "ASOS EDITION", filter: "blazers" }, { label: "Charcoal & Slate Tones", filter: "blazers" }] }
        ],
        feature: { img: "assets/womens-tailoring.jpg", tag: "Tailoring Studio", title: "Architectural Dad Blazers" }
      }
    },

    get activeMega() {
      return this.megaMenus[this.activeMegaKey] || this.megaMenus.all;
    },
    mobileOpen: false,
    bagOpen: false,
    qvProduct: null,
    qvColor: "",
    qvSize: "",
    toastMsg: "",
    toastTimer: null,
    newsletterEmail: "",
    newsletterMsg: "",
    checkoutMsg: "",

    tabs: [
      { id: "all", label: "All Clothing" },
      { id: "women", label: "Women" },
      { id: "men", label: "Men" },
      { id: "new", label: "New In" },
      { id: "dresses", label: "Dresses" },
      { id: "coats", label: "Coats & Jackets" },
      { id: "tops", label: "Tops" },
      { id: "knitwear", label: "Knitwear" },
      { id: "trousers", label: "Trousers & Jeans" },
      { id: "blazers", label: "Blazers" },
      { id: "sale", label: "Sale" }
    ],

    topBrands: [
      { name: "ASOS DESIGN", img: "assets/hero-editorial.jpg" },
      { name: "Topshop", img: "assets/womens-tailoring.jpg" },
      { name: "& Other Stories", img: "assets/dresses-shoes.jpg" },
      { name: "Mango", img: "assets/asos-tops.jpg" },
      { name: "Weekday", img: "assets/asos-knitwear.jpg" },
      { name: "Pull&Bear", img: "assets/asos-denim-jacket.jpg" },
      { name: "Brunello Cucinelli", img: "assets/mens-cashmere.jpg" },
      { name: "Reiss", img: "assets/mens-polo.jpg" }
    ],

    async init() {
      await this.loadProducts();
      this.initProductPage();
      this.initCheckoutPage();
      this.startHeroAutoplay();
    },

    startHeroAutoplay() {
      clearInterval(this.heroTimer);
      this.heroTimer = setInterval(() => {
        if (!this.heroPaused) this.nextHeroSlide();
      }, 4500);
    },

    nextHeroSlide() {
      this.heroSlide = (this.heroSlide + 1) % this.heroSlides.length;
    },

    prevHeroSlide() {
      this.heroSlide = (this.heroSlide - 1 + this.heroSlides.length) % this.heroSlides.length;
    },

    initCheckoutPage() {
      if (this.user) {
        if (!this.checkoutForm.fullName) this.checkoutForm.fullName = this.user.name;
        if (!this.checkoutForm.email) this.checkoutForm.email = this.user.email;
      }
    },

    get checkoutItems() {
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "buynow" && this.buyNowItem) {
        return [this.buyNowItem];
      }
      return this.bag;
    },

    get checkoutSubtotal() {
      return this.checkoutItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    },

    get checkoutShipping() {
      return this.checkoutForm.shippingMethod === "express" ? 18 : 0;
    },

    get checkoutTax() {
      return Math.round(this.checkoutSubtotal * 0.08875 * 100) / 100;
    },

    get checkoutTotal() {
      return this.checkoutSubtotal + this.checkoutShipping + this.checkoutTax;
    },

    placeOrder() {
      this.confirmedTotal = this.checkoutTotal;
      this.orderNumber = "#MC-" + Math.floor(100000 + Math.random() * 900000);
      this.orderPlaced = true;
      const params = new URLSearchParams(window.location.search);
      if (params.get("mode") === "buynow") {
        localStorage.removeItem("nd_buynow");
        this.buyNowItem = null;
      } else {
        this.bag = [];
        this.persist();
      }
    },

    product: null,
    selectedSize: "",
    activeAccordion: "details",
    reviewFilter: "all",
    reviewFormOpen: false,
    newReview: { author: "", rating: 5, fit: "True to Size", size: "M", title: "", body: "" },
    reviewsStore: JSON.parse(localStorage.getItem("nd_reviews") || "{}"),
    helpfulClicks: JSON.parse(localStorage.getItem("nd_helpful") || "{}"),

    initProductPage() {
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      if (!id || !this.products.length) return;
      const found = this.products.find((p) => p.id === id) || this.products[0];
      this.product = found;
      const colorParam = params.get("color");
      if (colorParam && found.colors.some((c) => c.name === colorParam)) {
        this.selectedColors[found.id] = colorParam;
      }
      this.selectedSize = found.sizes[0];
      document.title = `${found.brand} — ${found.title} | MERCER & CO.`;
    },

    get relatedProducts() {
      if (!this.product) return [];
      return this.products.filter((p) => p.id !== this.product.id).slice(0, 5);
    },

    get productSpecs() {
      if (!this.product) return {};
      const cat = this.product.category;
      const isMen = (this.product.tags || []).includes("men");
      const specMap = {
        coats: {
          composition: "70% Virgin Wool, 30% Recycled Polyester · Lining: 100% Viscose",
          care: "Dry clean only. Cool iron under damp cloth.",
          model: isMen ? "Model is 6'1\" (185 cm) and wears size M." : "Model is 5'9\" (175 cm) and wears size S / US 4.",
          fit: "Relaxed tailored fit — take your normal US size.",
          highlights: ["Double-breasted / overshirt front closure", "Welt pockets & structured collar", "Fully lined for effortless layering"]
        },
        dresses: {
          composition: "100% Recycled Polyester Satin",
          care: "Machine wash cold on gentle cycle, line dry.",
          model: "Model is 5'8\" (173 cm) and wears size S / US 4.",
          fit: "Bias-cut drape skims the silhouette — true to size.",
          highlights: ["Adjustable rouleau shoulder straps", "Fluid bias-cut midi length", "Subtle side slit for movement"]
        },
        blazers: {
          composition: "64% Recycled Polyester, 34% Viscose, 2% Elastane",
          care: "Dry clean only.",
          model: isMen ? "Model is 6'1\" (185 cm) and wears 40R." : "Model is 5'10\" (178 cm) and wears US 4.",
          fit: "Tailored cut — take your normal size.",
          highlights: ["Lightly padded structured shoulders", "Single-breasted button front", "Internal welt pocket & satin lining"]
        },
        knitwear: {
          composition: isMen ? "100% Grade-A Mongolian Cashmere / Merino" : "60% Organic Cotton, 40% Recycled Acrylic",
          care: isMen ? "Hand wash cold or dry clean." : "Machine wash cold, dry flat to maintain shape.",
          model: isMen ? "Model is 6'1\" (185 cm) and wears size M." : "Model is 5'9\" (175 cm) and wears size S.",
          fit: "Relaxed fit — true to size.",
          highlights: ["Fine-gauge / chunky rib knit", "Ribbed collar, cuffs & hem", "Soft breathable yarn"]
        },
        tops: {
          composition: "97% Recycled Polyester, 3% Elastane",
          care: "Hand wash cold or gentle machine cycle.",
          model: isMen ? "Model is 6'1\" (185 cm) and wears size M." : "Model is 5'8\" (173 cm) and wears size S.",
          fit: "True to size.",
          highlights: ["Clean tailored finish", "Breathable drape", "Versatile layering piece"]
        },
        trousers: {
          composition: "100% Organic Cotton (Rigid Twill / Denim)",
          care: "Machine wash cold inside out, tumble dry low.",
          model: isMen ? "Model is 6'1\" (185 cm) and wears W32 / L32." : "Model is 5'9\" (175 cm) and wears US 4 / 26\".",
          fit: "Relaxed tailored leg — true to size.",
          highlights: ["Tailored waist with belt loops", "Functional front & back pockets", "Zip-fly fastening"]
        }
      };
      return specMap[cat] || specMap.tops;
    },

    get currentReviews() {
      if (!this.product) return [];
      const custom = this.reviewsStore[this.product.id] || [];
      const defaults = [
        {
          id: `${this.product.id}-r1`,
          author: "Hannah M.",
          location: "New York, NY",
          rating: 5,
          fit: "True to Size",
          size: this.product.sizes[1] || this.product.sizes[0],
          color: this.product.colors[0].name,
          date: "Dec 14, 2026",
          title: "Immaculate drape and fabric weight",
          body: "Ordered my usual US size and the fit is spot-on. Looks far more expensive in person and layers cleanly over knitwear.",
          helpful: 18
        },
        {
          id: `${this.product.id}-r2`,
          author: "Claire D.",
          location: "Seattle, WA",
          rating: 5,
          fit: "True to Size",
          size: this.product.sizes[0],
          color: this.product.colors[0].name,
          date: "Dec 06, 2026",
          title: "Staple piece for everyday wear",
          body: "Fast US shipping and zero wrinkling out of the box. Stitching and finishing are clean throughout.",
          helpful: 11
        },
        {
          id: `${this.product.id}-r3`,
          author: "Sophia R.",
          location: "Austin, TX",
          rating: 4,
          fit: "Runs Slightly Large",
          size: this.product.sizes[2] || this.product.sizes[0],
          color: (this.product.colors[1] || this.product.colors[0]).name,
          date: "Nov 22, 2026",
          title: "Great silhouette, relaxed cut",
          body: "Really flattering cut. If you are between sizes and want a closer shoulder fit, consider sizing down one.",
          helpful: 7
        },
        {
          id: `${this.product.id}-r4`,
          author: "Maya L.",
          location: "Chicago, IL",
          rating: 5,
          fit: "True to Size",
          size: this.product.sizes[1] || this.product.sizes[0],
          color: this.product.colors[0].name,
          date: "Nov 15, 2026",
          title: "Worth every dollar",
          body: "Color matches the studio photos accurately. Holds its structure after a full day of wear and travel.",
          helpful: 14
        },
        {
          id: `${this.product.id}-r5`,
          author: "Olivia P.",
          location: "Los Angeles, CA",
          rating: 4,
          fit: "True to Size",
          size: this.product.sizes[0],
          color: (this.product.colors[1] || this.product.colors[0]).name,
          date: "Nov 03, 2026",
          title: "Clean tailoring and versatile",
          body: "Easy to dress up for dinner or wear casually with denim. Arrived neatly packed in 3 days.",
          helpful: 5
        }
      ];
      const all = [...custom, ...defaults];
      if (this.reviewFilter === "5") return all.filter((r) => r.rating === 5);
      if (this.reviewFilter === "4") return all.filter((r) => r.rating <= 4);
      return all;
    },

    submitReview() {
      if (!this.product || !this.newReview.author.trim() || !this.newReview.body.trim()) return;
      const pid = this.product.id;
      if (!this.reviewsStore[pid]) this.reviewsStore[pid] = [];
      this.reviewsStore[pid].unshift({
        id: `${pid}-${Date.now()}`,
        author: this.newReview.author.trim(),
        location: "United States",
        rating: Number(this.newReview.rating),
        fit: this.newReview.fit,
        size: this.newReview.size || this.selectedSize,
        color: this.getSelectedColor(this.product),
        date: "Just now",
        title: this.newReview.title.trim() || "Verified Purchase Review",
        body: this.newReview.body.trim(),
        helpful: 0
      });
      this.product.reviews += 1;
      localStorage.setItem("nd_reviews", JSON.stringify(this.reviewsStore));
      this.newReview = { author: "", rating: 5, fit: "True to Size", size: this.selectedSize, title: "", body: "" };
      this.reviewFormOpen = false;
      this.notify("Review published");
    },

    markHelpful(rev) {
      if (this.helpfulClicks[rev.id]) return;
      this.helpfulClicks[rev.id] = true;
      rev.helpful += 1;
      localStorage.setItem("nd_helpful", JSON.stringify(this.helpfulClicks));
    },

    get wishlistProducts() {
      return this.products.filter((p) => this.wishlist.includes(p.id));
    },

    goToProduct(p) {
      const color = encodeURIComponent(this.getSelectedColor(p));
      window.location.href = `product.html?id=${encodeURIComponent(p.id)}&color=${color}`;
    },

    addCurrentProduct() {
      if (!this.product) return;
      this.addToBag(this.product, this.getSelectedColor(this.product), this.selectedSize || this.product.sizes[0]);
      this.bagOpen = true;
    },

    buyNowCurrentProduct() {
      if (!this.product) return;
      const color = this.getSelectedColor(this.product);
      const size = this.selectedSize || this.product.sizes[0];
      const item = {
        id: this.product.id,
        brand: this.product.brand,
        title: this.product.title,
        price: this.product.price,
        image: this.getSelectedImage(this.product),
        color,
        size,
        qty: 1
      };
      localStorage.setItem("nd_buynow", JSON.stringify(item));
      window.location.href = "checkout.html?mode=buynow";
    },

    moveWishlistToBag(p) {
      this.addToBag(p, this.getSelectedColor(p), p.sizes[0]);
      this.wishlistOpen = false;
      this.bagOpen = true;
    },

    async loadProducts() {
      this.loading = true;
      this.fetchError = "";
      try {
        const res = await fetch("data/products.json", {
          headers: { Accept: "application/json" }
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        this.products = await res.json();
      } catch (err) {
        this.fetchError = `Failed to load clothing catalog (${err.message}).`;
      } finally {
        this.loading = false;
      }
    },

    get filteredProducts() {
      let list = this.products.filter((p) => {
        if (this.savedOnly && !this.wishlist.includes(p.id)) return false;
        if (this.filter !== "all" && !p.tags.includes(this.filter) && p.category !== this.filter) {
          return false;
        }
        if (this.search.trim()) {
          const q = this.search.toLowerCase();
          const hay = `${p.brand} ${p.title} ${p.desc} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (this.sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
      else if (this.sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
      else if (this.sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
      return list;
    },

    get activeFilterText() {
      const parts = [];
      if (this.savedOnly) parts.push("Saved Clothing");
      if (this.search.trim()) parts.push(`Search: "${this.search.trim()}"`);
      return `Showing ${this.filteredProducts.length} clothing item(s) for ${parts.join(" · ")}`;
    },

    get bagCount() {
      return this.bag.reduce((sum, item) => sum + item.qty, 0);
    },

    get bagSubtotal() {
      return this.bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    },

    formatUSD(amount) {
      return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
    },

    discountPct(p) {
      return p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0;
    },

    renderStars(rating) {
      const full = Math.round(rating);
      return "&#9733;".repeat(full) + "&#9734;".repeat(5 - full);
    },

    getSelectedColor(p) {
      return this.selectedColors[p.id] || p.colors[0].name;
    },

    getSelectedImage(p) {
      if (!p) return "";
      const activeName = this.getSelectedColor(p);
      const match = p.colors.find((c) => c.name === activeName);
      return (match && match.image) || p.image;
    },

    selectColor(p, colorName) {
      this.selectedColors[p.id] = colorName;
    },

    isSaved(id) {
      return this.wishlist.includes(id);
    },

    persist() {
      localStorage.setItem("nd_wishlist", JSON.stringify(this.wishlist));
      localStorage.setItem("nd_bag", JSON.stringify(this.bag));
    },

    notify(msg) {
      this.toastMsg = msg;
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toastMsg = "";
      }, 2200);
    },

    setFilter(id) {
      this.filter = id;
      this.savedOnly = false;
    },

    selectDepartment(id) {
      this.setFilter(id);
      this.megaOpen = false;
      this.scrollToCatalog();
    },

    searchBrand(brand) {
      this.search = brand;
      this.setFilter("all");
      this.scrollToCatalog();
    },

    toggleSavedOnly() {
      this.savedOnly = !this.savedOnly;
      this.scrollToCatalog();
    },

    resetFilters() {
      this.search = "";
      this.savedOnly = false;
      this.setFilter("all");
    },

    scrollCatalogCarousel(dir) {
      const el = document.getElementById("catalogCarousel");
      if (!el) return;
      const step = Math.max(el.clientWidth * 0.8, 280);
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    },
    scrollToCatalog() {
      this.searchDropdownOpen = false;
      document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    },

    async onSearchInput() {
      const q = this.search.trim().toLowerCase();
      if (!q) {
        this.searchResults = [];
        this.searchDropdownOpen = false;
        return;
      }
      this.searchLoading = true;
      this.searchDropdownOpen = true;
      try {
        const res = await fetch(`data/products.json?q=${encodeURIComponent(q)}`, {
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          const data = await res.json();
          this.products = data;
          this.searchResults = data.filter((p) => {
            const hay = `${p.brand} ${p.title} ${p.desc} ${p.category} ${p.tags.join(" ")}`.toLowerCase();
            return hay.includes(q);
          }).slice(0, 5);
        }
      } catch (_) {
        this.searchResults = this.filteredProducts.slice(0, 5);
      } finally {
        this.searchLoading = false;
      }
    },

    clearSearch() {
      this.search = "";
      this.searchResults = [];
      this.searchDropdownOpen = false;
    },

    toggleWishlist(id) {
      if (this.wishlist.includes(id)) {
        this.wishlist = this.wishlist.filter((w) => w !== id);
        this.notify("Removed from Saved");
      } else {
        this.wishlist.push(id);
        this.notify("Saved to your wishlist");
      }
      this.persist();
    },

    openQuickView(p) {
      this.qvProduct = p;
      this.qvColor = this.getSelectedColor(p);
      this.qvSize = p.sizes[0];
    },

    quickAdd(p) {
      this.addToBag(p, this.getSelectedColor(p), p.sizes[0]);
      this.bagOpen = true;
    },

    addFromQuickView() {
      if (!this.qvProduct) return;
      this.addToBag(this.qvProduct, this.qvColor, this.qvSize);
      this.qvProduct = null;
      this.bagOpen = true;
    },

    buyNowQuickView() {
      if (!this.qvProduct) return;
      const colorObj = this.qvProduct.colors.find((c) => c.name === this.qvColor);
      const item = {
        id: this.qvProduct.id,
        brand: this.qvProduct.brand,
        title: this.qvProduct.title,
        price: this.qvProduct.price,
        image: (colorObj && colorObj.image) || this.qvProduct.image,
        color: this.qvColor,
        size: this.qvSize,
        qty: 1
      };
      localStorage.setItem("nd_buynow", JSON.stringify(item));
      window.location.href = "checkout.html?mode=buynow";
    },

    addToBag(product, colorName, size) {
      const colorObj = product.colors.find((c) => c.name === colorName);
      const itemImage = (colorObj && colorObj.image) || product.image;
      const existing = this.bag.find(
        (b) => b.id === product.id && b.color === colorName && b.size === size
      );
      if (existing) existing.qty += 1;
      else {
        this.bag.push({
          id: product.id,
          brand: product.brand,
          title: product.title,
          price: product.price,
          image: itemImage,
          color: colorName,
          size,
          qty: 1
        });
      }
      this.persist();
      this.notify(`Added ${product.brand} to bag`);
    },

    updateQty(idx, delta) {
      this.bag[idx].qty += delta;
      if (this.bag[idx].qty <= 0) this.bag.splice(idx, 1);
      this.persist();
    },

    removeBagItem(idx) {
      this.bag.splice(idx, 1);
      this.persist();
    },

    checkoutDemo() {
      if (!this.bag.length) {
        this.checkoutMsg = "Add an item to your bag first.";
        return;
      }
      window.location.href = "checkout.html";
    },

    submitNewsletter() {
      if (!this.newsletterEmail.trim()) return;
      this.newsletterMsg = "Subscribed to MERCER & CO. updates.";
      this.newsletterEmail = "";
    },

    closeModals() {
      this.qvProduct = null;
      this.bagOpen = false;
      this.wishlistOpen = false;
      this.mobileOpen = false;
    },

    submitAuth() {
      this.authError = "";
      const email = this.authForm.email.trim();
      const pass = this.authForm.password;
      if (!email || pass.length < 6) {
        this.authError = "Enter a valid email and a password of at least 6 characters.";
        return;
      }
      const displayName = this.authMode === "register" && this.authForm.name.trim()
        ? this.authForm.name.trim()
        : email.split("@")[0].replace(/[._-]/g, " ");
      this.user = { name: displayName, email };
      localStorage.setItem("nd_user", JSON.stringify(this.user));
      this.notify(`Signed in as ${displayName}`);
      setTimeout(() => {
        window.location.href = "index.html";
      }, 600);
    },

    dismissPromo() {
      this.promoHidden = true;
      sessionStorage.setItem("nd_promo_hidden", "1");
    },

    signOut() {
      this.user = null;
      localStorage.removeItem("nd_user");
      this.notify("Signed out");
    },

    askAssistant(preset) {
      const q = (preset || this.chatInput).trim();
      if (!q) return;
      this.chatMessages.push({ role: "user", text: q, items: [] });
      if (!preset) this.chatInput = "";

      const low = q.toLowerCase();
      let reply = "";
      let matches = [];

      if (low.includes("ship") || low.includes("return") || low.includes("deliver")) {
        reply = "Free US Standard Shipping (3–5 business days) on all orders, Express Next-Day for $18, and free 28-day US returns.";
      } else if (low.includes("size") || low.includes("fit")) {
        reply = "Our garments follow standard US sizing (XS 0–2, S 4–6, M 8–10, L 12–14; Men's S–XL & 30–36). Open 'US Size Guide' on any product page for exact inch measurements.";
      } else if (low.includes("sale") || low.includes("discount") || low.includes("off")) {
        matches = this.products.filter((p) => Boolean(p.oldPrice)).slice(0, 3);
        reply = `Found ${matches.length} featured markdowns (up to 32% off):`;
      } else if (/\bmen('s)?\b/i.test(low)) {
        matches = this.products.filter((p) => p.tags.includes("men")).slice(0, 3);
        reply = `Here are ${matches.length} Men's clothing picks:`;
      } else if (/\bwomen('s)?\b/i.test(low)) {
        matches = this.products.filter((p) => p.tags.includes("women")).slice(0, 3);
        reply = `Here are ${matches.length} Women's clothing picks:`;
      } else {
        const terms = low.split(/\s+/).filter((t) => t.length > 2);
        matches = this.products.filter((p) => {
          const hay = `${p.brand} ${p.title} ${p.category} ${p.tags.join(" ")} ${p.desc}`.toLowerCase();
          return terms.some((t) => new RegExp(`\\b${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "i").test(hay));
        }).slice(0, 3);

        if (matches.length) {
          reply = `Here are ${matches.length} curated picks matching "${q}":`;
        } else {
          matches = this.products.slice(0, 3);
          reply = "Here are our top trending pieces right now:";
        }
      }

      this.chatMessages.push({ role: "bot", text: reply, items: matches });
      this.$nextTick(() => {
        const box = document.getElementById("chatScrollBox");
        if (box) box.scrollTop = box.scrollHeight;
      });
    }
  }));
});
