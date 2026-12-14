/* ==========================================================================
   NOPIAN E-COMMERCE CORE APPLICATION JAVASCRIPT
   Clean, Minimal, Modern Streetwear Luxury Store Engine
   ========================================================================== */

// --- PRODUCT CATALOG DATABASE ---
const PRODUCTS = [
  {
    id: "np-01",
    name: "ORIGIN 01",
    title: "NOPIAN \"ORIGIN\" 01 - Signature Dad Cap",
    series: "ARCHIVE 01",
    category: "dad-cap",
    priceTHB: 1490,
    priceUSD: 45,
    badge: "BESTSELLER",
    inStock: true,
    rating: 0,
    reviewsCount: 0,
    primaryImage: "images/nopian_spin_01.jpg",
    secondaryImage: "images/nopian_spin_02.jpg",
    spinFrames: [
      "images/nopian_spin_01.jpg",
      "images/nopian_spin_02.jpg",
      "images/nopian_spin_03.jpg",
      "images/nopian_spin_04.jpg",
      "images/nopian_spin_05.jpg",
      "images/nopian_spin_06.jpg"
    ],
    gallery: [
      "images/nopian_spin_01.jpg",
      "images/nopian_spin_02.jpg",
      "images/nopian_spin_03.jpg",
      "images/nopian_spin_04.jpg",
      "images/nopian_spin_05.jpg",
      "images/nopian_spin_06.jpg",
      "images/nopian_inner_label.png"
    ],
    colorVariants: [
      { id: "blue", name: "น้ำเงิน", shortName: "น้ำเงิน", embroidery: "White", capColor: "#264A83", embroideryColor: "#F4F3EE", imageKey: "navy" },
      { id: "black", name: "ดำ", shortName: "ดำ", embroidery: "White", capColor: "#171717", embroideryColor: "#F4F3EE", imageKey: "" },
      { id: "red", name: "แดง", shortName: "แดง", embroidery: "White", capColor: "#C62828", embroideryColor: "#F4F3EE", imageKey: "burgundy" },
      { id: "white", name: "ขาว", shortName: "ขาว", embroidery: "Black", capColor: "#F5F5F3", embroideryColor: "#171717", imageKey: "sand" },
      { id: "pink", name: "ชมพู", shortName: "ชมพู", embroidery: "White", capColor: "#E88CB3", embroideryColor: "#F4F3EE", imageKey: "burgundy" }
    ],
    summary: "The definitive NOPIAN silhouette. Heavyweight 480GSM Japanese twill with architectural 3D white embroidery.",
    description: "Crafted from custom-spun 100% Japanese heavyweight cotton twill. Features our signature high-density dimensional white NOPIAN typography embroidery on the front crown, constructed with over 25,000 precision stitches. Unstructured 6-panel profile, pre-curved visor, and an antique matte black anodized buckle clasp for an effortless luxury drape.",
    materials: "100% Japanese Cotton Twill (480GSM), Pure White Rayon Embroidery Thread",
    fit: "Relaxed Unstructured Crown, Curved Visor, One Size Fits All (54cm - 60cm circumference)",
    hardware: "Custom Matte Black Zinc-Alloy Embossed Clasp",
    care: "Spot clean only with cold water and soft cloth. Do not machine wash."
  },
];
const API_BASE = location.protocol === 'file:' ? 'http://127.0.0.1:3001' : '';
const STANDALONE_CATALOG = [
  { id:'np-07', name:'WINGED NAVY 07', title:'NOPIAN WINGED NAVY 07 - Monogram Cap', series:'NEW DROP', category:'dad-cap', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Navy / White Embroidery', primaryImage:'images/nopian_product_07_hero.jpg', secondaryImage:'images/S__62128151_0.jpg', gallery:['images/nopian_product_07_hero.jpg','images/S__62128151_0.jpg'], spinFrames:['images/nopian_product_07_hero.jpg','images/nopian_product_07_spin_02.jpg','images/nopian_product_07_spin_03.jpg','images/nopian_product_07_spin_04.jpg','images/nopian_product_07_spin_05.jpg','images/nopian_product_07_spin_06.jpg'], summary:'Deep navy cap with a raised NOPIAN monogram and embroidered wing details.', description:'A classic navy cap finished with a raised white NOPIAN monogram and wing embroidery.', materials:'Material details not provided', fit:'Adjustable cap', hardware:'Adjustable back closure', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 },
  { id:'np-08', name:'STAR ARCHIVE 08', title:'NOPIAN STAR ARCHIVE 08 - Brown Embroidered Cap', series:'NEW DROP', category:'dad-cap', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Dark Brown / Cream Embroidery', primaryImage:'images/nopian_product_08_hero.jpg', secondaryImage:'images/S__62128153_0.jpg', gallery:['images/nopian_product_08_hero.jpg','images/S__62128153_0.jpg'], spinFrames:['images/nopian_product_08_hero.jpg','images/nopian_product_08_spin_02.jpg','images/nopian_product_08_spin_03.jpg','images/nopian_product_08_spin_04.jpg','images/nopian_product_08_spin_05.jpg','images/nopian_product_08_spin_06.jpg'], summary:'Dark brown cap with a raised NOPIAN monogram and star embroidery.', description:'Dark brown cap with cream wordmark and star embroidery.', materials:'Material details not provided', fit:'Adjustable cap', hardware:'Adjustable back closure', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 },
  { id:'np-09', name:'ROYAL WING 09', title:'NOPIAN ROYAL WING 09 - Blue Wing Cap', series:'NEW DROP', category:'dad-cap', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Royal Blue / White Wing Embroidery', primaryImage:'images/nopian_product_09_hero.jpg', secondaryImage:'images/Gemini_Generated_Image_16pj1e16pj1e16pj.jpg', gallery:['images/nopian_product_09_hero.jpg','images/Gemini_Generated_Image_16pj1e16pj1e16pj.jpg'], spinFrames:['images/nopian_product_09_hero.jpg','images/nopian_product_09_spin_02.jpg','images/nopian_product_09_spin_03.jpg','images/nopian_product_09_spin_04.jpg','images/nopian_product_09_spin_05.jpg','images/nopian_product_09_spin_06.jpg'], summary:'Royal blue cap with NOPIAN embroidery and sculpted white wing details.', description:'Royal blue cap with embroidered NOPIAN branding and wing details.', materials:'Material details not provided', fit:'Adjustable cap', hardware:'Adjustable back closure', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 },
  { id:'np-10', name:'CROWN STRIKE 10', title:'NOPIAN CROWN STRIKE 10 - Black Graphic Snapback', series:'NEW DROP', category:'snapback', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Black / White / Yellow Graphics', primaryImage:'images/nopian_product_10_hero.jpg', secondaryImage:'images/nopian_product_10_spin_02.jpg', gallery:['images/nopian_product_10_hero.jpg','images/nopian_product_10_spin_02.jpg','images/nopian_product_10_spin_03.jpg','images/nopian_product_10_spin_04.jpg','images/nopian_product_10_spin_05.jpg'], spinFrames:['images/nopian_product_10_hero.jpg','images/nopian_product_10_spin_02.jpg','images/nopian_product_10_spin_03.jpg','images/nopian_product_10_spin_04.jpg','images/nopian_product_10_spin_05.jpg'], summary:'Black snapback with bold NO PLAN embroidery, a yellow crown, and graphic side panels.', description:'Black snapback with crown artwork and graphic side panels.', materials:'Material details not provided', fit:'Adjustable snapback', hardware:'Adjustable snap closure', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 },
  { id:'np-11', name:'PINK CHECKER 11', title:'NOPIAN PINK CHECKER 11 - Black Graphic Snapback', series:'NEW DROP', category:'snapback', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Black / Pink / White Graphics', primaryImage:'images/nopian_product_11_hero.jpg', secondaryImage:'images/913886470_1119562337649942_871061693569336913_n.jpg', gallery:['images/nopian_product_11_hero.jpg','images/913886470_1119562337649942_871061693569336913_n.jpg'], spinFrames:['images/nopian_product_11_hero.jpg','images/nopian_product_11_spin_02.jpg','images/nopian_product_11_spin_03.jpg','images/nopian_product_11_spin_04.jpg','images/nopian_product_11_spin_05.jpg'], summary:'Black snapback with pink crown embroidery, checker panels, and a star detail.', description:'Black snapback with pink embroidery and checker graphics.', materials:'Material details not provided', fit:'Adjustable snapback', hardware:'Adjustable snap closure', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 },
  { id:'np-12', name:'CLASSIC WORDMARK 12', title:'NOPIAN CLASSIC WORDMARK 12 - Black Dad Cap', series:'NEW DROP', category:'dad-cap', priceTHB:499, priceUSD:17.5, badge:'NEW ARRIVAL', colorway:'Black / White Embroidery', primaryImage:'images/nopian_cap_1.jpg', secondaryImage:'images/nopian_cap_side.jpg', gallery:['images/nopian_cap_1.jpg','images/nopian_cap_side.jpg','images/nopian_cap_detail.jpg'], spinFrames:['images/nopian_cap_1.jpg','images/nopian_cap_side.jpg'], summary:'Black cap with raised white NOPIAN embroidery and curved visor.', description:'A clean black cap with raised white NOPIAN wordmark embroidery. Available views include the front three-quarter image, side view, and embroidery detail.', materials:'Material details not provided', fit:'Fit details not provided', hardware:'Closure details not provided', care:'Spot clean gently and air dry.', active:true, inStock:true, rating:0, reviewsCount:0 }
];
let backendCatalogSignature = '';
let catalogSyncInProgress = false;
let catalogChannel = null;
let currentMemberProfile = null;
let memberOrdersRefreshTimer = null;

// --- APP STATE ---
const state = {
  currentCategory: 'all',
  currentSort: 'featured',
  searchQuery: '',
  activeQuickViewProduct: null,
  activeColorVariantId: null,
  activeHeroView: 'hero' // 'hero', 'detail', 'side'
};

// --- PROMO CODES ---
const PROMO_CODES = {
  'NOPIAN10': { discount: 0.10, label: '10% OFF ARCHIVE' },
  'WELCOME': { discount: 0.15, label: '15% OFF FIRST DROP' },
  'STREETLUX': { discount: 0.20, label: '20% VIP ACCESS' }
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', async () => {
  if ((location.hostname === '127.0.0.1' || location.hostname === 'localhost') && location.port === '3000') {
    location.replace('http://127.0.0.1:3001/');
    return;
  }
  // GitHub Pages is a static host. Use the bundled catalog there even if its
  // fallback route returns an unexpected successful response for /api/products.
  const isGitHubPages = location.hostname.endsWith('github.io');
  const backendConnected = isGitHubPages ? false : await loadBackendCatalog();
  // GitHub Pages is a static host, so it has no /api/products endpoint.
  // Always fall back to the bundled showcase catalog when the API is unavailable.
  if (!backendConnected) {
    const existingIds = new Set(PRODUCTS.map(product => product.id));
    PRODUCTS.push(...STANDALONE_CATALOG.filter(product => !existingIds.has(product.id)));
    document.body.classList.add('standalone-store');
    const notice = document.getElementById('standalone-mode-notice');
    if (notice) notice.classList.remove('hidden');
  }
  initProductCatalog();
  initCategoryFilters();
  initSortSelector();
  initHeroAngleSwitcher();
  initQuickViewModal();
  initProductSpinViewer();
  initSearch();
  lucide.createIcons();
  if (!isGitHubPages && 'BroadcastChannel' in window) {
    catalogChannel = new BroadcastChannel('nopian-store-catalog');
    catalogChannel.addEventListener('message', async event => {
      if (event.data?.type !== 'catalog-updated') return;
      backendCatalogSignature = '';
      catalogSyncInProgress = true;
      try {
        await loadBackendCatalog();
        renderProducts();
        if (state.activeQuickViewProduct) {
          const current = PRODUCTS.find(product => product.id === state.activeQuickViewProduct.id);
        }
      } finally { catalogSyncInProgress = false; }
    });
  }
  if (!isGitHubPages) {
    window.setInterval(async () => {
      if (document.visibilityState !== 'visible' || catalogSyncInProgress) return;
      catalogSyncInProgress = true;
      try { if (await loadBackendCatalog()) renderProducts(); }
      finally { catalogSyncInProgress = false; }
    }, 3000);
  }
});

async function loadBackendCatalog() {
  try {
    const response = await fetch(`${API_BASE}/api/products`, { cache: 'no-store' });
    if (!response.ok) throw new Error('API unavailable');
    const records = await response.json();
    const signature = JSON.stringify(records);
    const changed = signature !== backendCatalogSignature;
    backendCatalogSignature = signature;
    const catalog = new Map(records.map(record => [record.id, record]));
    PRODUCTS.forEach(product => {
      const record = catalog.get(product.id);
      if (!record) { product.active = false; return; }
      product.priceTHB = record.priceTHB;
      product.priceUSD = record.priceUSD;
      product.stock = record.stock;
      product.active = record.active;
      product.inStock = record.inStock;
      product.rating = Number(record.rating || 0);
      product.reviewsCount = Number(record.reviewsCount || 0);
      if (Array.isArray(record.colorVariants)) product.colorVariants = record.colorVariants;
      for (const key of ['name', 'title', 'series', 'category', 'badge', 'colorway', 'primaryImage', 'secondaryImage', 'model3d', 'summary', 'description', 'materials', 'fit', 'hardware', 'care']) if (record[key] !== undefined) product[key] = record[key];
      if (record.gallery?.length) product.gallery = record.gallery;
      if (Array.isArray(record.spinFrames) && record.spinFrames.length) product.spinFrames = record.spinFrames;
      else if (!product.colorVariants?.length && product.gallery?.length) product.spinFrames = product.gallery.filter(image => image !== 'images/nopian_inner_label.png');
    });
    records.filter(record => !PRODUCTS.some(product => product.id === record.id)).forEach(record => PRODUCTS.push({
      id: record.id, name: record.name, title: record.title || record.name, series: record.series || 'NEW ARRIVAL', category: record.category || 'signature',
      priceTHB: record.priceTHB, priceUSD: record.priceUSD, badge: record.badge || '', inStock: record.inStock, active: record.active,
      primaryImage: record.primaryImage || 'images/cap_archetype.svg', secondaryImage: record.secondaryImage || record.primaryImage || 'images/cap_archetype.svg', colorway: record.colorway || '',
      gallery: record.gallery?.length ? record.gallery : [record.primaryImage || 'images/cap_archetype.svg'], spinFrames: record.spinFrames?.length ? record.spinFrames : (record.gallery || []).filter(image => image !== 'images/nopian_inner_label.png'), colorVariants: record.colorVariants || [],
      summary: record.summary || '', description: record.description || '', materials: record.materials || '', fit: record.fit || '', hardware: record.hardware || '', care: record.care || '', model3d: record.model3d || '', rating: Number(record.rating || 0), reviewsCount: Number(record.reviewsCount || 0)
    }));
    return changed;
  } catch {
    return false;
  }
}
// --- RENDER PRODUCTS GRID ---
function initProductCatalog() {
  renderProducts();
}

function renderProducts() {
  const container = document.getElementById('products-grid');
  if (!container) return;
  let filtered = PRODUCTS.filter(p => {
    const matchesCategory = state.currentCategory === 'all' || p.category === state.currentCategory;
    const query = state.searchQuery.toLowerCase();
    const matchesSearch = !query || `${p.name} ${p.title} ${p.summary}`.toLowerCase().includes(query);
    return p.active !== false && matchesCategory && matchesSearch;
  });
  if (state.currentSort === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
  const countEl = document.getElementById('products-count');
  if (countEl) countEl.innerText = `${filtered.length} PRODUCTS`;
  if (!filtered.length) {
    container.innerHTML = `<div class="col-span-full py-20 text-center"><p class="text-sm font-semibold tracking-street text-[#777777] uppercase">NO PRODUCTS FOUND</p><p class="text-xs text-[#777777] mt-2">Try clearing your search query or switching categories.</p><button onclick="resetFilters()" class="btn-street-black mt-6 text-xs">RESET FILTERS</button></div>`;
    return;
  }
  container.innerHTML = filtered.map(product => `
    <article class="product-card group flex flex-col border border-[#E5E5E3] hover:border-[#111111] transition-all duration-300" data-id="${product.id}">
      <button type="button" class="product-image-container aspect-square w-full relative bg-[#F5F5F3] overflow-hidden flex items-center justify-center p-6 cursor-pointer" onclick="openQuickView('${product.id}')" aria-label="ดูรายละเอียด ${product.name}">
        <span class="absolute top-4 left-4 z-10 bg-[#111111] text-white text-[10px] font-bold px-2.5 py-1 tracking-widest uppercase">${product.badge || ''}</span>
        <img src="${product.primaryImage}" alt="${product.name}" class="primary-img object-contain w-full h-full max-h-[300px]" loading="lazy">
        <span class="absolute inset-x-0 bottom-0 py-3 bg-[#111111] text-white text-xs font-semibold tracking-widest text-center uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-200">VIEW DETAILS</span>
      </button>
      <div class="p-6 bg-white flex flex-col flex-grow border-t border-[#E5E5E3]"><span class="text-[11px] font-mono-tech text-[#777777] uppercase tracking-wider mb-1.5">${product.series || 'NOPIAN ARCHIVE'}</span><h3 class="text-sm font-bold tracking-wider text-[#171717] uppercase">${product.name}</h3><p class="text-xs text-[#777777] mt-1 line-clamp-2 leading-relaxed">${product.summary || ''}</p><button type="button" onclick="openQuickView('${product.id}')" class="self-start mt-5 text-[10px] font-mono uppercase tracking-widest border-b border-black pb-1">EXPLORE DETAILS ↗</button></div>
    </article>`).join('');
  lucide.createIcons();
}
// --- CATEGORY FILTERS ---
function initCategoryFilters() {
  const buttons = document.querySelectorAll('.filter-tab-btn');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => {
        b.classList.remove('bg-[#111111]', 'text-white');
        b.classList.add('bg-transparent', 'text-[#777777]');
      });
      btn.classList.add('bg-[#111111]', 'text-white');
      btn.classList.remove('bg-transparent', 'text-[#777777]');
      state.currentCategory = btn.getAttribute('data-category');
      renderProducts();
    });
  });
}

