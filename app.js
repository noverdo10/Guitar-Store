(() => {
  "use strict";

  const STORAGE_KEYS = {
    CART: "senar_kayu_cart_v1",
    WISHLIST: "senar_kayu_wishlist_v1",
    ORDERS: "senar_kayu_orders_v1",
    THEME: "senar_kayu_theme_v1",
    PROMO: "senar_kayu_promo_v1",
  };

  const CATEGORY_LABELS = {
    semua: "Semua Koleksi",
    elektrik: "Gitar Elektrik",
    akustik: "Gitar Akustik",
    "bass-klasik": "Bass & Klasik",
    "ampli-efek": "Amplifier & Efek",
    aksesoris: "Senar & Aksesoris",
  };

  const PROMO_CODES = {
    SENAR10: {
      code: "SENAR10",
      type: "percent",
      value: 0.1,
      maxDiscount: 500000,
      label: "Diskon 10% (maks. Rp500 rb)",
    },
    LUTHIER100: {
      code: "LUTHIER100",
      type: "fixed",
      value: 100000,
      minSubtotal: 1000000,
      label: "Potongan Rp100 rb (min. belanja Rp1 jt)",
    },
  };

  const PRODUCTS = [
    {
      id: "gitar-strat-sunburst",
      sku: "SK-EL-001",
      name: "Vintera '60s Sunburst Stratocaster",
      brand: "Fender Heritage",
      category: "elektrik",
      price: 8450000,
      originalPrice: 9200000,
      rating: 4.9,
      reviews: 42,
      stock: 6,
      badge: "Best Seller",
      image: "assets/electric-sunburst.jpg",
      variants: ["3-Tone Sunburst", "Olympic White", "Sonic Blue"],
      summary: "Pickup Alnico V single-coil dengan neck maple profil C yang nyaman untuk blues, pop, hingga funk.",
      specs: {
        Body: "Alder (Gloss Polyester)",
        Neck: "Maple, Modern C Profile",
        Fretboard: "Maple, 21 Medium Jumbo Frets",
        Pickup: "3x Vintage-Style Single-Coil",
        Bonus: "Gigbag Tebal, Kabel 3m & Gratis Setup",
      },
    },
    {
      id: "gitar-singlecut-cherry",
      sku: "SK-EL-002",
      name: "Standard '59 Heritage Cherry Singlecut",
      brand: "Epiphone Inspired",
      category: "elektrik",
      price: 7650000,
      originalPrice: 8300000,
      rating: 4.9,
      reviews: 31,
      stock: 4,
      badge: "Pilihan Luthier",
      image: "assets/electric-sunburst.jpg",
      variants: ["Heritage Cherry Sunburst", "Honey Burst"],
      summary: "Karakter sustain panjang dan tebal dari body mahogany solid maple cap serta dual humbucker PAF.",
      specs: {
        Body: "Mahogany + AA Flame Maple Top",
        Neck: "Mahogany Set-Neck",
        Fretboard: "Indian Laurel, 22 Frets",
        Pickup: "2x ProBucker Alnico II Humbucker",
        Bonus: "Softcase Premium & Pick Set",
      },
    },
    {
      id: "gitar-tele-session",
      sku: "SK-EL-003",
      name: "Player Telecaster Session Pro",
      brand: "Squier Classic Vibe",
      category: "elektrik",
      price: 5350000,
      originalPrice: null,
      rating: 4.8,
      reviews: 27,
      stock: 8,
      badge: "Stok Terbatas",
      image: "assets/electric-sunburst.jpg",
      variants: ["Vintage Sunburst", "Butterscotch Blonde"],
      summary: "Twang jernih khas bridge 3-saddle brass untuk country, indie rock, dan rekaman studio.",
      specs: {
        Body: "Poplar / Pine",
        Neck: "Tinted Maple Gloss",
        Fretboard: "Maple, 21 Narrow Tall",
        Pickup: "2x Fender-Designed Alnico Single-Coil",
        Bonus: "Kunci L Truss Rod & Setup Intonasi",
      },
    },
    {
      id: "gitar-akustik-dreadnought",
      sku: "SK-AK-001",
      name: "Earth 70 Solid Sitka Dreadnought",
      brand: "Cort Luthier Series",
      category: "akustik",
      price: 2650000,
      originalPrice: 2950000,
      rating: 4.9,
      reviews: 68,
      stock: 11,
      badge: "Favorit Pemula",
      image: "assets/acoustic-spruce.jpg",
      variants: ["Natural Satin", "Natural Gloss", "Akustik-Elektrik Fishman"],
      summary: "Top solid Sitka spruce menghasilkan proyeksi suara lantang dan bass hangat, cocok untuk strumming & fingerstyle.",
      specs: {
        Top: "Solid Sitka Spruce",
        "Back & Sides": "African Mahogany",
        Neck: "Mahogany, Skala 25.5\"",
        Nut: "Real Bone Nut & Saddle",
        Bonus: "Tas Gigbag, Capo Brass & 3 Pick",
      },
    },
    {
      id: "gitar-akustik-grand",
      sku: "SK-AK-002",
      name: "FGX830C Solid Spruce Acoustic-Electric",
      brand: "Yamaha Acoustic",
      category: "akustik",
      price: 4950000,
      originalPrice: 5400000,
      rating: 4.8,
      reviews: 39,
      stock: 5,
      badge: "Siap Panggung",
      image: "assets/acoustic-spruce.jpg",
      variants: ["Natural Rosewood", "Tobacco Brown"],
      summary: "Dilengkapi cutaway dan preamp System66 + tuner internal untuk performa panggung dan rekaman langsung.",
      specs: {
        Top: "Solid Sitka Spruce",
        "Back & Sides": "Rosewood",
        Preamp: "System66 + SRT Piezo Pickup",
        Fretboard: "Rosewood, 20 Frets",
        Bonus: "Baterai AA, Gigbag & Setup Action",
      },
    },
    {
      id: "gitar-klasik-cedar",
      sku: "SK-BK-001",
      name: "C5 Solid Cedar Classical Nylon",
      brand: "Cordoba Iberia",
      category: "bass-klasik",
      price: 4150000,
      originalPrice: 4450000,
      rating: 4.9,
      reviews: 24,
      stock: 7,
      badge: "Nylon Halus",
      image: "assets/acoustic-spruce.jpg",
      variants: ["Natural Cedar 4/4", "Cedar + Preamp Fishman"],
      summary: "Gitar klasik senar nilon berkarakter lembut dan bulat dengan top cedar solid dan rosette mosaik buatan tangan.",
      specs: {
        Top: "Solid Canadian Cedar",
        "Back & Sides": "Mahogany",
        "Lebar Nut": "52 mm (Standar Klasik)",
        Senar: "Savarez Cristal Corum High Tension",
        Bonus: "Softcase & Truss Rod Wrench",
      },
    },
    {
      id: "bass-jazz-olympic",
      sku: "SK-BK-002",
      name: "Classic '60s Jazz Bass Olympic White",
      brand: "Fender Jazz Series",
      category: "bass-klasik",
      price: 6850000,
      originalPrice: null,
      rating: 4.8,
      reviews: 19,
      stock: 3,
      badge: "Stok Terbatas",
      image: "assets/electric-sunburst.jpg",
      variants: ["Olympic White", "3-Tone Sunburst"],
      summary: "Neck ramping 38mm yang lincah untuk groove slap maupun fingerstyle, dilengkapi dual single-coil J-Bass.",
      specs: {
        Body: "Alder",
        Neck: "Maple Slim C Profile",
        Fretboard: "Rosewood, 20 Frets",
        Pickup: "Dual Alnico Single-Coil J-Bass",
        Bonus: "Strap Kulit & Gratis Setup Action Bass",
      },
    },
    {
      id: "ampli-tweed-combo",
      sku: "SK-AE-001",
      name: "Blues Junior IV Vintage Tweed 15W",
      brand: "Tweed Tone Labs",
      category: "ampli-efek",
      price: 6250000,
      originalPrice: 6750000,
      rating: 5.0,
      reviews: 28,
      stock: 4,
      badge: "Best Seller",
      image: "assets/tweed-amp.jpg",
      variants: ["Lacquered Tweed 15W", "Tweed + Footswitch"],
      summary: "Amplifier combo hangat berbalut kain tweed klasik dengan spring reverb asli dan speaker 12 inci yang responsif.",
      specs: {
        Daya: "15 Watt Class A Tube Feel",
        Speaker: "12\" Celestion A-Type",
        Kontrol: "Reverb, Master, Middle, Bass, Treble, Fat",
        Dimensi: "45.7 x 40.6 x 24.9 cm",
        Bonus: "Kabel Power & Garansi Servis 1 Tahun",
      },
    },
    {
      id: "efek-overdrive-copper",
      sku: "SK-AE-002",
      name: "Copper Drive Analog Overdrive Pedal",
      brand: "Krakatau Pedals",
      category: "ampli-efek",
      price: 1180000,
      originalPrice: 1350000,
      rating: 4.9,
      reviews: 53,
      stock: 14,
      badge: "Buatan Lokal",
      image: "assets/guitar-accessories.jpg",
      variants: ["Brushed Copper 9V", "Bundle + Adaptor 9V"],
      summary: "Pedal overdrive analog dinamis dengan clipping transparan yang menjaga karakter asli gitar dan ampli Anda.",
      specs: {
        Sirkuit: "100% Analog True Bypass",
        Kontrol: "Gain, Tone, Level + Warmth Switch",
        Daya: "9V DC Center Negative",
        Casing: "Die-Cast Aluminium",
        Bonus: "Velcro Pedalboard & Patch Cable",
      },
    },
    {
      id: "paket-aksesoris-pro",
      sku: "SK-AX-001",
      name: "Set Aksesoris Gitaris Pro (Strap, Kabel, Capo)",
      brand: "Senar & Kayu Essentials",
      category: "aksesoris",
      price: 485000,
      originalPrice: 590000,
      rating: 4.8,
      reviews: 91,
      stock: 25,
      badge: "Hemat 18%",
      image: "assets/guitar-accessories.jpg",
      variants: ["Strap Coklat + Kabel 3m", "Strap Hitam + Kabel 5m"],
      summary: "Paket lengkap kebutuhan manggung: strap kulit asli jahit ganda, kabel braided low-noise, brass capo, dan 3 pick.",
      specs: {
        Strap: "Kulit Sapi Full-Grain, Adjustable",
        Kabel: "3m / 5m Braided Tweed Gold Plug",
        Capo: "Brushed Brass Spring Capo",
        Pick: "3x Celluloid Tortoiseshell 0.73mm",
        Garansi: "Garansi Kabel Bebas Dengung 6 Bulan",
      },
    },
    {
      id: "senar-elixir-nanoweb",
      sku: "SK-AX-002",
      name: "Senar Gitar Akustik Phosphor Bronze Coated",
      brand: "Elixir Original",
      category: "aksesoris",
      price: 235000,
      originalPrice: 265000,
      rating: 4.9,
      reviews: 134,
      stock: 40,
      badge: "Tahan Karat",
      image: "assets/guitar-accessories.jpg",
      variants: ["Custom Light (.011-.052)", "Light (.012-.053)", "Extra Light (.010-.047)"],
      summary: "Lapisan anti-korosi menjaga suara tetap cerah dan empuk hingga 3–5x lebih lama dibanding senar biasa.",
      specs: {
        Material: "Phosphor Bronze + Ultra-Thin Coating",
        Karakter: "Hangat, Kaya Harmonik & Halus di Jari",
        Isi: "1 Set Lengkap (Senar 1–6)",
        Keaslian: "100% Original Segel Resmi",
        Bonus: "1x Pick Tortoiseshell Gratis",
      },
    },
    {
      id: "tuner-capo-studio",
      sku: "SK-AX-003",
      name: "Brass Precision Capo & Clip-On Tuner",
      brand: "D'Addario & Senar",
      category: "aksesoris",
      price: 295000,
      originalPrice: null,
      rating: 4.7,
      reviews: 46,
      stock: 0,
      badge: "Segera Restock",
      image: "assets/guitar-accessories.jpg",
      variants: ["Brass Finish", "Matte Black"],
      summary: "Capo presisi tanpa membuat senar sumbang dipadukan dengan tuner layar warna responsif untuk gitar & bass.",
      specs: {
        Bahan: "Zinc-Brass Alloy + Bantalan Silikon",
        Akurasi: "±0.5 Cent Chromatic",
        Kompatibel: "Gitar Akustik, Elektrik, Klasik & Ukulele",
        Baterai: "CR2032 Termasuk",
        Garansi: "Tukar Baru 3 Bulan",
      },
    },
  ];

  const BUNDLES = [
    {
      id: "bundle-akustik-manggung",
      tag: "Hemat Rp425.000",
      title: "Paket Akustik Siap Manggung",
      description: "Pas untuk pemula serius atau musisi kafe yang butuh gitar solid-top dan perlengkapan lengkap.",
      items: [
        "Cort Earth 70 Solid Sitka Dreadnought",
        "Set Aksesoris Pro (Strap Kulit, Kabel, Capo, Pick)",
        "1 Set Senar Phosphor Bronze Cadangan",
        "Gratis Setup Action Fingerstyle & Packing Kayu",
      ],
      price: 2945000,
      comparePrice: 3370000,
      productIds: ["gitar-akustik-dreadnought", "paket-aksesoris-pro", "senar-elixir-nanoweb"],
    },
    {
      id: "bundle-elektrik-studio",
      tag: "Hemat Rp950.000",
      title: "Paket Elektrik Blues & Studio",
      description: "Kombinasi gitar klasik Strat sunburst dan ampli tweed 15W untuk nada clean hingga crunch hangat.",
      items: [
        "Vintera '60s Sunburst Stratocaster",
        "Blues Junior IV Vintage Tweed 15W",
        "Copper Drive Analog Overdrive Pedal",
        "Gratis Setup Intonasi, Senar Baru & Kabel Braided",
      ],
      price: 14930000,
      comparePrice: 15880000,
      productIds: ["gitar-strat-sunburst", "ampli-tweed-combo", "efek-overdrive-copper"],
    },
    {
      id: "bundle-upgrade-aksesoris",
      tag: "Hemat Rp135.000",
      title: "Paket Upgrade Tone & Perawatan",
      description: "Segarkan kembali performa gitar lama Anda dengan pedal overdrive analog, senar coated, dan strap kulit.",
      items: [
        "Copper Drive Analog Overdrive Pedal",
        "Set Aksesoris Gitaris Pro (Strap, Kabel, Capo)",
        "1 Set Senar Akustik/Elektrik Original",
      ],
      price: 1765000,
      comparePrice: 1900000,
      productIds: ["efek-overdrive-copper", "paket-aksesoris-pro", "senar-elixir-nanoweb"],
    },
  ];

  const state = {
    category: "semua",
    priceRange: "semua",
    sort: "featured",
    search: "",
    inStockOnly: false,
    wishlistOnly: false,
    cart: loadJSON(STORAGE_KEYS.CART, []),
    wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
    orders: loadJSON(STORAGE_KEYS.ORDERS, []),
    promoCode: loadJSON(STORAGE_KEYS.PROMO, ""),
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "light",
  };

  const els = {
    productGrid: document.getElementById("productGrid"),
    bundlesGrid: document.getElementById("bundlesGrid"),
    resultMeta: document.getElementById("resultMeta"),
    emptyState: document.getElementById("emptyState"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    categoryShortcuts: document.getElementById("categoryShortcuts"),
    categorySelect: document.getElementById("categorySelect"),
    priceSelect: document.getElementById("priceSelect"),
    sortSelect: document.getElementById("sortSelect"),
    inStockOnly: document.getElementById("inStockOnly"),
    wishlistOnly: document.getElementById("wishlistOnly"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    emptyResetBtn: document.getElementById("emptyResetBtn"),
    wishlistBadge: document.getElementById("wishlistBadge"),
    wishlistToggleBtn: document.getElementById("wishlistToggleBtn"),
    ordersBadge: document.getElementById("ordersBadge"),
    ordersHistoryBtn: document.getElementById("ordersHistoryBtn"),
    cartCount: document.getElementById("cartCount"),
    openCartBtn: document.getElementById("openCartBtn"),
    closeCartBtn: document.getElementById("closeCartBtn"),
    cartBackdrop: document.getElementById("cartBackdrop"),
    cartDrawer: document.getElementById("cartDrawer"),
    drawerItemCount: document.getElementById("drawerItemCount"),
    cartItemsContainer: document.getElementById("cartItemsContainer"),
    cartFooter: document.getElementById("cartFooter"),
    promoCodeInput: document.getElementById("promoCodeInput"),
    applyPromoBtn: document.getElementById("applyPromoBtn"),
    promoFeedback: document.getElementById("promoFeedback"),
    cartSubtotal: document.getElementById("cartSubtotal"),
    discountRow: document.getElementById("discountRow"),
    activePromoLabel: document.getElementById("activePromoLabel"),
    cartDiscount: document.getElementById("cartDiscount"),
    cartShipping: document.getElementById("cartShipping"),
    cartTotal: document.getElementById("cartTotal"),
    proceedCheckoutBtn: document.getElementById("proceedCheckoutBtn"),
    productModal: document.getElementById("productModal"),
    productModalContent: document.getElementById("productModalContent"),
    checkoutModal: document.getElementById("checkoutModal"),
    checkoutModalContent: document.getElementById("checkoutModalContent"),
    ordersModal: document.getElementById("ordersModal"),
    ordersModalContent: document.getElementById("ordersModalContent"),
    themeToggle: document.getElementById("themeToggle"),
    copyPromoBtn: document.getElementById("copyPromoBtn"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
    localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(state.promoCode));
  }

  function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      if (state.category !== "semua" && item.category !== state.category) return false;
      if (state.inStockOnly && item.stock <= 0) return false;
      if (state.wishlistOnly && !state.wishlist.includes(item.id)) return false;

      if (state.priceRange === "under-500" && item.price >= 500000) return false;
      if (state.priceRange === "500-3000" && (item.price < 500000 || item.price > 3000000)) return false;
      if (state.priceRange === "3000-7000" && (item.price <= 3000000 || item.price > 7000000)) return false;
      if (state.priceRange === "over-7000" && item.price <= 7000000) return false;

      if (query) {
        const haystack = `${item.name} ${item.brand} ${item.summary} ${CATEGORY_LABELS[item.category]}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (state.sort === "price-asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (state.sort === "price-desc") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (state.sort === "rating-desc") {
      sorted.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    }

    return sorted;
  }

  function syncFilterControls() {
    els.categorySelect.value = state.category;
    els.priceSelect.value = state.priceRange;
    els.sortSelect.value = state.sort;
    els.inStockOnly.checked = state.inStockOnly;
    els.wishlistOnly.checked = state.wishlistOnly;
    els.wishlistToggleBtn.classList.toggle("is-active", state.wishlistOnly);
    els.clearSearchBtn.hidden = !state.search;

    els.categoryShortcuts.querySelectorAll(".cat-card").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === state.category);
    });

    const hasFilter =
      state.category !== "semua" ||
      state.priceRange !== "semua" ||
      state.sort !== "featured" ||
      state.search.trim() !== "" ||
      state.inStockOnly ||
      state.wishlistOnly;
    els.resetFilterBtn.hidden = !hasFilter;
  }

  function renderCatalog() {
    syncFilterControls();
    const list = getFilteredProducts();
    els.resultMeta.textContent = `Menampilkan ${list.length} dari ${PRODUCTS.length} produk`;

    if (list.length === 0) {
      els.productGrid.innerHTML = "";
      els.emptyState.hidden = false;
      return;
    }

    els.emptyState.hidden = true;
    els.productGrid.innerHTML = list
      .map((item) => {
        const isLiked = state.wishlist.includes(item.id);
        const isOut = item.stock <= 0;
        const stockText = isOut
          ? "Stok habis"
          : item.stock <= 5
            ? `Sisa ${item.stock} unit`
            : `Tersedia (${item.stock})`;
        const stockClass = isOut ? "is-out" : item.stock <= 5 ? "is-low" : "";

        return `
          <article class="product-card" data-id="${item.id}">
            <div class="product-media" data-action="detail" data-id="${item.id}">
              <img src="${item.image}" alt="${escapeHTML(item.name)}" loading="lazy">
              <div class="card-badges">
                ${isOut ? '<span class="pill pill-sold">Habis</span>' : item.badge ? `<span class="pill pill-accent">${escapeHTML(item.badge)}</span>` : ""}
              </div>
              <button type="button" class="wish-btn ${isLiked ? "is-liked" : ""}" data-action="wishlist" data-id="${item.id}" aria-label="Simpan ${escapeHTML(item.name)} ke favorit">
                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </button>
            </div>
            <div class="product-body">
              <div class="product-meta-top">
                <span class="product-brand">${escapeHTML(item.brand)}</span>
                <span class="product-rating">★ ${item.rating.toFixed(1)} (${item.reviews})</span>
              </div>
              <h3 class="product-title" data-action="detail" data-id="${item.id}">${escapeHTML(item.name)}</h3>
              <p class="product-spec-snippet">${escapeHTML(item.summary)}</p>
              <div class="product-footer">
                <div class="price-block">
                  <div>
                    <span class="price-now">${formatRupiah(item.price)}</span>
                    ${item.originalPrice ? `<span class="price-old">${formatRupiah(item.originalPrice)}</span>` : ""}
                  </div>
                  <span class="stock-label ${stockClass}">${stockText}</span>
                </div>
                <div class="card-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-action="add-cart" data-id="${item.id}" ${isOut ? "disabled" : ""}>
                    ${isOut ? "Stok Kosong" : "+ Keranjang"}
                  </button>
                  <button type="button" class="btn btn-outline btn-sm" data-action="detail" data-id="${item.id}">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderBundles() {
    els.bundlesGrid.innerHTML = BUNDLES.map(
      (bundle) => `
      <article class="bundle-card">
        <span class="bundle-tag">${escapeHTML(bundle.tag)}</span>
        <h3>${escapeHTML(bundle.title)}</h3>
        <p>${escapeHTML(bundle.description)}</p>
        <ul class="bundle-items">
          ${bundle.items.map((line) => `<li>${escapeHTML(line)}</li>`).join("")}
        </ul>
        <div class="bundle-bottom">
          <div class="bundle-price">
            <strong>${formatRupiah(bundle.price)}</strong>
            <small>${formatRupiah(bundle.comparePrice)}</small>
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-bundle-id="${bundle.id}">
            + Ambil Paket
          </button>
        </div>
      </article>
    `,
    ).join("");
  }

  function renderBadges() {
    const wishCount = state.wishlist.length;
    els.wishlistBadge.textContent = wishCount;
    els.wishlistBadge.hidden = wishCount === 0;

    const orderCount = state.orders.length;
    els.ordersBadge.textContent = orderCount;
    els.ordersBadge.hidden = orderCount === 0;
  }

  function addToCart(productId, variant, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || product.stock <= 0) {
      showToast("Maaf, stok produk sedang habis.");
      return false;
    }

    const chosenVariant = variant || product.variants[0];
    const existing = state.cart.find((item) => item.id === productId && item.variant === chosenVariant);

    if (existing) {
      if (existing.qty + qty > product.stock) {
        showToast(`Maksimal stok tersedia untuk produk ini adalah ${product.stock} unit.`);
        return false;
      }
      existing.qty += qty;
    } else {
      state.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        variant: chosenVariant,
        qty: Math.min(qty, product.stock),
      });
    }

    saveState();
    renderCart();
    showToast(`${product.name} ditambahkan ke keranjang`);
    return true;
  }

  function addBundleToCart(bundleId) {
    const bundle = BUNDLES.find((b) => b.id === bundleId);
    if (!bundle) return;

    let addedAny = false;
    bundle.productIds.forEach((pid) => {
      const product = PRODUCTS.find((p) => p.id === pid);
      if (product && product.stock > 0) {
        addToCart(product.id, product.variants[0], 1);
        addedAny = true;
      }
    });

    if (addedAny) {
      openCartDrawer();
      showToast(`Item dalam ${bundle.title} masuk ke keranjang!`);
    }
  }

  function calculateTotals(shippingMethod = "kargo") {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let discount = 0;
    let promoNote = "";

    const promo = PROMO_CODES[state.promoCode];
    if (promo && subtotal > 0) {
      if (promo.type === "percent") {
        discount = Math.min(Math.round(subtotal * promo.value), promo.maxDiscount);
        promoNote = promo.code;
      } else if (promo.type === "fixed") {
        if (subtotal >= promo.minSubtotal) {
          discount = promo.value;
          promoNote = promo.code;
        }
      }
    }

    const hasHeavyGear = state.cart.some((cartItem) => {
      const p = PRODUCTS.find((prod) => prod.id === cartItem.id);
      return p && p.category !== "aksesoris";
    });

    let shipping = 0;
    if (subtotal > 0) {
      if (shippingMethod === "toko") {
        shipping = 0;
      } else if (subtotal >= 5000000) {
        shipping = 0; // Gratis ongkir packing kayu untuk belanja >= Rp5 jt
      } else {
        shipping = hasHeavyGear ? 85000 : 22000;
      }
    }

    const total = Math.max(0, subtotal - discount + shipping);
    return { subtotal, discount, promoNote, shipping, total, hasHeavyGear };
  }

  function renderCart() {
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    els.cartCount.textContent = totalQty;
    els.drawerItemCount.textContent = `${totalQty} item`;

    if (state.cart.length === 0) {
      els.cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <strong>Keranjang masih kosong</strong>
          <p>Pilih gitar, amplifier, atau senar favorit Anda dari katalog untuk mulai berbelanja.</p>
        </div>
      `;
      els.cartFooter.hidden = true;
      return;
    }

    els.cartFooter.hidden = false;
    els.promoCodeInput.value = state.promoCode;

    els.cartItemsContainer.innerHTML = state.cart
      .map(
        (item, index) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${escapeHTML(item.name)}">
          <div class="cart-item-info">
            <div class="cart-item-top">
              <strong>${escapeHTML(item.name)}</strong>
              <button type="button" class="remove-item-btn" data-cart-remove="${index}" aria-label="Hapus item">Hapus</button>
            </div>
            <span class="cart-item-variant">Varian: ${escapeHTML(item.variant)}</span>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-cart-dec="${index}" aria-label="Kurangi jumlah">-</button>
                <span>${item.qty}</span>
                <button type="button" data-cart-inc="${index}" aria-label="Tambah jumlah">+</button>
              </div>
              <span class="cart-item-price">${formatRupiah(item.price * item.qty)}</span>
            </div>
          </div>
        </div>
      `,
      )
      .join("");

    const summary = calculateTotals();
    els.cartSubtotal.textContent = formatRupiah(summary.subtotal);
    els.cartShipping.textContent = summary.shipping === 0 ? "Gratis (Packing Kayu)" : formatRupiah(summary.shipping);
    els.cartTotal.textContent = formatRupiah(summary.total);

    if (summary.discount > 0) {
      els.discountRow.hidden = false;
      els.activePromoLabel.textContent = summary.promoNote;
      els.cartDiscount.textContent = `-${formatRupiah(summary.discount)}`;
    } else {
      els.discountRow.hidden = true;
    }
  }

  function applyPromoCode() {
    const code = els.promoCodeInput.value.trim().toUpperCase();
    if (!code) {
      state.promoCode = "";
      saveState();
      els.promoFeedback.hidden = true;
      renderCart();
      return;
    }

    const promo = PROMO_CODES[code];
    if (!promo) {
      els.promoFeedback.hidden = false;
      els.promoFeedback.className = "promo-feedback is-error";
      els.promoFeedback.textContent = "Kode promo tidak valid. Coba SENAR10 atau LUTHIER100.";
      return;
    }

    const { subtotal } = calculateTotals();
    if (promo.minSubtotal && subtotal < promo.minSubtotal) {
      els.promoFeedback.hidden = false;
      els.promoFeedback.className = "promo-feedback is-error";
      els.promoFeedback.textContent = `Minimal belanja ${formatRupiah(promo.minSubtotal)} untuk kode ${code}.`;
      return;
    }

    state.promoCode = code;
    saveState();
    els.promoFeedback.hidden = false;
    els.promoFeedback.className = "promo-feedback";
    els.promoFeedback.textContent = `Kode ${code} aktif: ${promo.label}`;
    renderCart();
  }

  function openCartDrawer() {
    els.cartBackdrop.hidden = false;
    els.cartDrawer.classList.add("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    els.cartBackdrop.hidden = true;
    els.cartDrawer.classList.remove("is-open");
    els.cartDrawer.setAttribute("aria-hidden", "true");
  }

  function openProductModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    let selectedVariant = product.variants[0];
    const isOut = product.stock <= 0;
    const isLiked = state.wishlist.includes(product.id);

    els.productModalContent.innerHTML = `
      <div class="modal-head">
        <h3 id="modalProductTitle">${escapeHTML(CATEGORY_LABELS[product.category])} • ${escapeHTML(product.sku)}</h3>
        <button type="button" class="close-btn" data-close-modal="product" aria-label="Tutup">&times;</button>
      </div>
      <div class="modal-product-body">
        <div class="modal-product-img">
          <img src="${product.image}" alt="${escapeHTML(product.name)}">
        </div>
        <div class="modal-product-info">
          <span class="product-brand">${escapeHTML(product.brand)}</span>
          <h2>${escapeHTML(product.name)}</h2>
          <div style="display:flex;align-items:center;gap:0.8rem;margin-bottom:0.8rem;font-size:0.86rem;">
            <span class="product-rating">★ ${product.rating.toFixed(1)} (${product.reviews} ulasan)</span>
            <span class="stock-label ${isOut ? "is-out" : product.stock <= 5 ? "is-low" : ""}">
              ${isOut ? "Stok Habis" : `Ready ${product.stock} unit`}
            </span>
          </div>
          <div style="margin-bottom:0.8rem;">
            <strong class="price-now" style="font-size:1.35rem;">${formatRupiah(product.price)}</strong>
            ${product.originalPrice ? `<span class="price-old">${formatRupiah(product.originalPrice)}</span>` : ""}
          </div>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin:0;">${escapeHTML(product.summary)}</p>

          <div class="variant-group">
            <label>Pilih Varian / Finishing</label>
            <div class="variant-pills" id="modalVariantPills">
              ${product.variants
                .map(
                  (v, idx) =>
                    `<button type="button" class="variant-pill ${idx === 0 ? "is-selected" : ""}" data-variant="${escapeHTML(v)}">${escapeHTML(v)}</button>`,
                )
                .join("")}
            </div>
          </div>

          <table class="specs-table">
            <tbody>
              ${Object.entries(product.specs)
                .map(
                  ([key, val]) => `
                <tr>
                  <td>${escapeHTML(key)}</td>
                  <td><strong>${escapeHTML(val)}</strong></td>
                </tr>
              `,
                )
                .join("")}
            </tbody>
          </table>

          <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="modalAddCartBtn" ${isOut ? "disabled" : ""}>
              ${isOut ? "Stok Kosong" : "+ Tambah ke Keranjang"}
            </button>
            <button type="button" class="btn btn-outline" id="modalWishBtn">
              ${isLiked ? "♥ Tersimpan di Favorit" : "♡ Simpan Favorit"}
            </button>
          </div>
        </div>
      </div>
    `;

    const variantContainer = document.getElementById("modalVariantPills");
    variantContainer.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-variant]");
      if (!btn) return;
      selectedVariant = btn.dataset.variant;
      variantContainer.querySelectorAll(".variant-pill").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
    });

    document.getElementById("modalAddCartBtn").addEventListener("click", () => {
      if (addToCart(product.id, selectedVariant, 1)) {
        els.productModal.close();
        openCartDrawer();
      }
    });

    document.getElementById("modalWishBtn").addEventListener("click", (e) => {
      toggleWishlist(product.id);
      const likedNow = state.wishlist.includes(product.id);
      e.currentTarget.textContent = likedNow ? "♥ Tersimpan di Favorit" : "♡ Simpan Favorit";
    });

    els.productModal.showModal();
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    closeCartDrawer();

    const renderCheckoutForm = (shippingMethod = "kargo") => {
      const summary = calculateTotals(shippingMethod);
      els.checkoutModalContent.innerHTML = `
        <div class="modal-head">
          <h3 id="checkoutTitle">Checkout &amp; Permintaan Setup Luthier</h3>
          <button type="button" class="close-btn" data-close-modal="checkout" aria-label="Tutup">&times;</button>
        </div>
        <form id="checkoutForm" class="checkout-body">
          <div class="form-grid">
            <div class="form-field">
              <label for="custName">Nama Lengkap *</label>
              <input id="custName" name="name" type="text" required placeholder="Contoh: Raka Mahendra">
            </div>
            <div class="form-field">
              <label for="custPhone">Nomor WhatsApp *</label>
              <input id="custPhone" name="phone" type="tel" required placeholder="0812xxxxxxxx">
            </div>
            <div class="form-field full">
              <label for="custAddress">Alamat Pengiriman Lengkap *</label>
              <textarea id="custAddress" name="address" rows="2" required placeholder="Nama jalan, nomor rumah, kecamatan, kota, kode pos"></textarea>
            </div>
            <div class="form-field">
              <label for="shippingMethod">Metode Pengiriman</label>
              <select id="shippingMethod" name="shipping">
                <option value="kargo" ${shippingMethod === "kargo" ? "selected" : ""}>Kargo Packing Kayu (JNE/SiCepat)</option>
                <option value="toko" ${shippingMethod === "toko" ? "selected" : ""}>Ambil Langsung di Showroom Jogja (Gratis)</option>
              </select>
            </div>
            <div class="form-field">
              <label for="paymentMethod">Metode Pembayaran</label>
              <select id="paymentMethod" name="payment">
                <option value="QRIS">QRIS Instant</option>
                <option value="BCA VA">Transfer / VA BCA</option>
                <option value="Mandiri VA">Transfer / VA Mandiri</option>
                <option value="COD Showroom">Bayar di Showroom</option>
              </select>
            </div>
            <div class="form-field full">
              <label for="luthierNote">Catatan untuk Luthier (Opsional)</label>
              <input id="luthierNote" name="note" type="text" placeholder="Contoh: Setting action rendah buat fingerstyle / pasang senar .010">
            </div>
          </div>

          <div class="checkout-summary-box">
            <h4>Ringkasan Pesanan</h4>
            <div class="mini-items">
              ${state.cart
                .map(
                  (item) => `
                <div class="mini-item">
                  <span>${item.qty}x ${escapeHTML(item.name)} <small>(${escapeHTML(item.variant)})</small></span>
                  <strong>${formatRupiah(item.price * item.qty)}</strong>
                </div>
              `,
                )
                .join("")}
            </div>
            <div class="cart-summary-rows" style="margin-bottom:1rem;">
              <div class="summary-row"><span>Subtotal</span><span>${formatRupiah(summary.subtotal)}</span></div>
              ${
                summary.discount > 0
                  ? `<div class="summary-row discount"><span>Diskon (${summary.promoNote})</span><span>-${formatRupiah(summary.discount)}</span></div>`
                  : ""
              }
              <div class="summary-row"><span>Ongkos Kirim</span><span>${summary.shipping === 0 ? "Gratis" : formatRupiah(summary.shipping)}</span></div>
              <div class="summary-row total"><span>Total Bayar</span><strong>${formatRupiah(summary.total)}</strong></div>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Buat Pesanan Sekarang</button>
          </div>
        </form>
      `;

      const shippingSelect = document.getElementById("shippingMethod");
      shippingSelect.addEventListener("change", (e) => {
        const formEl = document.getElementById("checkoutForm");
        const snapshot = new FormData(formEl);
        renderCheckoutForm(e.target.value);
        // Restore filled fields
        ["custName", "custPhone", "custAddress", "paymentMethod", "luthierNote"].forEach((id) => {
          const el = document.getElementById(id);
          if (el && snapshot.get(el.name)) el.value = snapshot.get(el.name);
        });
      });

      document.getElementById("checkoutForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const finalSummary = calculateTotals(fd.get("shipping"));
        const orderId = `SK-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;

        const orderRecord = {
          id: orderId,
          createdAt: new Date().toLocaleString("id-ID", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
          customer: {
            name: fd.get("name"),
            phone: fd.get("phone"),
            address: fd.get("address"),
            shipping: fd.get("shipping") === "toko" ? "Ambil di Showroom Jogja" : "Kargo Packing Kayu",
            payment: fd.get("payment"),
            note: fd.get("note") || "-",
          },
          items: state.cart.map((c) => ({ ...c })),
          ...finalSummary,
        };

        state.orders.unshift(orderRecord);
        state.cart = [];
        state.promoCode = "";
        saveState();
        renderCart();
        renderBadges();
        renderOrderReceipt(orderRecord);
      });
    };

    renderCheckoutForm("kargo");
    els.checkoutModal.showModal();
  }

  function renderOrderReceipt(order) {
    const waText = encodeURIComponent(
      `Halo Senar & Kayu! Saya baru membuat pesanan ${order.id} a.n. ${order.customer.name} total ${formatRupiah(order.total)}. Catatan luthier: ${order.customer.note}`,
    );

    els.checkoutModalContent.innerHTML = `
      <div class="modal-head">
        <h3 id="checkoutTitle">Pesanan Berhasil Dibuat</h3>
        <button type="button" class="close-btn" data-close-modal="checkout" aria-label="Tutup">&times;</button>
      </div>
      <div class="receipt-box">
        <div class="receipt-check">✓</div>
        <span class="receipt-code">${escapeHTML(order.id)}</span>
        <h2 style="font-family:var(--font-serif);margin:0 0 0.4rem;">Terima Kasih, ${escapeHTML(order.customer.name)}!</h2>
        <p style="color:var(--ink-muted);margin:0 0 1.2rem;">
          Pesanan Anda tercatat. Tim luthier kami siap mengecek setup instrumen sebelum pengiriman.
        </p>
        <div class="receipt-details">
          <div><strong>Waktu:</strong> ${escapeHTML(order.createdAt)}</div>
          <div><strong>Pengiriman:</strong> ${escapeHTML(order.customer.shipping)}</div>
          <div><strong>Pembayaran:</strong> ${escapeHTML(order.customer.payment)}</div>
          <div><strong>Catatan Luthier:</strong> ${escapeHTML(order.customer.note)}</div>
          <hr style="border:0;border-top:1px solid var(--border);margin:0.75rem 0;">
          ${order.items
            .map(
              (item) =>
                `<div class="mini-item"><span>${item.qty}x ${escapeHTML(item.name)} (${escapeHTML(item.variant)})</span><strong>${formatRupiah(item.price * item.qty)}</strong></div>`,
            )
            .join("")}
          <div class="mini-item" style="margin-top:0.65rem;padding-top:0.65rem;border-top:1px solid var(--border);font-size:0.96rem;">
            <strong>Total Pembayaran</strong>
            <strong>${formatRupiah(order.total)}</strong>
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:0.75rem;flex-wrap:wrap;">
          <a href="https://wa.me/6281234567890?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
            Konfirmasi via WhatsApp
          </a>
          <button type="button" class="btn btn-outline" data-close-modal="checkout">Lanjut Belanja</button>
        </div>
      </div>
    `;
  }

  function openOrdersModal() {
    els.ordersModalContent.innerHTML = `
      <div class="modal-head">
        <h3 id="ordersTitle">Riwayat Pesanan (${state.orders.length})</h3>
        <button type="button" class="close-btn" data-close-modal="orders" aria-label="Tutup">&times;</button>
      </div>
      <div class="orders-body">
        ${
          state.orders.length === 0
            ? '<p style="text-align:center;color:var(--ink-muted);padding:2rem 0;">Belum ada pesanan yang tercatat di browser ini.</p>'
            : state.orders
                .map(
                  (o) => `
              <article class="order-history-card">
                <div class="order-history-head">
                  <strong>${escapeHTML(o.id)}</strong>
                  <span style="font-size:0.82rem;color:var(--ink-muted);">${escapeHTML(o.createdAt)}</span>
                </div>
                <div style="font-size:0.85rem;margin-bottom:0.45rem;">
                  ${escapeHTML(o.customer.name)} • ${escapeHTML(o.customer.shipping)} • ${escapeHTML(o.customer.payment)}
                </div>
                <div style="font-size:0.83rem;color:var(--ink-muted);margin-bottom:0.5rem;">
                  ${o.items.map((i) => `${i.qty}x ${escapeHTML(i.name)}`).join(", ")}
                </div>
                <div style="font-family:var(--font-mono);font-weight:700;">Total: ${formatRupiah(o.total)}</div>
              </article>
            `,
                )
                .join("")
        }
      </div>
    `;
    els.ordersModal.showModal();
  }

  function toggleWishlist(productId) {
    const idx = state.wishlist.indexOf(productId);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast("Dihapus dari daftar favorit");
    } else {
      state.wishlist.push(productId);
      showToast("Disimpan ke daftar favorit");
    }
    saveState();
    renderBadges();
    renderCatalog();
  }

  function resetAllFilters() {
    state.category = "semua";
    state.priceRange = "semua";
    state.sort = "featured";
    state.search = "";
    state.inStockOnly = false;
    state.wishlistOnly = false;
    els.searchInput.value = "";
    renderCatalog();
  }

  // Event Listeners
  els.categoryShortcuts.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderCatalog();
  });

  els.categorySelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    renderCatalog();
  });

  els.priceSelect.addEventListener("change", (e) => {
    state.priceRange = e.target.value;
    renderCatalog();
  });

  els.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });

  els.inStockOnly.addEventListener("change", (e) => {
    state.inStockOnly = e.target.checked;
    renderCatalog();
  });

  els.wishlistOnly.addEventListener("change", (e) => {
    state.wishlistOnly = e.target.checked;
    renderCatalog();
  });

  els.wishlistToggleBtn.addEventListener("click", () => {
    state.wishlistOnly = !state.wishlistOnly;
    renderCatalog();
    document.getElementById("katalog").scrollIntoView({ behavior: "smooth" });
  });

  els.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  els.clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    renderCatalog();
  });

  els.resetFilterBtn.addEventListener("click", resetAllFilters);
  els.emptyResetBtn.addEventListener("click", resetAllFilters);

  els.productGrid.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;
    const { action, id } = target.dataset;
    if (action === "detail") openProductModal(id);
    if (action === "add-cart") addToCart(id);
    if (action === "wishlist") toggleWishlist(id);
  });

  els.bundlesGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bundle-id]");
    if (!btn) return;
    addBundleToCart(btn.dataset.bundleId);
  });

  els.openCartBtn.addEventListener("click", openCartDrawer);
  els.closeCartBtn.addEventListener("click", closeCartDrawer);
  els.cartBackdrop.addEventListener("click", closeCartDrawer);

  els.cartItemsContainer.addEventListener("click", (e) => {
    const decBtn = e.target.closest("[data-cart-dec]");
    const incBtn = e.target.closest("[data-cart-inc]");
    const remBtn = e.target.closest("[data-cart-remove]");

    if (decBtn) {
      const idx = Number(decBtn.dataset.cartDec);
      if (state.cart[idx].qty > 1) {
        state.cart[idx].qty -= 1;
      } else {
        state.cart.splice(idx, 1);
      }
      saveState();
      renderCart();
    } else if (incBtn) {
      const idx = Number(incBtn.dataset.cartInc);
      const item = state.cart[idx];
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (product && item.qty < product.stock) {
        item.qty += 1;
        saveState();
        renderCart();
      } else {
        showToast("Jumlah sudah mencapai batas stok tersedia.");
      }
    } else if (remBtn) {
      const idx = Number(remBtn.dataset.cartRemove);
      state.cart.splice(idx, 1);
      saveState();
      renderCart();
    }
  });

  els.applyPromoBtn.addEventListener("click", applyPromoCode);
  els.promoCodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applyPromoCode();
    }
  });

  els.proceedCheckoutBtn.addEventListener("click", openCheckoutModal);
  els.ordersHistoryBtn.addEventListener("click", openOrdersModal);

  document.addEventListener("click", (e) => {
    const closeTarget = e.target.closest("[data-close-modal]");
    if (!closeTarget) return;
    const which = closeTarget.dataset.closeModal;
    if (which === "product") els.productModal.close();
    if (which === "checkout") els.checkoutModal.close();
    if (which === "orders") els.ordersModal.close();
  });

  [els.productModal, els.checkoutModal, els.ordersModal].forEach((dialog) => {
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  });

  els.themeToggle.addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  els.copyPromoBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("SENAR10");
      showToast("Kode promo SENAR10 disalin!");
    } catch {
      showToast("Gunakan kode promo: SENAR10");
    }
  });

  // Initialize
  applyTheme(state.theme);
  renderBadges();
  renderCatalog();
  renderBundles();
  renderCart();
})();
