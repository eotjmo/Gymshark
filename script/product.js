function getDefaultDescription() {
    return window.GymsharkI18n?.t('product.defaultDescription')
        || 'Designed for lifting. This piece is made from soft, stretchy fabric built for comfort in and out of the gym.';
}

const DISPLAY_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'];
const OUT_OF_STOCK_SIZE = '3XL';

let categories = [];
let menuTimer;
let selectedColorIndex = 0;
let selectedSize = null;

const promoHeader = document.getElementById('header-first-list');
const categoryTriggers = document.querySelectorAll('[data-category]');
const modal = document.getElementById('header-categories-modal');
const modalSelector = document.getElementById('category-selector');
const closeZone = document.getElementById('header-categories-close-modal');
const galleryEl = document.getElementById('product-gallery');
const galleryGrid = document.getElementById('product-gallery-grid');
const scrollControl = document.getElementById('gallery-scroll-control');
const scrollThumb = document.getElementById('gallery-scrollbar-thumb');
const scrollTrack = document.getElementById('gallery-scrollbar-track');
const scrollUpBtn = document.getElementById('gallery-scroll-up');
const scrollDownBtn = document.getElementById('gallery-scroll-down');

function createSlug(text) {
    return text.toString().toLowerCase().trim().replace(/\s+/g, '-');
}

function updateHeaderOffset() {
    const header = document.querySelector('header');
    if (!header) return;
    const height = header.offsetHeight;
    document.documentElement.style.setProperty('--product-header-offset', `${height}px`);
}

async function loadCategories() {
    const response = await fetch('../database/categories.json');
    categories = await response.json();
    return categories;
}

async function updateModalContent(category) {
    const categoryID = categories.find((item) => item.id === category);
    if (!categoryID) return;

    const allKeys = Object.keys(categoryID.categories);
    const firstKey = allKeys[0];
    const secondKey = allKeys[1];
    const firstItemsArray = categoryID.categories[firstKey];
    const secondItemsArray = categoryID.categories[secondKey];

    const translateItem = window.GymsharkI18n?.translateCategoryItem || ((name) => name);
    const translateSection = window.GymsharkI18n?.translateCategorySection || ((key) => key);

    const firstListHTML = firstItemsArray
        .map(
            (itemName) => `
            <li class="py-1 group flex items-center">
                <a href="search.html?category=${category}&content=${category}:${createSlug(itemName)}">
                    <h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:translate-x-1">${translateItem(itemName)}</h2>
                </a>
            </li>`
        )
        .join('');

    const secondListHTML = secondItemsArray
        .map(
            (itemName) => `
            <li class="py-1 group flex items-center">
                <a href="search.html?category=${category}&content=${category}:${createSlug(itemName)}">
                    <h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:translate-x-1">${translateItem(itemName)}</h2>
                </a>
            </li>`
        )
        .join('');

    modalSelector.innerHTML = `
        <div id="category-selector-first">
            <li class="py-1 group flex items-center">
                <a href="#"><h2 class="text-xs text-black font-bold uppercase">${translateSection(firstKey)}</h2></a>
            </li>
            <ul>${firstListHTML}</ul>
        </div>
        <div id="category-selector-second">
            <li class="py-1 group flex items-center">
                <a href="#"><h2 class="text-xs text-black font-bold uppercase">${translateSection(secondKey)}</h2></a>
            </li>
            <ul>${secondListHTML}</ul>
        </div>`;
}

function initHeader() {
    const openMenu = (e) => {
        clearTimeout(menuTimer);
        const category = e.currentTarget.getAttribute('data-category');
        updateModalContent(category);
        modal.classList.remove('invisible');
    };

    const closeMenu = () => {
        menuTimer = setTimeout(() => {
            modal.classList.add('invisible');
        }, 200);
    };

    categoryTriggers.forEach((trigger) => {
        trigger.addEventListener('mouseenter', openMenu);
        trigger.addEventListener('mouseleave', closeMenu);
    });

    modal.addEventListener('mouseenter', () => clearTimeout(menuTimer));
    modal.addEventListener('mouseleave', closeMenu);

    closeZone.addEventListener('mouseenter', () => {
        clearTimeout(menuTimer);
        modal.classList.add('invisible');
    });

    if (promoHeader) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                promoHeader.classList.remove('h-[40px]', 'opacity-100');
                promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
            } else {
                promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
                promoHeader.classList.add('h-[40px]', 'opacity-100');
            }
            updateHeaderOffset();
        });
    }


    window.addEventListener('resize', updateHeaderOffset);
    updateHeaderOffset();
}

function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get('id'));
    return Number.isFinite(id) && id > 0 ? id : null;
}