function resetFilters() {
  state.currentCategory = 'all';
  state.searchQuery = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  const buttons = document.querySelectorAll('.filter-tab-btn');
  buttons.forEach(b => {
    if (b.getAttribute('data-category') === 'all') {
      b.classList.add('bg-[#111111]', 'text-white');
      b.classList.remove('bg-transparent', 'text-[#777777]');
    } else {
      b.classList.remove('bg-[#111111]', 'text-white');
      b.classList.add('bg-transparent', 'text-[#777777]');
    }
  });
  renderProducts();
}

// --- SORT SELECTOR ---
function initSortSelector() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;
  sortSelect.addEventListener('change', (e) => {
    state.currentSort = e.target.value;
    renderProducts();
  });
}

// --- HERO ANGLE SWITCHER ---
function initHeroAngleSwitcher() {
  const heroImage = document.getElementById('hero-cap-img');
  const angleButtons = document.querySelectorAll('.hero-angle-btn');
  if (!heroImage || angleButtons.length === 0) return;

  const angles = {
    'front': 'images/nopian_cap_hero.jpg',
    'detail': 'images/nopian_cap_detail.jpg',
    'side': 'images/nopian_cap_side.jpg'
  };

  angleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const angle = btn.getAttribute('data-angle');
      if (angles[angle]) {
        heroImage.style.opacity = '0';
        setTimeout(() => {
          heroImage.src = angles[angle];
          heroImage.style.opacity = '1';
        }, 150);
        
        angleButtons.forEach(b => {
          b.classList.remove('border-[#111111]', 'bg-[#111111]', 'text-white');
          b.classList.add('border-[#E5E5E3]', 'bg-white', 'text-[#777777]');
        });
        btn.classList.add('border-[#111111]', 'bg-[#111111]', 'text-white');
        btn.classList.remove('border-[#E5E5E3]', 'bg-white', 'text-[#777777]');
      }
    });
  });
}

