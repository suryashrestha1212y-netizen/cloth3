(() => {
  'use strict';

  const CATALOG = {
    source: 'https://nike-makknzjs.myshopify.com/pages/runway',
    looks: [
      {
        name: 'The City Edit',
        description: 'A charcoal knit and easy denim.',
        image: '/src/assets/images/look-1.webp',
        products: ['tatum-5-orbit-copy', 'tshirt-city-edit', 'sweatshirt-city-edit'],
      },
      {
        name: 'Gallery Opening',
        description: 'A clean white tee and relaxed denim.',
        image: '/src/assets/images/look-2.webp',
        products: ['tatum-5-orbit', 'hoodie-black-gallery-opening', 'tshirt-gallery-opening'],
      },
      {
        name: 'Gallery Opening',
        description: 'Olive knitwear. A grounded palette.',
        image: '/src/assets/images/look-3.webp',
        products: ['sweatshirt-plus', 'tatum-5-orbit', 'tshirt-gallery-opening-2'],
      },
      {
        name: 'Studio Day',
        description: 'Black, white and laid-back denim.',
        image: '/src/assets/images/look-4.webp',
        products: ['hoodie-black', 'tatum-5-orbit-copy', 'tshirt-studio-day-1'],
      },
      {
        name: 'Studio Day',
        description: 'Burgundy layers. A tailored perspective.',
        image: '/src/assets/images/look-5.webp',
        products: ['sweatshirt', 'tatum-5-orbit', 'tshirt-studio-day-2'],
      },
      {
        name: 'Studio Day',
        description: 'A grey crew and your favourite denim.',
        image: '/src/assets/images/look-6.webp',
        products: ['hoodie', 'air-jordan-12-retro-copy', 'tshirt'],
      },
    ],
    items: [
      {
        id: 'tatum-5-orbit-copy',
        name: 'Air Jordan 12 Retro',
        type: 'From the original lookbook',
        price: 149.0,
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp',
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015167025457, a: true, o: ['40'] },
          { id: 57015167058225, a: true, o: ['41'] },
          { id: 57015167090993, a: true, o: ['42'] },
          { id: 57015167123761, a: true, o: ['43'] },
          { id: 57015167156529, a: true, o: ['44'] },
          { id: 57015167189297, a: true, o: ['45'] },
          { id: 57015167222065, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit-copy',
      },
      {
        id: 'tshirt-city-edit',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Black_Thorn-Graphic_Metal_Hoodie_1054c9d4.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582091, a: true, o: ['S'] },
          { id: 56835911582092, a: true, o: ['L'] },
          { id: 56835911582093, a: true, o: ['M'] },
          { id: 56835911582094, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'tshirt-gallery-opening',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Washed_Charcoal_Wide-Leg_Jeans_3ac0f955.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582191, a: true, o: ['S'] },
          { id: 56835911582192, a: true, o: ['L'] },
          { id: 56835911582193, a: true, o: ['M'] },
          { id: 56835911582194, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'tshirt-gallery-opening-2',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Olive_Cargo_Pants_with_Embroidered_Emblem_bfe6d139.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582291, a: true, o: ['S'] },
          { id: 56835911582292, a: true, o: ['L'] },
          { id: 56835911582293, a: true, o: ['M'] },
          { id: 56835911582294, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'tshirt-studio-day-1',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Light_Blue_Baggy_Denim_Jeans__1__aaaea000.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582391, a: true, o: ['S'] },
          { id: 56835911582392, a: true, o: ['L'] },
          { id: 56835911582393, a: true, o: ['M'] },
          { id: 56835911582394, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'tshirt-studio-day-2',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Charcoal_Washed_Wide-Leg_Jeans_6eb3e708.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582491, a: true, o: ['S'] },
          { id: 56835911582492, a: true, o: ['L'] },
          { id: 56835911582493, a: true, o: ['M'] },
          { id: 56835911582494, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'tshirt',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Light-Wash_Wide-Leg_Denim_Jeans__1__6d21cde6.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835911582001, a: true, o: ['S'] },
          { id: 56835911614769, a: true, o: ['L'] },
          { id: 56835911647537, a: true, o: ['M'] },
          { id: 56835911680305, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tshirt',
      },
      {
        id: 'sweatshirt-city-edit',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Black_Cargo_Jeans_with_Chain_Detail_9d96cc75.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835806396791, a: true, o: ['S'] },
          { id: 56835806396792, a: true, o: ['L'] },
          { id: 56835806396793, a: true, o: ['M'] },
          { id: 56835806396794, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
      },
      {
        id: 'sweatshirt',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Chocolate_Brown_Oversized_Crewneck_Sweatshirt_fc075cbb.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56835806396721, a: true, o: ['S'] },
          { id: 56835806429489, a: true, o: ['L'] },
          { id: 56835806462257, a: true, o: ['M'] },
          { id: 56835806495025, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt',
      },
      {
        id: 'tatum-5-orbit',
        name: 'Tatum 5 Orbit',
        type: 'From the original lookbook',
        price: 149.0,
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp',
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015166730545, a: true, o: ['40'] },
          { id: 57015166763313, a: true, o: ['41'] },
          { id: 57015166796081, a: true, o: ['42'] },
          { id: 57015166828849, a: true, o: ['43'] },
          { id: 57015166861617, a: true, o: ['44'] },
          { id: 57015166894385, a: true, o: ['45'] },
          { id: 57015166927153, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/tatum-5-orbit',
      },
      {
        id: 'hoodie-black-gallery-opening',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Black_Tribal_Flame_Track_Jacket_b177251f.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836251681091, a: true, o: ['S'] },
          { id: 56836251681092, a: true, o: ['L'] },
          { id: 56836251681093, a: true, o: ['M'] },
          { id: 56836251681094, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
      },
      {
        id: 'hoodie-black',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Black_Oversized_T-Shirt_on_White_193649d0.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836251681073, a: true, o: ['S'] },
          { id: 56836251713841, a: true, o: ['L'] },
          { id: 56836251746609, a: true, o: ['M'] },
          { id: 56836251779377, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie-black',
      },
      {
        id: 'sweatshirt-plus',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Dark_Navy_Star_Emblem_T-Shirt_067f59c1.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836143743281, a: true, o: ['S'] },
          { id: 56836143776049, a: true, o: ['L'] },
          { id: 56836143808817, a: true, o: ['M'] },
          { id: 56836143841585, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/sweatshirt-plus',
      },
      {
        id: 'hoodie',
        name: '',
        type: 'From the original lookbook',
        price: 199.0,
        image: '/assets/aistudio/Ash_Gray_Oversized_Crewneck_Sweatshirt_821735df.png',
        sizes: ['S', 'L', 'M', 'XL'],
        variants: [
          { id: 56836002185521, a: true, o: ['S'] },
          { id: 56836002218289, a: true, o: ['L'] },
          { id: 56836002251057, a: true, o: ['M'] },
          { id: 56836002283825, a: true, o: ['XL'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/hoodie',
      },
      {
        id: 'air-jordan-12-retro-copy',
        name: 'Luka 5',
        type: 'From the original lookbook',
        price: 149.0,
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp',
        sizes: ['40', '41', '42', '43', '44', '45', '46'],
        variants: [
          { id: 57015176364337, a: true, o: ['40'] },
          { id: 57015176397105, a: true, o: ['41'] },
          { id: 57015176429873, a: true, o: ['42'] },
          { id: 57015176462641, a: true, o: ['43'] },
          { id: 57015176495409, a: true, o: ['44'] },
          { id: 57015176528177, a: true, o: ['45'] },
          { id: 57015176560945, a: true, o: ['46'] },
        ],
        url: 'https://nike-makknzjs.myshopify.com/products/air-jordan-12-retro-copy',
      },
    ],
  };

  const BAG_KEY = 'runway-styling-bag-v3';
  const moneyFmt = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  });

  /** @param {number} n @param {number} lo @param {number} hi */
  function clamp(n, lo, hi) {
    return Math.min(hi, Math.max(lo, n));
  }

  /** @param {number} a @param {number} m */
  function mod(a, m) {
    return ((a % m) + m) % m;
  }

  /** @param {number} phi */
  function wrapPi(phi) {
    let p = mod(phi, Math.PI * 2);
    if (p > Math.PI) p -= Math.PI * 2;
    return p;
  }

  /** @param {HTMLImageElement} img */
  function decodeImage(img) {
    if (!img) return;
    if (img.classList.contains('is-decoded')) return;
    if (typeof img.decode === 'function') {
      img
        .decode()
        .then(() => img.classList.add('is-decoded'))
        .catch(() => {
          if (img.naturalWidth > 0) {
            img.classList.add('is-decoded');
          } else {
            img.addEventListener('load', () => img.classList.add('is-decoded'), { once: true });
          }
        });
    } else if (img.complete && img.naturalWidth > 0) {
      img.classList.add('is-decoded');
    } else {
      img.addEventListener('load', () => img.classList.add('is-decoded'), { once: true });
    }
  }

  /* ---------- Styling Bag ---------- */
  const SHOE_PRODUCT_IDS = new Set([
    'tatum-5-orbit-copy',
    'tatum-5-orbit',
    'air-jordan-12-retro-copy',
  ]);

  function isShoeItem(item) {
    if (!item) return false;
    if (SHOE_PRODUCT_IDS.has(item.id)) return true;
    if (Array.isArray(item.sizes) && item.sizes.length > 0 && item.sizes.every((s) => /^(3\d|4\d|50)$/.test(String(s)))) {
      return true;
    }
    return /jordan|tatum|luka|shoe|sneaker/i.test(String(item.name || ''));
  }

  let validatedCatalog = null;
  /** @type {Map<number, { item: any, variant: any }>} */
  let variantIndex = new Map();

  function getCatalog() {
    if (validatedCatalog) return validatedCatalog;
    if (!CATALOG || !Array.isArray(CATALOG.items)) {
      throw new Error('The product list could not load.');
    }
    const map = new Map();
    const activeItems = [];
    for (const item of CATALOG.items) {
      if (
        !item ||
        typeof item.id !== 'string' ||
        typeof item.name !== 'string' ||
        !Number.isFinite(item.price) ||
        item.price < 0 ||
        !Array.isArray(item.variants)
      ) {
        throw new Error('The product list is unavailable.');
      }
      for (const v of item.variants) {
        if (
          !v ||
          !Number.isSafeInteger(v.id) ||
          typeof v.a !== 'boolean' ||
          !Array.isArray(v.o) ||
          !v.o.every((/** @type {unknown} */ s) => typeof s === 'string')
        ) {
          throw new Error('The product list is unavailable.');
        }
      }
      if (isShoeItem(item)) continue;
      activeItems.push(item);
      for (const v of item.variants) {
        map.set(v.id, { item, variant: v });
      }
    }
    const excludedIds = new Set(CATALOG.items.filter(isShoeItem).map((i) => i.id));
    const activeLooks = Array.isArray(CATALOG.looks)
      ? CATALOG.looks.map((look) => ({
          ...look,
          products: Array.isArray(look.products)
            ? look.products.filter((pid) => !excludedIds.has(pid))
            : [],
        }))
      : [];
    validatedCatalog = { source: CATALOG.source, looks: activeLooks, items: activeItems };
    variantIndex = map;
    return validatedCatalog;
  }

  /** @returns {Array<{id: number, quantity: number}>} */
  function loadBag() {
    try {
      getCatalog();
      const raw = window.localStorage.getItem(BAG_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      const out = [];
      for (const entry of parsed) {
        if (
          entry &&
          Number.isSafeInteger(entry.id) &&
          Number.isSafeInteger(entry.quantity) &&
          entry.quantity >= 1 &&
          entry.quantity <= 20 &&
          variantIndex.has(entry.id)
        ) {
          out.push({ id: entry.id, quantity: entry.quantity });
          if (out.length >= 50) break;
        }
      }
      return out;
    } catch {
      return [];
    }
  }

  /** @param {Array<{id: number, quantity: number}>} entries */
  function saveBag(entries) {
    try {
      window.localStorage.setItem(BAG_KEY, JSON.stringify(entries));
    } catch {
      // ignore storage errors
    }
  }

  function updateCartCounts() {
    const entries = loadBag();
    const total = entries.reduce((sum, e) => sum + e.quantity, 0);
    document.querySelectorAll('[data-cart-count]').forEach((el) => {
      el.textContent = String(total);
    });
  }

  let toastTimer = null;
  /** @param {string} msg */
  function showToast(msg) {
    const status = document.getElementById('bag-status');
    if (!status) return;
    status.textContent = msg;
    status.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      status.classList.remove('is-on');
    }, 2500);
  }

  function renderBag() {
    const itemsEl = document.getElementById('bag-items');
    const totalEl = document.getElementById('bag-total');
    const exportBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById('export-bag'));
    if (!itemsEl || !totalEl || !exportBtn) return;

    getCatalog();
    const entries = loadBag();
    itemsEl.innerHTML = '';

    if (entries.length === 0) {
      const emptyP = document.createElement('p');
      emptyP.className = 'bag-note';
      emptyP.textContent = 'Your styling bag is empty. Choose a size beside a piece to save it.';
      itemsEl.appendChild(emptyP);
      totalEl.textContent = '';
      exportBtn.disabled = true;
      updateCartCounts();
      return;
    }

    let subtotal = 0;

    for (const entry of entries) {
      const match = variantIndex.get(entry.id);
      if (!match) continue;
      const { item, variant } = match;
      const parsedUrl = new URL(item.url);
      if (parsedUrl.hostname !== 'nike-makknzjs.myshopify.com') {
        throw new Error('Invalid product URL.');
      }

      subtotal += item.price * entry.quantity;

      const row = document.createElement('div');
      row.className = 'bag-row';

      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.name || '';
      img.width = 60;
      img.height = 80;
      img.loading = 'lazy';

      const details = document.createElement('div');

      if (item.name) {
        const h3 = document.createElement('h3');
        h3.textContent = item.name;
        details.appendChild(h3);
      }

      const meta = document.createElement('p');
      meta.textContent = `Size ${variant.o.join(' / ')} · Quantity ${entry.quantity} · ${moneyFmt.format(item.price)}`;

      const link = document.createElement('a');
      link.href = parsedUrl.href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'View original piece ↗';

      details.appendChild(meta);
      details.appendChild(link);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'bag-remove';
      removeBtn.setAttribute('aria-label', item.name ? `Remove ${item.name}` : 'Remove piece');
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        const nextEntries = loadBag().filter((e) => e.id !== entry.id);
        saveBag(nextEntries);
        renderBag();
      });

      row.appendChild(img);
      row.appendChild(details);
      row.appendChild(removeBtn);
      itemsEl.appendChild(row);
    }

    totalEl.textContent = `Reference subtotal ${moneyFmt.format(subtotal)}`;
    exportBtn.disabled = false;
    updateCartCounts();
  }

  const stylingBag = {
    /** @param {Array<{id: number, quantity: number}>} items */
    async add(items) {
      getCatalog();
      for (const req of items) {
        const found = variantIndex.get(req.id);
        if (!found || !found.variant.a) {
          throw new Error('Please choose an available size.');
        }
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduced) {
        await new Promise((resolve) => setTimeout(resolve, 120));
      }

      const entries = loadBag();
      for (const req of items) {
        const qty = clamp(req.quantity || 1, 1, 20);
        const existing = entries.find((e) => e.id === req.id);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + qty);
        } else if (entries.length < 50) {
          entries.push({ id: req.id, quantity: qty });
        }
      }
      saveBag(entries);
      renderBag();
      showToast(items.length === 1 ? 'Piece saved to your styling bag' : 'Look saved to your styling bag');
    },
  };

  function initBagUI() {
    const dialog = /** @type {HTMLDialogElement | null} */ (document.getElementById('bag-dialog'));
    const openBtn = document.getElementById('open-bag');
    const closeBtn = document.getElementById('close-bag');
    const exportBtn = document.getElementById('export-bag');

    updateCartCounts();

    if (openBtn && dialog) {
      openBtn.addEventListener('click', () => {
        try {
          renderBag();
          if (!dialog.open) dialog.showModal();
        } catch (err) {
          showToast(err instanceof Error ? err.message : 'Unable to open bag.');
        }
      });
    }

    if (closeBtn && dialog) {
      closeBtn.addEventListener('click', () => dialog.close());
    }

    if (dialog) {
      dialog.addEventListener('click', (e) => {
        if (e.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const outside =
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom;
        if (outside) dialog.close();
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        try {
          getCatalog();
          const entries = loadBag();
          if (entries.length === 0) return;

          const parts = [
            'RUNWAY — STYLING SHORTLIST',
            'Reference prices; no order or payment has been placed.',
            '',
          ];

          for (const entry of entries) {
            const match = variantIndex.get(entry.id);
            if (!match) continue;
            const { item, variant } = match;
            const prefix = item.name ? `${item.name} · ` : '';
            parts.push(`${prefix}Size ${variant.o.join(' / ')} · Quantity ${entry.quantity}\n${item.url}`);
          }

          const blob = new Blob([parts.join('\n\n')], { type: 'text/plain;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'runway-outfit-shortlist.txt';
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        } catch {
          // ignore export failure
        }
      });
    }
  }

  /* ---------- <runway-section> Custom Element ---------- */
  class RunwaySection extends HTMLElement {
    constructor() {
      super();
      this._cleanups = [];
      this._rafId = 0;
      this._cursorRafId = 0;
      this._measureRafId = 0;
      this._autoTimer = 0;
      this._wheelLockTimer = 0;
      this._dragSuppressTimer = 0;
      this._resizeTimer = 0;
      this._lbCloseTimer = 0;
      this._sheetHost = null;
      this._openSheetCard = null;
      this._lastSheetButton = null;
    }

    connectedCallback() {
      if (this._initialized) return;
      this._initialized = true;

      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const reducedMotion = () => motionQuery.matches;

      const stage = /** @type {HTMLElement} */ (this.querySelector('[data-rw-stage]'));
      const actors = /** @type {HTMLElement} */ (this.querySelector('[data-rw-actors]'));
      const heroesWrap = /** @type {HTMLElement} */ (this.querySelector('[data-rw-heroes]'));
      const liveEl = /** @type {HTMLElement} */ (this.querySelector('[data-rw-live]'));
      const piecesEl = /** @type {HTMLElement} */ (this.querySelector('[data-rw-pieces]'));
      const panelEl = /** @type {HTMLElement} */ (this.querySelector('.rw__panel'));
      const ticks = /** @type {HTMLButtonElement[]} */ (Array.from(this.querySelectorAll('[data-rw-tick]')));
      const autoBtn = /** @type {HTMLButtonElement | null} */ (this.querySelector('[data-rw-auto]'));
      const heroes = /** @type {HTMLElement[]} */ (Array.from(this.querySelectorAll('[data-rw-hero]')));
      const panels = /** @type {HTMLElement[]} */ (Array.from(this.querySelectorAll('[data-rw-panel]')));
      const lb = /** @type {HTMLElement} */ (this.querySelector('[data-rw-lb]'));
      const lbStage = /** @type {HTMLElement} */ (this.querySelector('[data-rw-lb-stage]'));
      const lbKicker = /** @type {HTMLElement} */ (this.querySelector('[data-rw-lb-kicker]'));
      const lbName = /** @type {HTMLElement} */ (this.querySelector('[data-rw-lb-name]'));
      const lbClose = /** @type {HTMLButtonElement | null} */ (this.querySelector('[data-rw-zoom-close]'));

      if (!stage || !actors || !heroesWrap) return;

      const n = heroes.length; // 6
      const N = n * Math.ceil(8 / n); // 12

      // Clone original queue bodies 0..5 -> 6..11
      const originals = /** @type {HTMLElement[]} */ (Array.from(actors.querySelectorAll('[data-rw-model]')));
      for (let i = 0; i < N - n; i++) {
        const srcBody = originals[i % n];
        const clone = /** @type {HTMLElement} */ (srcBody.cloneNode(true));
        clone.setAttribute('data-rw-clone', '');
        const cloneImg = clone.querySelector('[data-model-image]');
        if (cloneImg) {
          cloneImg.setAttribute('loading', 'lazy');
        }
        actors.appendChild(clone);
      }

      const allBodies = /** @type {HTMLElement[]} */ (Array.from(actors.querySelectorAll('[data-rw-model]')));

      // Decode all model images
      this.querySelectorAll('[data-model-image]').forEach((el) => {
        decodeImage(/** @type {HTMLImageElement} */ (el));
      });

      // Feel parameters ("balanced")
      const K = 95;
      const C = 2 * Math.sqrt(K);
      const speed = Math.max(1000, Number(this.dataset.speed) || 5000);
      const useBlur = this.dataset.blur !== 'false';
      const desktopStyle = this.dataset.style || 'ring';
      const mobileStyle = this.dataset.mstyle || 'classic';
      const mobileHeightVh = clamp(Number(this.dataset.mheightVh) || 109, 50, 120);
      const msgChooseTpl = this.dataset.msgChoose || 'Pick a size for: [items]';
      const msgError = this.dataset.msgError || 'Couldn’t add to bag. Please try again.';
      const msgSoldout = this.dataset.msgSoldout || 'Sold out';

      const startOffset = reducedMotion() ? 0 : 1.15;

      const bodies = allBodies.map((el, a) => ({
        el,
        a,
        index: a % n,
        w: 0,
        x: a + startOffset,
        g: a + startOffset,
        v: 0,
        from: a,
        trip: false,
        lastGoal: a,
        lastBlur: /** @type {string | null} */ (null),
        hit: /** @type {HTMLButtonElement | null} */ (el.querySelector('.rw__hit')),
      }));

      // Carousel state
      let index = 0;
      let target = 0;
      let cur = -startOffset;
      let vel = 0;
      let still = false;
      let mode = window.innerWidth <= 749 ? mobileStyle : desktopStyle;
      let isMobile = window.innerWidth <= 749;
      let W = 0;
      let H = 0;
      let fs = 1;
      let modelH = 560;
      let unit = 200;

      // Latch phone vh to resist URL-bar jitter
      let latchedWidth = window.innerWidth;
      let latchedVh = window.innerHeight;

      // Lifecycle / interaction flags
      let visible = true;
      let revealed = false;
      let playing = false;
      let engaged = false;
      let panelHover = false;
      let zoomed = false;
      let dragging = false;
      let suppressClick = false;

      // Feet detection per look
      const runFeetDetection = () => {
        heroes.forEach((hero, i) => {
          const probeUrl = hero.dataset.probe;
          if (!probeUrl) return;
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            try {
              const cw = 48;
              const ch = Math.max(1, Math.round((cw * img.naturalHeight) / (img.naturalWidth || 1)));
              const canvas = document.createElement('canvas');
              canvas.width = cw;
              canvas.height = ch;
              const ctx = canvas.getContext('2d', { willReadFrequently: true });
              if (!ctx) return;
              ctx.drawImage(img, 0, 0, cw, ch);
              const data = ctx.getImageData(0, 0, cw, ch).data;
              let lastRow = ch - 1;
              outer: for (let y = ch - 1; y >= 0; y--) {
                const rowStart = y * cw * 4;
                for (let x = 0; x < cw; x++) {
                  if (data[rowStart + x * 4 + 3] > 40) {
                    lastRow = y;
                    break outer;
                  }
                }
              }
              const foot = clamp((ch - 1 - lastRow) / ch, 0, 0.4);
              const footStr = foot.toFixed(4);
              hero.style.setProperty('--rw-foot', footStr);
              bodies.forEach((b) => {
                if (b.index === i) b.el.style.setProperty('--rw-foot', footStr);
              });
            } catch {
              // Tainted canvas silently keeps 0
            }
          };
          img.src = probeUrl;
        });
      };

      runFeetDetection();

      /* ---------- Picker / Size Sheet Helpers ---------- */
      const readVariants = (card) => {
        const script = card.querySelector('[data-rw-variants]');
        if (!script) return [];
        try {
          return JSON.parse(script.textContent || '[]');
        } catch {
          return [];
        }
      };

      const syncPicker = (card, markTouched) => {
        const variants = readVariants(card);
        const radios = Array.from(card.querySelectorAll('input[data-rw-option]'));
        // Also check if picker is currently hosted in mobile sheet
        const pickerEl = card._rwPicker || card.querySelector('[data-rw-picker]');
        const activeRadios = pickerEl ? Array.from(pickerEl.querySelectorAll('input[data-rw-option]')) : radios;

        const selectedOpts = [];
        const checked = activeRadios.find((r) => r.checked);
        if (checked) selectedOpts[Number(checked.dataset.rwOption || 0)] = checked.value;

        // Availability per option value
        activeRadios.forEach((r) => {
          const optIdx = Number(r.dataset.rwOption || 0);
          const testOpts = selectedOpts.slice();
          testOpts[optIdx] = r.value;
          const avail = variants.some(
            (v) => v.a && testOpts.every((val, idx) => val === undefined || v.o[idx] === val)
          );
          const pill = r.closest('.rw__pill');
          if (pill) pill.classList.toggle('is-unavailable', !avail);
        });

        const match = variants.find((v) =>
          v.o.every((val, idx) => selectedOpts[idx] === val)
        );
        const confirmBtn = pickerEl ? pickerEl.querySelector('[data-rw-confirm]') : null;
        const confirmLabel = confirmBtn ? confirmBtn.querySelector('[data-rw-confirm-label]') : null;

        if (match && match.a) {
          card.dataset.selected = String(match.id);
          if (confirmBtn) confirmBtn.disabled = false;
          if (confirmLabel) confirmLabel.textContent = confirmLabel.dataset.add || 'Add to bag';
        } else {
          delete card.dataset.selected;
          if (confirmBtn) confirmBtn.disabled = true;
          if (confirmLabel) confirmLabel.textContent = msgSoldout;
        }

        if (markTouched) {
          card.dataset.touched = '1';
        }
      };

      const getCardPicker = (card) => {
        if (!card._rwPicker) {
          card._rwPicker = card.querySelector('[data-rw-picker]');
        }
        return card._rwPicker;
      };

      const ensureSheetHost = () => {
        if (this._sheetHost && this._sheetHost.isConnected) return this._sheetHost;
        const host = document.createElement('div');
        host.className = 'rw-sheet-host';
        const cs = getComputedStyle(this);
        const tokens = [
          '--rw-panel', '--rw-text', '--rw-muted', '--rw-line', '--rw-accent',
          '--rw-on-accent', '--rw-btn-bg', '--rw-btn-fg', '--rw-btn-radius',
          '--rw-pill-radius', '--rw-bar-r', '--rw-thumb-radius', '--rw-pt-size',
          '--rw-price', '--rw-opt', '--rw-ease', '--rw-ease-sheet', '--rw-ease-spring',
        ];
        tokens.forEach((t) => {
          const val = cs.getPropertyValue(t);
          if (val) host.style.setProperty(t, val);
        });
        host.style.fontFamily = cs.fontFamily;
        host.style.color = cs.color;

        const scrim = document.createElement('button');
        scrim.type = 'button';
        scrim.className = 'rw__pick-scrim';
        scrim.setAttribute('data-rw-pick-close', '');
        scrim.tabIndex = -1;
        scrim.setAttribute('aria-hidden', 'true');
        host.appendChild(scrim);

        host.addEventListener('click', (e) => handleDelegatedClick(e));
        host.addEventListener('change', (e) => handlePickerChange(e));
        host.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            e.stopPropagation();
            closeAllPickers(true);
          }
        });

        document.body.appendChild(host);
        this._sheetHost = host;
        return host;
      };

      const dockPicker = (card, restoreFocus = false) => {
        const picker = getCardPicker(card);
        if (!picker) return;
        const addBtn = /** @type {HTMLButtonElement | null} */ (card.querySelector('[data-rw-add]'));
        picker.hidden = true;
        card.classList.remove('is-picking');
        if (addBtn && !card.classList.contains('is-added')) {
          addBtn.setAttribute('aria-expanded', 'false');
        }
        if (picker.parentElement !== card) {
          card.appendChild(picker);
        }
        if (this._openSheetCard === card) {
          this._openSheetCard = null;
          this.classList.remove('rw--picking');
          if (this._sheetHost) {
            this._sheetHost.classList.remove('is-open');
          }
        }
        if (restoreFocus && addBtn) {
          addBtn.focus({ preventScroll: true });
        }
      };

      const closeAllPickers = (restoreFocus = false) => {
        if (this._openSheetCard) {
          dockPicker(this._openSheetCard, restoreFocus);
        }
        this.querySelectorAll('.rw__item.is-picking').forEach((c) => {
          dockPicker(c, false);
        });
      };

      const openPicker = (card, focusRadio = true) => {
        const picker = getCardPicker(card);
        if (!picker) return;
        const addBtn = /** @type {HTMLButtonElement | null} */ (card.querySelector('[data-rw-add]'));

        if (isMobile) {
          if (this._openSheetCard && this._openSheetCard !== card) {
            dockPicker(this._openSheetCard, false);
          }
          const host = ensureSheetHost();
          picker.hidden = false;
          card.classList.add('is-picking');
          if (addBtn) addBtn.setAttribute('aria-expanded', 'true');
          host.appendChild(picker);
          void host.offsetWidth;
          host.classList.add('is-open');
          this.classList.add('rw--picking');
          this._openSheetCard = card;
          this._lastSheetButton = addBtn;
        } else {
          picker.hidden = false;
          card.classList.add('is-picking');
          if (addBtn) addBtn.setAttribute('aria-expanded', 'true');
          revealCard(card);
        }

        if (focusRadio) {
          const targetRadio = /** @type {HTMLInputElement | null} */ (
            picker.querySelector('input[data-rw-option]:checked') ||
            picker.querySelector('input[data-rw-option]')
          );
          if (targetRadio) targetRadio.focus({ preventScroll: true });
        }
      };

      // Initialize all cards
      this.querySelectorAll('.rw__item').forEach((card) => {
        card._rwPicker = card.querySelector('[data-rw-picker]');
        syncPicker(card, false);
      });

      /* ---------- Hot Linking & Reveal ---------- */
      const clearHot = () => {
        this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
      };

      const revealCard = (card) => {
        if (!card) return;
        const list = card.closest('.rw__items');
        const behavior = reducedMotion() ? 'auto' : 'smooth';
        if (list) {
          if (list.scrollWidth > list.clientWidth + 2) {
            const left = card.getBoundingClientRect().left - list.getBoundingClientRect().left + list.scrollLeft - 20;
            list.scrollTo({ left: Math.max(0, left), behavior });
            return;
          }
          if (list.scrollHeight > list.clientHeight + 2) {
            const top = card.offsetTop - list.offsetTop - 12;
            list.scrollTo({ top: Math.max(0, top), behavior });
            return;
          }
        }
        const rect = card.getBoundingClientRect();
        if (rect.top < 0 || rect.bottom > window.innerHeight - 140) {
          window.scrollBy({
            top: rect.top - 0.3 * window.innerHeight,
            behavior,
          });
        }
      };

      const hot = (pinNum, scroll = false) => {
        clearHot();
        if (!pinNum) return;
        const pinContainer = zoomed ? lb : heroes[index];
        if (pinContainer) {
          const pin = pinContainer.querySelector(`[data-rw-pin="${pinNum}"]`);
          if (pin) pin.classList.add('is-hot');
        }
        const activePanel = panels[index];
        if (activePanel) {
          const card = activePanel.querySelector(`[data-rw-card="${pinNum}"]`);
          if (card) {
            card.classList.add('is-hot');
            if (scroll) revealCard(card);
          }
        }
      };

      /* ---------- Autoplay ---------- */
      const stopAutoTimer = () => {
        if (this._autoTimer) {
          clearTimeout(this._autoTimer);
          this._autoTimer = 0;
        }
      };

      const restartBar = () => {
        stopAutoTimer();
        ticks.forEach((t) => t.classList.remove('is-run'));
        if (!playing) return;
        const currentTick = ticks[index];
        if (currentTick) {
          void currentTick.offsetWidth;
          currentTick.classList.add('is-run');
        }
        this._autoTimer = window.setTimeout(() => {
          if (playing && visible && !dragging && !document.hidden && !panelHover && !zoomed && !engaged) {
            next();
          } else if (playing) {
            restartBar();
          }
        }, speed);
      };

      const play = (on) => {
        playing = Boolean(on);
        this.classList.toggle('is-playing', playing);
        if (autoBtn) {
          autoBtn.classList.toggle('is-playing', playing);
          autoBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        }
        if (playing) {
          restartBar();
        } else {
          stopAutoTimer();
          ticks.forEach((t) => t.classList.remove('is-run'));
        }
      };

      const engage = () => {
        if (!engaged) engaged = true;
        if (playing) play(false);
      };

      /* ---------- Lightbox ("View look") ---------- */
      const closeZoom = () => {
        if (!zoomed) return;
        const activeInsideLb = lb.contains(document.activeElement);
        const hero = heroes[index];
        const modelWrap = /** @type {HTMLElement | null} */ (lbStage.querySelector('.rw__lb-model'));

        if (modelWrap && hero && !reducedMotion()) {
          const runwayFig = hero.querySelector('.rw__figure');
          const lbFig = modelWrap.querySelector('.rw__figure');
          if (runwayFig && lbFig) {
            const a = runwayFig.getBoundingClientRect();
            const b = lbFig.getBoundingClientRect();
            if (a.height > 0 && b.height > 0) {
              modelWrap.style.transformOrigin = '0 100%';
              modelWrap.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
            }
          }
        }

        zoomed = false;
        this.classList.remove('rw--zoom');
        lb.setAttribute('aria-hidden', 'true');
        clearHot();

        if (this._lbCloseTimer) clearTimeout(this._lbCloseTimer);
        this._lbCloseTimer = window.setTimeout(() => {
          if (!zoomed) lbStage.innerHTML = '';
        }, reducedMotion() ? 0 : 950);

        if (activeInsideLb) {
          stage.focus({ preventScroll: true });
        }
        restartBar();
      };

      const openZoom = () => {
        if (zoomed) return;
        const hero = heroes[index];
        if (!hero) return;

        engage();
        clearHot();
        if (this._lbCloseTimer) {
          clearTimeout(this._lbCloseTimer);
          this._lbCloseTimer = 0;
        }
        lbStage.innerHTML = '';

        const wrap = document.createElement('div');
        wrap.className = 'rw__lb-model';

        const shadow = hero.querySelector('.rw__shadow');
        const figure = hero.querySelector('.rw__figure');
        if (shadow) wrap.appendChild(shadow.cloneNode(true));
        if (figure) {
          const figClone = /** @type {HTMLElement} */ (figure.cloneNode(true));
          const zoomBtn = figClone.querySelector('.rw__zoom');
          if (zoomBtn) zoomBtn.remove();
          figClone.querySelectorAll('.rw__pin').forEach((p) => {
            /** @type {HTMLElement} */ (p).tabIndex = 0;
          });
          const footVal = hero.style.getPropertyValue('--rw-foot');
          if (footVal) wrap.style.setProperty('--rw-foot', footVal);
          wrap.appendChild(figClone);
        }

        lbStage.appendChild(wrap);

        const word = lb.dataset.word || 'Look';
        if (lbKicker) lbKicker.textContent = `${word} 0${index + 1}`;
        if (lbName) lbName.textContent = hero.dataset.name || '';

        zoomed = true;
        this.classList.add('rw--zoom');
        lb.setAttribute('aria-hidden', 'false');

        const stageRect = lbStage.getBoundingClientRect();
        const h = Math.max(160, Math.min(stageRect.height, stageRect.width / 0.5625));
        wrap.style.setProperty('--rw-model-h', `${Math.round(h)}px`);

        const cloneImg = /** @type {HTMLImageElement | null} */ (wrap.querySelector('[data-model-image]'));
        if (cloneImg) {
          cloneImg.loading = 'eager';
          cloneImg.sizes = `${Math.round(h * 0.5625)}px`;
          decodeImage(cloneImg);
        }

        if (!reducedMotion() && figure) {
          const lbFig = wrap.querySelector('.rw__figure');
          if (lbFig) {
            const a = figure.getBoundingClientRect();
            const b = lbFig.getBoundingClientRect();
            if (a.height > 0 && b.height > 0) {
              wrap.style.transformOrigin = '0 100%';
              wrap.style.transition = 'none';
              wrap.style.transform = `translate3d(${(a.left - b.left).toFixed(2)}px, ${(a.bottom - b.bottom).toFixed(2)}px, 0) scale(${(a.height / b.height).toFixed(4)})`;
              void wrap.offsetWidth;
              wrap.style.transition = '';
              wrap.style.transform = '';
            }
          }
        }

        if (lbClose) lbClose.focus({ preventScroll: true });
      };

      /* ---------- Render & Physics ---------- */
      const setStill = (val) => {
        if (still === val) return;
        still = val;
        this.classList.toggle('rw--still', still);
      };

      const put = (b, x, bottom, scale, opacity, blur, z) => {
        const bw = b.w || Math.round(modelH * 0.5625);
        if (x + (bw * scale) / 2 < -4 || x - (bw * scale) / 2 > W + 4) {
          opacity = 0;
        }
        b.el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-bottom).toFixed(2)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
        b.el.style.opacity = opacity.toFixed(3);
        b.el.style.zIndex = String(z);
        b.el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
        b.el.style.pointerEvents = opacity < 0.5 ? 'none' : '';

        if (useBlur) {
          const br = Math.round(blur * 10) / 10;
          const filter = br <= 0.05 ? '' : `blur(${br}px)`;
          if (b.lastBlur !== filter) {
            b.el.style.filter = filter;
            b.lastBlur = filter;
          }
        } else if (b.lastBlur) {
          b.el.style.filter = '';
          b.lastBlur = '';
        }
      };

      const renderAll = () => {
        if (!W || !H) return;

        if (mode === 'ring') {
          const cx = 0.5 * W;
          const R = (isMobile ? 0.72 : 0.62) * W;
          const P = (isMobile ? 1.9 : 1.65) * W;
          const floor = H - 34;
          const horizon = 0.36 * H;
          const step = (Math.PI * 2) / N;

          for (const b of bodies) {
            const phi = wrapPi((b.a - cur) * step);
            const zDepth = R * (1 - Math.cos(phi));
            const persp = P / (P + zDepth);
            const sl = Math.abs(phi) / step;
            const scale = persp * (1 + (fs - 1) * clamp(1 - sl, 0, 1));
            const x = cx + R * Math.sin(phi) * persp;
            const feet = horizon + (floor - horizon) * persp;
            const bottom = H - feet;
            const blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
            let opacity = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
            if (still && sl < 0.02) opacity = 0;
            const z = Math.round(scale * 1000);
            put(b, x, bottom, scale, opacity, blur, z);
          }
        } else {
          // Classic mode (phones <= 749px)
          const ax = isMobile ? 0.3 : 0.4;
          const ay = isMobile ? 22 : 36;
          const sx = isMobile ? 0.32 : 0.125;
          const sy = isMobile ? 22 : 58;
          const sr = 0.76;
          const ex = isMobile ? 0.55 : 0.38;
          const d = isMobile ? 4 : 5;

          for (const b of bodies) {
            let k = b.x;
            let e = -1;

            if (b.trip) {
              const denom = Math.abs(b.lastGoal - b.from) || 1;
              const u = clamp(Math.abs(b.x - b.from) / denom, 0, 1);
              if (b.lastGoal > b.from) {
                if (u < 0.5) {
                  e = 2 * u * 1.4;
                } else {
                  k = b.lastGoal + 2 * (1 - u);
                }
              } else {
                if (u < 0.5) {
                  k = b.from + 2 * u;
                } else {
                  e = 2 * (1 - u) * 1.4;
                }
              }
            } else if (k < 0) {
              e = Math.min(-k, 1.4);
            }

            if (e >= 0) {
              const x = W * (ax - ex * e);
              const bottom = ay - 22 * e;
              const scale = 1 + 0.14 * e;
              const opacity = Math.max(0, 1 - 1.05 * e);
              const blur = 4 * Math.min(e, 1);
              put(b, x, bottom, scale, opacity, blur, 1100);
            } else {
              const x = W * (ax + sx * k);
              const bottom = ay + sy * k;
              const scale = Math.pow(sr, k);
              let opacity = k <= d - 1 ? 1 - 0.13 * k : Math.max(0, 0.61 * (d - k));
              if (still && Math.abs(k) < 0.02) opacity = 0;
              const blur = Math.min(0.9 * k, 3.2);
              const z = 1000 - Math.round(10 * k);
              put(b, x, bottom, scale, opacity, blur, z);
            }
          }
        }
      };

      let lastTime = 0;
      const tick = (now) => {
        this._rafId = 0;
        if (!visible || document.hidden) return;

        const dt = lastTime ? Math.min(0.034, (now - lastTime) / 1000) : 1 / 60;
        lastTime = now;

        let active = dragging;

        if (mode === 'ring') {
          if (reducedMotion()) {
            cur = target;
            vel = 0;
          } else {
            const h = dt / 3;
            for (let s = 0; s < 3; s++) {
              const acc = -K * (cur - target) - C * vel;
              vel += acc * h;
              cur += vel * h;
            }
            if (!dragging && Math.abs(cur - target) <= 0.0005 && Math.abs(vel) <= 0.0005) {
              cur = target;
              vel = 0;
            } else {
              active = true;
            }
          }
        } else {
          // Classic springs per body
          const T0 = Math.round(target);
          const frac = target - T0;
          let allSettled = true;

          for (const b of bodies) {
            const baseGoal = mod(b.a - T0, N);
            if (!dragging && baseGoal !== b.lastGoal) {
              if (Math.abs(baseGoal - b.lastGoal) > N / 2) {
                b.trip = true;
                b.from = b.x;
              }
              b.lastGoal = baseGoal;
            }
            const goal = baseGoal - frac;

            if (reducedMotion()) {
              b.x = goal;
              b.g = goal;
              b.v = 0;
              b.trip = false;
            } else {
              const tau = dragging ? 0.016 : b.trip ? 0.1 : 0.03 + 0.04 * Math.min(Math.max(goal, 0), 4);
              b.g += (goal - b.g) * (1 - Math.exp(-dt / tau));
              const h = dt / 3;
              for (let s = 0; s < 3; s++) {
                const acc = -K * (b.x - b.g) - C * b.v;
                b.v += acc * h;
                b.x += b.v * h;
              }
              if (b.trip && Math.abs(b.x - goal) < 0.02) {
                b.trip = false;
              }
              if (
                dragging ||
                b.trip ||
                Math.abs(b.x - goal) > 0.0006 ||
                Math.abs(b.g - goal) > 0.0006 ||
                Math.abs(b.v) > 0.0006
              ) {
                allSettled = false;
              } else {
                b.x = goal;
                b.g = goal;
                b.v = 0;
              }
            }
          }
          if (!allSettled) active = true;
        }

        if (active) {
          setStill(false);
          renderAll();
          this._rafId = window.requestAnimationFrame(tick);
        } else {
          setStill(true);
          renderAll();
          lastTime = 0;
        }
      };

      const kick = () => {
        if (!visible || document.hidden) return;
        if (!this._rafId) {
          lastTime = 0;
          this._rafId = window.requestAnimationFrame(tick);
        }
      };

      /* ---------- Measure ---------- */
      let lastFrameH = '';
      const measure = () => {
        const nowMobile = window.innerWidth <= 749;
        const newMode = nowMobile ? mobileStyle : desktopStyle;
        const switchedBoundary = nowMobile !== isMobile;

        isMobile = nowMobile;
        mode = newMode;

        if (switchedBoundary && !isMobile) {
          closeAllPickers(false);
        }

        if (window.innerWidth !== latchedWidth || Math.abs(window.innerHeight - latchedVh) >= 160) {
          latchedWidth = window.innerWidth;
          latchedVh = window.innerHeight;
        }

        let frameH = window.innerHeight;
        if (isMobile) {
          frameH = Math.round((latchedVh * mobileHeightVh) / 100);
        } else {
          let headerH = 0;
          const headerSelectors = '.shopify-section-group-header-group, #shopify-section-header, #shopify-section-announcement-bar';
          document.querySelectorAll(headerSelectors).forEach((el) => {
            if (el.contains(this)) return;
            const r = el.getBoundingClientRect();
            if (r.height > 0) headerH += r.height;
          });
          frameH = Math.max(380, window.innerHeight - headerH);
        }
        const nextFrameH = `${Math.round(frameH)}px`;
        if (lastFrameH !== nextFrameH) {
          lastFrameH = nextFrameH;
          this.style.setProperty('--rw-frame-h', nextFrameH);
        }

        const stageRect = stage.getBoundingClientRect();
        W = stageRect.width;
        H = stageRect.height;

        fs = mode === 'ring' ? 1.08 : 1;
        stage.style.setProperty('--rw-fs', String(fs));

        if (mode === 'ring') {
          modelH = Math.max(200, Math.round((H - 34 - 18) / 1.08));
          unit = Math.max(isMobile ? 90 : 120, 0.3 * W);
        } else {
          modelH = Math.max(200, Math.round(H - (isMobile ? 24 : 36) - 18));
          unit = isMobile ? Math.max(90, W * 0.32 * 1.6) : Math.max(120, W * 0.125 * 1.6);
        }
        stage.style.setProperty('--rw-model-h', `${modelH}px`);

        const hx = mode === 'ring' ? 0.5 * W : 0.3 * W;
        const hy = mode === 'ring' ? 34 : 22;
        stage.style.setProperty('--rw-hx', `${hx.toFixed(2)}px`);
        stage.style.setProperty('--rw-hy', `${hy}px`);
        this.style.setProperty('--rw-ax', `${((hx / (W || 1)) * 100).toFixed(2)}%`);

        bodies.forEach((b) => {
          b.w = b.el.offsetWidth || Math.round(modelH * 0.5625);
        });

        renderAll();
      };

      /* ---------- Navigation & Index ---------- */
      const updateBodyA11y = (activeTarget) => {
        const T = Math.round(activeTarget);
        for (const b of bodies) {
          let k;
          if (mode === 'ring') {
            k = mod(b.a - T, N);
            if (k > N / 2) k -= N;
          } else {
            k = mod(b.a - T, N);
          }
          const focusable = mode === 'ring' ? k !== 0 && Math.abs(k) <= 2 : k !== 0 && k <= 3;
          if (focusable) {
            b.el.removeAttribute('aria-hidden');
            if (b.hit) b.hit.tabIndex = 0;
          } else {
            b.el.setAttribute('aria-hidden', 'true');
            if (b.hit) b.hit.tabIndex = -1;
          }
        }
      };

      const setIndex = (nextIdx, silent = false) => {
        const prevIdx = index;
        index = mod(nextIdx, n);
        updateBodyA11y(target);
        this.style.setProperty('--rw-progress', ((index + 1) / n).toFixed(3));

        if (!silent) {
          if (zoomed) closeZoom();
          if (isMobile) closeAllPickers(false);

          // Heroes
          heroes.forEach((h, i) => {
            h.classList.remove('was', 'is-on');
            const zBtn = /** @type {HTMLButtonElement | null} */ (h.querySelector('[data-rw-zoom]'));
            if (i === index) {
              h.classList.add('is-on');
              h.removeAttribute('aria-hidden');
              if (zBtn) zBtn.tabIndex = 0;
            } else {
              if (i === prevIdx) h.classList.add('was');
              h.setAttribute('aria-hidden', 'true');
              if (zBtn) zBtn.tabIndex = -1;
            }
          });

          // Light sweep
          if (!reducedMotion()) {
            stage.classList.remove('is-sweep');
            void stage.offsetWidth;
            stage.classList.add('is-sweep');
          }

          // Live announcement
          const activeHero = heroes[index];
          if (liveEl && activeHero) {
            liveEl.textContent = activeHero.dataset.label || '';
          }

          // Ticks
          ticks.forEach((t, i) => {
            t.setAttribute('aria-current', i === index ? 'true' : 'false');
            t.classList.toggle('is-past', i < index);
          });

          // Panels
          panels.forEach((p, i) => {
            p.classList.remove('is-in');
            p.hidden = i !== index;
          });
          const newPanel = panels[index];
          if (newPanel) {
            void newPanel.offsetWidth;
            newPanel.classList.add('is-in');
            const tpl = /** @type {HTMLTemplateElement | null} */ (newPanel.querySelector('[data-rw-pieces-text]'));
            if (piecesEl && tpl) {
              piecesEl.textContent = tpl.textContent || '';
              piecesEl.classList.remove('is-swap');
              void piecesEl.offsetWidth;
              piecesEl.classList.add('is-swap');
            }
          }

          clearHot();
          restartBar();
        } else {
          // Silent init
          ticks.forEach((t, i) => {
            t.setAttribute('aria-current', i === index ? 'true' : 'false');
            t.classList.toggle('is-past', i < index);
          });
        }

        kick();
      };

      const moveTo = (T) => {
        target = T;
        setStill(false);
        setIndex(mod(Math.round(T), n), false);
      };

      const next = () => moveTo(Math.round(target) + 1);
      const prev = () => moveTo(Math.round(target) - 1);
      const go = (i) => {
        let d = mod(i - index, n);
        if (d > n / 2) d -= n;
        moveTo(Math.round(target) + d);
      };

      /* ---------- Single & Bundle Add Logic ---------- */
      const checkPanelComplete = (panel) => {
        const cards = Array.from(panel.querySelectorAll('.rw__item'));
        const addedCount = cards.filter((c) => c.classList.contains('is-added')).length;
        if (cards.length >= 2 && addedCount === cards.length) {
          panel.classList.add('is-complete');
          const msg = panel.querySelector('[data-rw-msg]');
          if (msg) {
            msg.textContent = '';
            msg.hidden = true;
          }
        }
      };

      const addCardsToBag = async (cards, panel, ctaBtn = null) => {
        const items = [];
        for (const c of cards) {
          const id = Number(c.dataset.selected);
          if (Number.isSafeInteger(id)) {
            items.push({ id, quantity: 1 });
          }
        }
        if (items.length === 0) return;

        const msg = panel.querySelector('[data-rw-msg]');
        if (msg) {
          msg.textContent = '';
          msg.hidden = true;
        }

        cards.forEach((c) => c.classList.add('is-loading'));
        if (ctaBtn) ctaBtn.classList.add('is-loading');

        try {
          await stylingBag.add(items);
          cards.forEach((c) => {
            c.classList.remove('is-loading');
            c.classList.add('is-added');
            dockPicker(c, false);
            const btn = c.querySelector('[data-rw-add]');
            if (btn) {
              btn.removeAttribute('aria-expanded');
              if (btn.getAttribute('data-added-label')) {
                btn.setAttribute('aria-label', btn.getAttribute('data-added-label') || '');
              }
            }
          });
          if (isMobile && navigator.vibrate && !reducedMotion()) {
            try {
              navigator.vibrate(12);
            } catch {
              // ignore
            }
          }
          checkPanelComplete(panel);
        } catch (err) {
          cards.forEach((c) => c.classList.remove('is-loading'));
          if (msg) {
            msg.textContent = err instanceof Error && err.message ? err.message : msgError;
            msg.hidden = false;
          }
        } finally {
          if (ctaBtn) ctaBtn.classList.remove('is-loading');
        }
      };

      /* ---------- Delegated Click & Change Handlers ---------- */
      const handlePickerChange = (e) => {
        const input = /** @type {HTMLElement} */ (e.target);
        if (!input.matches('input[data-rw-option]')) return;
        engage();
        const picker = input.closest('[data-rw-picker]');
        if (!picker) return;
        const ownerCard = picker.closest('.rw__item') || this._openSheetCard;
        if (ownerCard) {
          syncPicker(ownerCard, true);
        }
      };

      const handleDelegatedClick = (e) => {
        if (suppressClick) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const t = /** @type {HTMLElement} */ (e.target);

        // 1. pick-close
        if (t.closest('[data-rw-pick-close]')) {
          closeAllPickers(true);
          return;
        }

        // 2. popup close button
        if (t.closest('[data-rw-zoom-close]')) {
          closeZoom();
          return;
        }

        // 3. click on popup backdrop or stage beside model
        if (zoomed && (t === lb || t === lbStage)) {
          closeZoom();
          return;
        }

        // 4. [data-rw-zoom]
        if (t.closest('[data-rw-zoom]')) {
          openZoom();
          return;
        }

        // 5. next
        if (t.closest('[data-rw-next]')) {
          next();
          return;
        }

        // 6. prev
        if (t.closest('[data-rw-prev]')) {
          prev();
          return;
        }

        // 7. tick
        const tickBtn = /** @type {HTMLElement | null} */ (t.closest('[data-rw-tick]'));
        if (tickBtn) {
          go(Number(tickBtn.dataset.rwTick));
          return;
        }

        // 8. autoplay toggle
        if (t.closest('[data-rw-auto]')) {
          if (!playing) {
            engaged = false;
            play(true);
          } else {
            play(false);
          }
          return;
        }

        // 9. pin
        const pinBtn = /** @type {HTMLElement | null} */ (t.closest('[data-rw-pin]'));
        if (pinBtn) {
          engage();
          hot(Number(pinBtn.dataset.rwPin), true);
          return;
        }

        // 10. queue body [data-rw-go]
        const goBtn = /** @type {HTMLElement | null} */ (t.closest('[data-rw-go]'));
        if (goBtn) {
          const bodyEl = goBtn.closest('[data-rw-model]');
          const bodyObj = bodies.find((b) => b.el === bodyEl);
          if (bodyObj) {
            const T = Math.round(target);
            let k = mod(bodyObj.a - T, N);
            if (mode === 'ring' && k > N / 2) k -= N;
            if (k === 0) {
              openZoom();
            } else if (Math.abs(k) < 6) {
              moveTo(T + k);
            }
          }
          return;
        }

        // 11. size confirm
        const confirmBtn = /** @type {HTMLButtonElement | null} */ (t.closest('[data-rw-confirm]'));
        if (confirmBtn) {
          if (confirmBtn.disabled) return;
          const picker = confirmBtn.closest('[data-rw-picker]');
          const card = picker ? (picker.closest('.rw__item') || this._openSheetCard) : null;
          if (!card || card.classList.contains('is-loading') || card.classList.contains('is-added')) return;
          card.dataset.touched = '1';
          syncPicker(card, true);
          const panel = card.closest('[data-rw-panel]');
          if (panel) addCardsToBag([card], panel);
          return;
        }

        // 12. plus button
        const addBtn = /** @type {HTMLElement | null} */ (t.closest('[data-rw-add]'));
        if (addBtn) {
          const card = addBtn.closest('.rw__item');
          if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
          if (card.classList.contains('is-picking')) {
            dockPicker(card, false);
          } else {
            openPicker(card, true);
          }
          return;
        }

        // 13. add full look
        const ctaBtn = /** @type {HTMLButtonElement | null} */ (t.closest('[data-rw-all]'));
        if (ctaBtn) {
          const panel = ctaBtn.closest('[data-rw-panel]');
          if (!panel || panel.classList.contains('is-complete') || ctaBtn.classList.contains('is-loading')) return;

          const msg = panel.querySelector('[data-rw-msg]');
          if (msg) {
            msg.textContent = '';
            msg.hidden = true;
          }

          const cards = Array.from(panel.querySelectorAll('.rw__item')).filter(
            (c) => !c.classList.contains('is-added')
          );

          const ready = [];
          const pending = [];

          for (const c of cards) {
            if (c.dataset.touched === '1' && c.dataset.selected) {
              ready.push(c);
            } else {
              pending.push(c);
            }
          }

          if (pending.length > 0) {
            if (isMobile) {
              openPicker(pending[0], true);
            } else {
              pending.forEach((c) => openPicker(c, false));
              revealCard(pending[0]);
            }
            if (msg) {
              const names = pending.map((c) => c.dataset.title || '').filter(Boolean).join(', ');
              msg.textContent = names ? msgChooseTpl.replace('[items]', names) : 'Pick a size for each piece';
              msg.hidden = false;
            }
          }

          if (ready.length > 0) {
            addCardsToBag(ready, panel, ctaBtn);
          }
        }
      };

      const onCaptureClick = (e) => {
        if (suppressClick) {
          e.preventDefault();
          e.stopPropagation();
        }
      };
      this.addEventListener('click', onCaptureClick, true);
      this.addEventListener('click', handleDelegatedClick);

      // Panel engage & hover
      if (panelEl) {
        const onPanelClick = (e) => {
          if ((/** @type {HTMLElement} */ (e.target)).closest('button, a, input, select, label')) {
            engage();
          }
        };
        const onPanelChange = (e) => {
          engage();
          handlePickerChange(e);
        };
        const onPanelPointerOver = (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = (/** @type {HTMLElement} */ (e.target)).closest('.rw__item');
          if (card) {
            hot(Number((/** @type {HTMLElement} */ (card)).dataset.rwCard), false);
          }
        };
        const onPanelPointerOut = (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = (/** @type {HTMLElement} */ (e.target)).closest('.rw__item');
          if (card && !card.contains(/** @type {Node | null} */ (e.relatedTarget))) {
            clearHot();
          }
        };
        const onPanelEnter = (e) => {
          if (e.pointerType === 'mouse') panelHover = true;
        };
        const onPanelLeave = (e) => {
          if (e.pointerType === 'mouse') {
            panelHover = false;
            restartBar();
          }
        };

        panelEl.addEventListener('click', onPanelClick);
        panelEl.addEventListener('change', onPanelChange);
        panelEl.addEventListener('pointerover', onPanelPointerOver);
        panelEl.addEventListener('pointerout', onPanelPointerOut);
        panelEl.addEventListener('pointerenter', onPanelEnter);
        panelEl.addEventListener('pointerleave', onPanelLeave);

        this._cleanups.push(() => {
          panelEl.removeEventListener('click', onPanelClick);
          panelEl.removeEventListener('change', onPanelChange);
          panelEl.removeEventListener('pointerover', onPanelPointerOver);
          panelEl.removeEventListener('pointerout', onPanelPointerOut);
          panelEl.removeEventListener('pointerenter', onPanelEnter);
          panelEl.removeEventListener('pointerleave', onPanelLeave);
        });
      }

      /* ---------- Keyboard & Wheel ---------- */
      const onSectionKeydown = (e) => {
        if (e.key === 'Escape') {
          if (this._openSheetCard) {
            closeAllPickers(true);
            return;
          }
          if (zoomed) {
            closeZoom();
          }
        }
      };
      this.addEventListener('keydown', onSectionKeydown);

      const onStageKeydown = (e) => {
        if (e.target !== stage) return;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          next();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          prev();
        }
      };
      stage.addEventListener('keydown', onStageKeydown);

      let wheelAcc = 0;
      let wheelLocked = false;
      const onStageWheel = (e) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (wheelLocked) return;
        wheelAcc += e.deltaX;
        if (Math.abs(wheelAcc) > 45) {
          if (wheelAcc > 0) next();
          else prev();
          wheelAcc = 0;
          wheelLocked = true;
          this._wheelLockTimer = window.setTimeout(() => {
            wheelLocked = false;
            wheelAcc = 0;
          }, 520);
        }
      };
      stage.addEventListener('wheel', onStageWheel, { passive: false });

      /* ---------- Pointer Drag / Swipe ---------- */
      let ptrDown = false;
      let ptrId = -1;
      let startX = 0;
      let startY = 0;
      let dragStartTarget = 0;
      let samples = [];

      const finishDrag = (e) => {
        if (!ptrDown) return;
        ptrDown = false;
        const wasDragging = dragging;
        dragging = false;
        this.classList.remove('is-dragging');
        if (stage.hasPointerCapture(ptrId)) {
          try {
            stage.releasePointerCapture(ptrId);
          } catch {
            // ignore
          }
        }
        if (!wasDragging) return;

        suppressClick = true;
        if (this._dragSuppressTimer) clearTimeout(this._dragSuppressTimer);
        this._dragSuppressTimer = window.setTimeout(() => {
          suppressClick = false;
        }, 60);

        const now = performance.now();
        samples = samples.filter((s) => now - s.time <= 180);
        let vx = 0;
        if (samples.length >= 2) {
          const first = samples[0];
          const last = samples[samples.length - 1];
          const dtMs = last.time - first.time;
          if (dtMs > 0) vx = (last.x - first.x) / dtMs;
        }
        const dx = e.clientX - startX;
        const sign = -1;
        const from = Math.round(dragStartTarget);

        if (isMobile) {
          if (Math.abs(dx) > 30 || Math.abs(vx) > 0.3) {
            moveTo(from + sign * (dx > 0 ? 1 : -1));
          } else {
            moveTo(from);
          }
        } else {
          let i = Math.round(target + (sign * vx * 160) / (unit || 200));
          if (i === from && Math.abs(vx) > 0.3) {
            i = from + sign * (vx > 0 ? 1 : -1);
          }
          i = clamp(i, from - 2, from + 2);
          moveTo(i);
        }
      };

      const onStagePointerDown = (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        if (zoomed) return;
        ptrDown = true;
        dragging = false;
        ptrId = e.pointerId;
        startX = e.clientX;
        startY = e.clientY;
        dragStartTarget = target;
        samples = [{ x: e.clientX, time: performance.now() }];
      };

      const onStagePointerMove = (e) => {
        if (!ptrDown || e.pointerId !== ptrId) return;
        if (e.pointerType === 'mouse' && e.buttons === 0) {
          finishDrag(e);
          return;
        }
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        if (!dragging) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            ptrDown = false;
            return;
          }
          if (Math.abs(dx) > 8 && Math.abs(dx) > 1.2 * Math.abs(dy)) {
            dragging = true;
            this.classList.add('is-dragging');
            try {
              stage.setPointerCapture(ptrId);
            } catch {
              // ignore
            }
          } else {
            return;
          }
        }

        const now = performance.now();
        samples.push({ x: e.clientX, time: now });
        if (samples.length > 6) samples.shift();

        target = dragStartTarget - dx / (unit || 200);
        setStill(false);
        kick();
      };

      stage.addEventListener('pointerdown', onStagePointerDown);
      stage.addEventListener('pointermove', onStagePointerMove);
      stage.addEventListener('pointerup', finishDrag);
      stage.addEventListener('pointercancel', finishDrag);

      /* ---------- Custom Cursor ---------- */
      const cursorEl = /** @type {HTMLElement | null} */ (this.querySelector('[data-rw-cursor]'));
      const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

      if (finePointer && cursorEl) {
        this.classList.add('rw--cursor');
        let cTx = 0;
        let cTy = 0;
        let cX = 0;
        let cY = 0;
        let cOn = false;

        const cursorStep = () => {
          this._cursorRafId = 0;
          const lerp = reducedMotion() ? 1 : 0.18;
          cX += (cTx - cX) * lerp;
          cY += (cTy - cY) * lerp;
          cursorEl.style.transform = `translate3d(${cX.toFixed(2)}px, ${cY.toFixed(2)}px, 0)`;
          if (Math.hypot(cTx - cX, cTy - cY) >= 0.2) {
            this._cursorRafId = window.requestAnimationFrame(cursorStep);
          }
        };

        const onCursorMove = (e) => {
          if (e.pointerType !== 'mouse') return;
          const rect = stage.getBoundingClientRect();
          cTx = e.clientX - rect.left;
          cTy = e.clientY - rect.top;

          if (!cOn) {
            cOn = true;
            cX = cTx;
            cY = cTy;
            cursorEl.style.transform = `translate3d(${cX.toFixed(2)}px, ${cY.toFixed(2)}px, 0)`;
            cursorEl.classList.add('is-on');
          } else if (!this._cursorRafId) {
            this._cursorRafId = window.requestAnimationFrame(cursorStep);
          }

          const overTarget = /** @type {HTMLElement | null} */ (e.target);
          const isZoomHover = !dragging && Boolean(overTarget && overTarget.closest('.rw__zoom'));
          const isLinkHover = !dragging && Boolean(overTarget && (overTarget.closest('.rw__pin') || overTarget.closest('.rw__hit')));
          cursorEl.classList.toggle('is-view', isZoomHover);
          cursorEl.classList.toggle('is-link', isLinkHover);
        };

        const onCursorLeave = () => {
          cOn = false;
          cursorEl.classList.remove('is-on', 'is-link', 'is-view');
        };

        stage.addEventListener('pointermove', onCursorMove);
        stage.addEventListener('pointerleave', onCursorLeave);
        this._cleanups.push(() => {
          stage.removeEventListener('pointermove', onCursorMove);
          stage.removeEventListener('pointerleave', onCursorLeave);
        });
      } else if (cursorEl) {
        cursorEl.remove();
      }

      /* ---------- Observers & Window Events ---------- */
      const visObserver = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          visible = Boolean(entry && entry.isIntersecting);
          if (visible) {
            kick();
            if (playing) restartBar();
          }
        },
        { threshold: 0 }
      );
      visObserver.observe(this);

      this.classList.add('rw--js');
      const revealObserver = new IntersectionObserver(
        (entries) => {
          if (entries[0] && entries[0].isIntersecting) {
            revealObserver.disconnect();
            if (reducedMotion()) {
              revealed = true;
              this.classList.add('is-revealed');
              kick();
            } else {
              window.requestAnimationFrame(() => {
                window.requestAnimationFrame(() => {
                  revealed = true;
                  this.classList.add('is-revealed');
                  kick();
                });
              });
            }
          }
        },
        { threshold: 0, rootMargin: '0px 0px -22% 0px' }
      );
      revealObserver.observe(this);

      const stageResizeObserver = new ResizeObserver(() => {
        if (this._measureRafId) return;
        this._measureRafId = window.requestAnimationFrame(() => {
          this._measureRafId = 0;
          if (this.isConnected) measure();
        });
      });
      stageResizeObserver.observe(stage);

      const onWindowResize = () => {
        if (this._resizeTimer) clearTimeout(this._resizeTimer);
        this._resizeTimer = window.setTimeout(() => measure(), 120);
      };
      window.addEventListener('resize', onWindowResize);

      const onVisibilityChange = () => {
        if (!document.hidden && visible) {
          kick();
          if (playing) restartBar();
        }
      };
      document.addEventListener('visibilitychange', onVisibilityChange);

      this._cleanups.push(() => {
        visObserver.disconnect();
        revealObserver.disconnect();
        stageResizeObserver.disconnect();
        window.removeEventListener('resize', onWindowResize);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        this.removeEventListener('click', onCaptureClick, true);
        this.removeEventListener('click', handleDelegatedClick);
        this.removeEventListener('keydown', onSectionKeydown);
        stage.removeEventListener('keydown', onStageKeydown);
        stage.removeEventListener('wheel', onStageWheel);
        stage.removeEventListener('pointerdown', onStagePointerDown);
        stage.removeEventListener('pointermove', onStagePointerMove);
        stage.removeEventListener('pointerup', finishDrag);
        stage.removeEventListener('pointercancel', finishDrag);
      });

      /* ---------- Init ---------- */
      measure();
      setIndex(0, true);
      if (this.dataset.autoplay === 'true' && !reducedMotion()) {
        play(true);
      }
      if (revealed) kick();
    }

    disconnectedCallback() {
      if (this._rafId) cancelAnimationFrame(this._rafId);
      if (this._cursorRafId) cancelAnimationFrame(this._cursorRafId);
      if (this._measureRafId) cancelAnimationFrame(this._measureRafId);
      if (this._autoTimer) clearTimeout(this._autoTimer);
      if (this._wheelLockTimer) clearTimeout(this._wheelLockTimer);
      if (this._dragSuppressTimer) clearTimeout(this._dragSuppressTimer);
      if (this._resizeTimer) clearTimeout(this._resizeTimer);
      if (this._lbCloseTimer) clearTimeout(this._lbCloseTimer);

      this.querySelectorAll('.rw__item.is-picking').forEach((c) => {
        const picker = c._rwPicker;
        if (picker && picker.parentElement !== c) {
          picker.hidden = true;
          c.appendChild(picker);
        }
      });

      if (this._sheetHost) {
        this._sheetHost.remove();
        this._sheetHost = null;
      }

      this._cleanups.forEach((fn) => fn());
      this._cleanups = [];
      this._initialized = false;
    }
  }

  if (!customElements.get('runway-section')) {
    customElements.define('runway-section', RunwaySection);
  }

  initBagUI();
})();