async function fetchProduct() {
    const productId = getProductIdFromUrl();
    const params = new URLSearchParams(window.location.search);

    const fallback = {
        id: productId,
        name: params.get('slug') ? params.get('slug').replace(/-/g, ' ') : 'Product',
        category: params.get('category') || '',
        style: params.get('style') || '',
        price: params.get('price') ? Number(params.get('price')) : null,
        mainImage: params.get('image') || '',
        gallery: [],
        colors: ['Black'],
        sizes: ['S', 'M', 'L', 'XL'],
        collection: [],
        description: ''
    };

    if (!productId) return fallback;

    try {
        const response = await fetch('../database/products.json');
        const products = await response.json();
        const found = products.find((item) => Number(item.id) === productId);
        return found || fallback;
    } catch (error) {
        console.error('Product data loading error:', error);
        return fallback;
    }
}

function buildGalleryImages(product) {
    const gallery = Array.isArray(product.gallery) ? product.gallery.slice(0, 3) : [];
    return [product.mainImage, ...gallery].filter(Boolean);
}

function renderGallery(images, productName) {
    if (!galleryGrid) return;

    galleryGrid.innerHTML = images
        .map(
            (src, index) => `
        <div class="relative min-h-[min(70vh,560px)] lg:min-h-[calc(100vh-var(--product-header-offset,104px))] bg-[#f4f2ef]">
            <img
                src="${src}"
                alt="${productName} — view ${index + 1}"
                class="h-full w-full object-cover object-center"
                loading="${index === 0 ? 'eager' : 'lazy'}"
            />
        </div>`
        )
        .join('');

    requestAnimationFrame(() => {
        initGalleryScrollControl();
    });
}

function initGalleryScrollControl() {
    if (!galleryEl || !scrollThumb || !scrollTrack) return;

    const canScroll = galleryEl.scrollHeight > galleryEl.clientHeight + 4;

    if (scrollControl) {
        scrollControl.classList.toggle('hidden', !canScroll);
        if (canScroll) {
            scrollControl.classList.add('lg:flex');
        } else {
            scrollControl.classList.remove('lg:flex');
        }
    }

    if (!canScroll) return;

    const updateThumb = () => {
        const maxScroll = galleryEl.scrollHeight - galleryEl.clientHeight;
        const ratio = maxScroll > 0 ? galleryEl.scrollTop / maxScroll : 0;
        const trackTravel = scrollTrack.clientHeight - scrollThumb.clientHeight;
        scrollThumb.style.top = `${ratio * trackTravel}px`;
    };

    const scrollStep = () => Math.max(galleryEl.clientHeight * 0.85, 320);

    galleryEl.addEventListener('scroll', updateThumb, { passive: true });
    window.addEventListener('resize', updateThumb);

    scrollUpBtn?.addEventListener('click', () => {
        galleryEl.scrollBy({ top: -scrollStep(), behavior: 'smooth' });
    });

    scrollDownBtn?.addEventListener('click', () => {
        galleryEl.scrollBy({ top: scrollStep(), behavior: 'smooth' });
    });

    updateThumb();
}

function renderColors(colors, imageSrc) {
    const container = document.getElementById('product-colors');
    const label = document.getElementById('product-color-label');
    if (!container || !colors.length) return;

    // container.innerHTML = colors
    //     .map(
    //         (color, index) => `
    //     <button
    //         type="button"
    //         data-color-index="${index}"
    //         class="product-color-btn h-11 w-11 overflow-hidden border-2 p-0 transition ${index === selectedColorIndex ? 'border-black' : 'border-transparent hover:border-gray-400'}"
    //         aria-label="Colour ${color}"
    //         aria-pressed="${index === selectedColorIndex}"
    //     >
    //         <img src="${imageSrc}" alt="" class="h-full w-full object-cover" />
    //     </button>`
    //     )
    //     .join('');

    // label.textContent = colors[selectedColorIndex] || colors[0];

    container.querySelectorAll('.product-color-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedColorIndex = Number(btn.dataset.colorIndex);
            renderColors(colors, imageSrc);
        });
    });
}