function getColorVariantFrames(variant) {
  const prefix = variant.imageKey ? `images/nopian_spin_${variant.imageKey}_` : 'images/nopian_spin_';
  return Array.from({ length: 6 }, (_, index) => `${prefix}${String(index + 1).padStart(2, '0')}.jpg`);
}
// --- QUICK VIEW MODAL ---
function initQuickViewModal() {
  const modal = document.getElementById('quickview-modal');
  const closeBtn = document.getElementById('close-quickview-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeQuickView);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeQuickView();
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !modal?.classList.contains('active')) return;
    if (document.getElementById('image-zoom-modal')?.classList.contains('active')) closeImageZoom();
    else if (document.getElementById('size-guide-modal')?.classList.contains('active')) closeSizeGuide();
    else closeQuickView();
  });
}

function openQuickView(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.activeQuickViewProduct = product;

  const modal = document.getElementById('quickview-modal');
  const content = document.getElementById('quickview-modal-content');
  const titleEl = document.getElementById('qv-title');
  const seriesEl = document.getElementById('qv-series');
  const priceEl = document.getElementById('qv-price');
  const descEl = document.getElementById('qv-desc');
  const materialsEl = document.getElementById('qv-materials');
  const hardwareEl = document.getElementById('qv-hardware');
  const mainImg = document.getElementById('qv-main-img');
  const modelViewer = document.getElementById('qv-model-viewer');
  const viewControls = document.getElementById('qv-view-controls');
  const thumbsContainer = document.getElementById('qv-thumbnails');
  const colorControls = document.getElementById('qv-color-controls');
  const colorOptions = document.getElementById('qv-color-options');
  const colorLabel = document.getElementById('qv-color-label');
  const embroideryLabel = document.getElementById('qv-embroidery-label');
  const colorwayEl = document.getElementById('qv-colorway');

  if (titleEl) titleEl.innerText = product.name;
  if (seriesEl) seriesEl.innerText = `${product.series} // ${product.badge}`;
  const fitEl = document.getElementById('qv-fit');
  if (fitEl) fitEl.innerText = product.fit || 'Fit details not provided';
  if (descEl) descEl.innerText = product.description;
  if (materialsEl) materialsEl.innerText = product.materials;
  if (hardwareEl) hardwareEl.innerText = product.hardware;
  document.getElementById('qv-interior-tag')?.classList.toggle('hidden', !(product.gallery || []).includes('images/nopian_inner_label.png'));
  const initialVariant = product.colorVariants?.[0] || null;
  state.activeColorVariantId = initialVariant?.id || null;
  const spinFrames = initialVariant ? getColorVariantFrames(initialVariant) : (Array.isArray(product.spinFrames) ? product.spinFrames : []);
  const productImages = initialVariant
    ? [...spinFrames, ...(product.gallery || []).filter(image => image === 'images/nopian_inner_label.png')]
    : (spinFrames.length ? [...spinFrames, ...(product.gallery || []).filter(image => !spinFrames.includes(image))] : product.gallery);
  if (mainImg) mainImg.src = productImages[0] || product.primaryImage;
  if (modelViewer) {
    modelViewer.alt = `โมเดล 3D ${product.name} หมุนและซูมได้`;
    if (product.model3d) modelViewer.setAttribute('src', product.model3d);
    else modelViewer.removeAttribute('src');
  }
  if (viewControls) viewControls.classList.toggle('hidden', !product.model3d);
  const spinStage = document.getElementById('qv-spin-stage');
  const spinHint = document.getElementById('qv-spin-hint');
  if (spinStage) {
    spinStage.dataset.spinFrames = JSON.stringify(spinFrames);
    spinStage.dataset.spinIndex = '0';
    spinStage.classList.toggle('is-spin-enabled', spinFrames.length > 1);
  }
  if (spinHint) {
    spinHint.classList.toggle('hidden', spinFrames.length < 2);
    spinHint.textContent = spinFrames.length >= 5 ? 'DRAG TO ROTATE' : `DRAG TO SWITCH • ${spinFrames.length} VIEWS`;
  }
  setQuickViewDisplayMode(product.model3d ? '3d' : 'photos');
  if (colorControls) colorControls.classList.toggle('hidden', !product.colorVariants?.length);
  if (colorLabel) colorLabel.innerText = initialVariant ? initialVariant.name : '';
  if (embroideryLabel) embroideryLabel.innerText = initialVariant ? `${initialVariant.embroidery} EMBROIDERY` : '';
  if (colorwayEl) colorwayEl.innerText = initialVariant ? initialVariant.name : (product.colorway || 'Pitch Black / Pure White');
  if (colorOptions) {
    colorOptions.innerHTML = (product.colorVariants || []).map((variant, index) => `
      <button type="button" class="qv-color-choice" aria-label="${variant.name} cap with ${variant.embroidery} embroidery" aria-pressed="${index === 0}" title="${variant.name}" style="--cap-color:${variant.capColor};--embroidery-color:${variant.embroideryColor}" onclick="setQuickViewColor('${variant.id}', this)">
        <span class="qv-color-swatch" aria-hidden="true"></span>
        <span class="qv-color-name">${variant.shortName}</span>
      </button>
    `).join('');
  }

  // Thumbs
  if (thumbsContainer) {
    thumbsContainer.innerHTML = productImages.map((imgSrc, idx) => `
      <button onclick="setQuickViewImage('${imgSrc}', this)" aria-label="${imgSrc === 'images/nopian_inner_label.png' ? 'ป้ายและวิธีดูแลด้านในหมวก' : `ภาพสินค้า ${idx + 1}`}" 
              class="w-16 h-16 shrink-0 border ${idx === 0 ? 'border-black' : 'border-[#E5E5E3]'} bg-[#F5F5F3] p-1.5 transition-all">
        <img src="${imgSrc}" alt="${imgSrc === 'images/nopian_inner_label.png' ? 'ป้ายด้านในหมวก NOPIAN' : `${product.name}, ภาพ ${idx + 1}`}" class="w-full h-full object-contain">
      </button>
    `).join('');
  }

  if (modal && content) {
    modal.classList.add('active');
    content.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function htmlSafe(value) { return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char])); }