function renderSizes(availableSizes) {
    const container = document.getElementById('product-sizes');
    if (!container) return;

    const availableSet = new Set(
        (availableSizes || []).map((size) => size.toString().toUpperCase())
    );

    container.innerHTML = DISPLAY_SIZES.map((size) => {
        const isOutOfStock =
            size === OUT_OF_STOCK_SIZE || !availableSet.has(size.toUpperCase());
        const isSelected = selectedSize === size && !isOutOfStock;

        return `
        <button
            type="button"
            data-size="${size}"
            ${isOutOfStock ? 'disabled' : ''}
            class="product-size-btn relative flex flex-1 min-h-[48px] min-w-0 items-center justify-center border-r border-gray-200 text-xs font-medium last:border-r-0 transition
                ${isOutOfStock ? 'cursor-not-allowed text-gray-400' : 'text-black hover:bg-gray-50'}
                ${isSelected ? 'bg-black text-white hover:bg-black' : ''}"
            aria-label="Size ${size}${isOutOfStock ? ', out of stock' : ''}"
        >
            ${isOutOfStock ? `<span class="line-through">${size}</span>` : size}
            ${
                isOutOfStock
                    ? `<span class="absolute right-1 top-1 text-gray-500" aria-hidden="true">
                        <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
                       </span>`
                    : ''
            }
        </button>`;
    }).join('');

    container.querySelectorAll('.product-size-btn:not(:disabled)').forEach((btn) => {
        btn.addEventListener('click', () => {
            selectedSize = btn.dataset.size;
            renderSizes(availableSizes);
        });
    });
}

async function fetchLookProducts(currentId) {
    try {
        const response = await fetch('../database/products.json');
        const products = await response.json();
        return products.filter((p) => Number(p.id) !== Number(currentId)).slice(0, 2);
    } catch {
        return [];
    }
}

function renderLookSection(products) {
    const container = document.getElementById('product-look-thumbs');
    if (!container) return;

    if (!products.length) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = products
        .map(
            (p) => `
        <a href="product.html?id=${p.id}&slug=${createSlug(p.name)}" class="block w-[72px] shrink-0 overflow-hidden rounded-sm bg-[#f4f2ef]">
            <img src="${p.mainImage}" alt="${p.name}" class="aspect-[3/4] w-full object-cover" loading="lazy" />
        </a>`
        )
        .join('');
}

function renderProductDetails(product) {
    const isNew = (product.collection || []).some(
        (item) => item.toLowerCase() === 'new arrivals'
    );

    const badge = document.getElementById('product-new-badge');
    if (badge) badge.classList.toggle('hidden', !isNew);

    const title = document.getElementById('product-title');
    if (title) title.textContent = (product.name || 'Product').toUpperCase();

    const fit = document.getElementById('product-fit');
    if (fit) fit.textContent = product.style || '';

    const price = document.getElementById('product-price');
    if (price) {
        price.textContent =
            product.price != null && product.price !== ''
                ? `US$${product.price}`
                : '';
    }

    const description = document.getElementById('product-description');
    if (description) {
        description.textContent = product.description?.trim()
            ? product.description
            : getDefaultDescription();
    }

    const xp = document.getElementById('product-xp');
    if (xp && product.price) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        xp.textContent = t('product.xp', { xp: Math.round(product.price * 8) });
    }

    document.title = `${product.name || 'Product'} | Gymshark`;

    const colors = product.colors?.length ? product.colors : ['Black'];
    renderColors(colors, product.mainImage);
    renderSizes(product.sizes);
}

function initProductActions(product) {
    const wishlistBtn = document.getElementById('product-wishlist-btn');
    if (wishlistBtn && window.GymsharkStore) {
        window.GymsharkStore.bindLikeButton(wishlistBtn, product.id);
    }

    const addBtn = document.getElementById('product-add-to-bag-btn');
    if (addBtn && window.GymsharkAuth && window.GymsharkStore) {
        addBtn.addEventListener('click', () => {
            window.GymsharkAuth.requireAuth(() => {
                if (!selectedSize) {
                    window.GymsharkStore.showToast(window.GymsharkI18n?.t('product.selectSizeToast') || 'Please select a size');
                    return;
                }

                const colors = product.colors?.length ? product.colors : ['Black'];
                window.GymsharkStore.addToCart(product, {
                    size: selectedSize,
                    color: colors[selectedColorIndex] || colors[0]
                });
                window.GymsharkStore.showToast(window.GymsharkI18n?.t('product.addedToBag') || 'Added to bag');
            });
        });
    }
}

async function initProductPage() {
    initHeader();
    await loadCategories();

    const product = await fetchProduct();
    const images = buildGalleryImages(product);

    renderGallery(images, product.name);
    renderProductDetails(product);
    initProductActions(product);

    const lookProducts = await fetchLookProducts(product.id);
    renderLookSection(lookProducts);

    const lookCount = document.getElementById('product-look-count');
    if (lookCount) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        lookCount.textContent = t('product.productsCount', { count: lookProducts.length });
    }
}

initProductPage();

document.addEventListener('gymshark:lang-change', async () => {
    window.GymsharkI18n?.apply(document);
    const product = await fetchProduct();
    renderProductDetails(product);
    const lookProducts = await fetchLookProducts(product.id);
    const lookCount = document.getElementById('product-look-count');
    if (lookCount) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        lookCount.textContent = t('product.productsCount', { count: lookProducts.length });
    }
});