function openImageZoom() {
  const source = document.getElementById('qv-main-img');
  const modal = document.getElementById('image-zoom-modal');
  const target = document.getElementById('image-zoom-img');
  if (!source?.src || source.style.display === 'none') return;
  target.src = source.src; modal.classList.add('active'); modal.setAttribute('aria-hidden', 'false');
}
function closeImageZoom() { const modal = document.getElementById('image-zoom-modal'); modal?.classList.remove('active'); modal?.setAttribute('aria-hidden', 'true'); }
function openSizeGuide() { const modal = document.getElementById('size-guide-modal'); modal?.classList.add('active'); modal?.setAttribute('aria-hidden', 'false'); }
function closeSizeGuide() { const modal = document.getElementById('size-guide-modal'); modal?.classList.remove('active'); modal?.setAttribute('aria-hidden', 'true'); }

function initProductSpinViewer() {
  const stage = document.getElementById('qv-spin-stage');
  if (!stage || stage.dataset.spinBound) return;
  stage.dataset.spinBound = 'true';

  let lastX = null;
  let accumulatedDelta = 0;
  const showFrame = (step) => {
    const frames = JSON.parse(stage.dataset.spinFrames || '[]');
    if (frames.length < 2) return;
    const current = Number(stage.dataset.spinIndex || 0);
    const next = (current + step + frames.length) % frames.length;
    const thumb = document.querySelector(`#qv-thumbnails button:nth-child(${next + 1})`);
    setQuickViewImage(frames[next], thumb);
  };

  stage.addEventListener('pointerdown', (event) => {
    if (!stage.classList.contains('is-spin-enabled')) return;
    lastX = event.clientX;
    accumulatedDelta = 0;
    stage.classList.add('is-dragging');
    stage.setPointerCapture(event.pointerId);
  });

  stage.addEventListener('pointermove', (event) => {
    if (lastX === null) return;
    accumulatedDelta += event.clientX - lastX;
    lastX = event.clientX;
    while (accumulatedDelta <= -24) {
      showFrame(1);
      accumulatedDelta += 24;
    }
    while (accumulatedDelta >= 24) {
      showFrame(-1);
      accumulatedDelta -= 24;
    }
  });

  const stopDragging = () => {
    lastX = null;
    stage.classList.remove('is-dragging');
  };
  stage.addEventListener('pointerup', stopDragging);
  stage.addEventListener('pointercancel', stopDragging);
  stage.addEventListener('lostpointercapture', stopDragging);
}

function setQuickViewColor(variantId) {
  const product = state.activeQuickViewProduct;
  const variant = product?.colorVariants?.find(item => item.id === variantId);
  if (!variant) return;
  setQuickViewDisplayMode('photos');
  state.activeColorVariantId = variant.id;
  const frames = getColorVariantFrames(variant);
  const stage = document.getElementById('qv-spin-stage');
  const mainImg = document.getElementById('qv-main-img');
  const hint = document.getElementById('qv-spin-hint');
  const thumbs = document.getElementById('qv-thumbnails');
  const colorLabel = document.getElementById('qv-color-label');
  const embroideryLabel = document.getElementById('qv-embroidery-label');
  const colorwayEl = document.getElementById('qv-colorway');
  if (stage) {
    stage.dataset.spinFrames = JSON.stringify(frames);
    stage.dataset.spinIndex = '0';
    stage.classList.add('is-spin-enabled');
    stage.classList.remove('is-dragging');
  }
  if (hint) hint.classList.remove('hidden');
  if (mainImg) mainImg.src = frames[0];
  if (colorLabel) colorLabel.innerText = variant.name;
  if (embroideryLabel) embroideryLabel.innerText = `${variant.embroidery} EMBROIDERY`;
  if (colorwayEl) colorwayEl.innerText = variant.name;
  if (thumbs) {
    const displayImages = [...frames, ...(product.gallery || []).filter(image => image === 'images/nopian_inner_label.png')];
    thumbs.innerHTML = displayImages.map((image, index) => `
      <button onclick="setQuickViewImage('${image}', this)" class="w-16 h-16 shrink-0 border ${index === 0 ? 'border-black' : 'border-[#E5E5E3]'} bg-[#F5F5F3] p-1.5 transition-all">
        <img src="${image}" class="w-full h-full object-contain" alt="${image === 'images/nopian_inner_label.png' ? 'ป้ายด้านในหมวก NOPIAN' : `${variant.name}, angle ${index + 1}`}" >
      </button>
    `).join('');
  }
  document.querySelectorAll('#qv-color-options .qv-color-choice').forEach(button => {
    const selected = button.getAttribute('aria-label').startsWith(variant.name);
    button.setAttribute('aria-pressed', String(selected));
  });
}
function setQuickViewImage(src, btn) {
  setQuickViewDisplayMode('photos');
  const mainImg = document.getElementById('qv-main-img');
  if (mainImg) mainImg.src = src;
  const spinStage = document.getElementById('qv-spin-stage');
  if (spinStage) {
    const frames = JSON.parse(spinStage.dataset.spinFrames || '[]');
    const frameIndex = frames.indexOf(src);
    if (frameIndex >= 0) spinStage.dataset.spinIndex = String(frameIndex);
  }

  const thumbs = document.querySelectorAll('#qv-thumbnails button');
  thumbs.forEach(t => t.classList.replace('border-black', 'border-[#E5E5E3]'));
  if (btn) {
    btn.classList.replace('border-[#E5E5E3]', 'border-black');
  }
}

function setQuickViewDisplayMode(mode) {
  const use3d = mode === '3d' && !!state.activeQuickViewProduct?.model3d;
  const image = document.getElementById('qv-main-img');
  const viewer = document.getElementById('qv-model-viewer');
  const thumbnails = document.getElementById('qv-thumbnails');
  const hint = document.getElementById('qv-spin-hint');
  const photosButton = document.getElementById('qv-photos-mode');
  const modelButton = document.getElementById('qv-3d-mode');
  if (image) image.style.display = use3d ? 'none' : '';
  if (viewer) viewer.style.display = use3d ? 'block' : 'none';
  if (thumbnails) thumbnails.style.display = use3d ? 'none' : '';
  if (hint) hint.style.display = use3d ? 'none' : '';
  photosButton?.classList.toggle('bg-[#171717]', !use3d);
  photosButton?.classList.toggle('text-white', !use3d);
  photosButton?.classList.toggle('border-[#171717]', !use3d);
  modelButton?.classList.toggle('bg-[#171717]', use3d);
  modelButton?.classList.toggle('text-white', use3d);
  modelButton?.classList.toggle('border-[#171717]', use3d);
}

function closeQuickView() {
  const modal = document.getElementById('quickview-modal');
  const content = document.getElementById('quickview-modal-content');
  if (modal && content) {
    modal.classList.remove('active');
    content.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// --- SEARCH ENGINE ---
function initSearch() {
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchModal = document.getElementById('search-modal');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const searchInput = document.getElementById('search-modal-input');
  const searchResults = document.getElementById('search-modal-results');

  if (searchToggleBtn) {
    searchToggleBtn.addEventListener('click', () => {
      if (searchModal) {
        searchModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput?.focus(), 100);
      }
    });
  }

  if (closeSearchBtn) {
    closeSearchBtn.addEventListener('click', closeSearchModal);
  }

  if (searchModal) {
    searchModal.addEventListener('click', (e) => {
      if (e.target === searchModal) closeSearchModal();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();
      if (!searchResults) return;

      if (query.length === 0) {
        searchResults.innerHTML = `
          <p class="text-xs text-[#777777] uppercase tracking-wider py-8 text-center">TYPE TO DISCOVER ARCHIVAL SILHOUETTES</p>
        `;
        return;
      }

      const matches = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.title.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query)
      );

      if (matches.length === 0) {
        searchResults.innerHTML = `
          <p class="text-xs text-[#777777] uppercase tracking-wider py-8 text-center">NO MATCHES FOR "${query}"</p>
        `;
        return;
      }

      searchResults.innerHTML = matches.map(p => `
        <div onclick="closeSearchModal(); openQuickView('${p.id}')" 
             class="flex items-center gap-4 p-3 hover:bg-[#F5F5F3] cursor-pointer transition-colors border-b border-[#F0F0EE]">
          <div class="w-14 h-14 bg-white p-1 flex-shrink-0">
            <img src="${p.primaryImage}" class="w-full h-full object-contain">
          </div>
          <div class="flex-grow">
            <h5 class="text-xs font-bold uppercase text-[#171717]">${p.name}</h5>
            <p class="text-[11px] text-[#777777]">${p.series}</p>
          </div>
        </div>
      `).join('');
    });
  }
}

function closeSearchModal() {
  const searchModal = document.getElementById('search-modal');
  if (searchModal) {
    searchModal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// --- TOAST SYSTEM ---
function showToast(title, message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-item bg-[#111111] text-white px-5 py-3.5 border-l-2 border-white flex items-center justify-between gap-4 min-w-[280px] max-w-sm shadow-xl';
  toast.innerHTML = `
    <div>
      <p class="text-xs font-bold tracking-widest uppercase">${title}</p>
      ${message ? `<p class="text-[11px] text-[#A0A0A0] mt-0.5">${message}</p>` : ''}
    </div>
    <button onclick="this.parentElement.remove()" class="text-[#777777] hover:text-white p-1 text-xs">✕</button>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

// --- SMOOTH SCROLL NAVIGATION ---
function scrollToShop() {
  const el = document.getElementById('shop-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollToCollection() {
  const el = document.getElementById('collection-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function scrollToAbout() {
  const el = document.getElementById('about-section');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}
