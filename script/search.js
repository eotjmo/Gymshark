async function loadProducts(params) {
    
}

// TRIGGERS FOR HEADER CATEGORIES

const productsContainer = document.querySelector('#productsContainer');

let allCategories = [];
let modalWindowScore = false;
let categories;
const categoryTriggers = document.querySelectorAll('[data-category]');
const modal = document.getElementById('header-categories-modal');
const modalContent = document.getElementById('categories-modal-window');
// const modalSelectorFirst = document.getElementById(`category-selector-first`);
// const modalSelectorSecond = document.getElementById(`category-selector-second`);
const modalSelector = document.getElementById(`category-selector`);
const closeZone = document.getElementById('header-categories-close-modal');

async function loadCategories() {
    const categoriesResponse = await fetch ('../database/categories.json');
    categories = await categoriesResponse.json();
        console.log(categories);
    return categories;
}

loadCategories()


let menuTimer;

async function updateModalContent(category) {

    const categoryID = categories.find(item => item.id === category);
    const allKeys = Object.keys(categoryID.categories);
    const firstKey = allKeys[0];
    const secondKey = allKeys[1];
    const translateItem = window.GymsharkI18n?.translateCategoryItem || ((name) => name);
    const translateSection = window.GymsharkI18n?.translateCategorySection || ((key) => key);
    
    const firstItemsArray = categoryID.categories[firstKey];

    const firstListHTML = firstItemsArray.map(itemName => {
        const items = categoryID.categories[allKeys[0]];
            return `
            <li class="py-1 py-1 group flex items-center"><a href="search.html?category=${category}&content=${category}:${createSlug(itemName)}"><h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1">${translateItem(itemName)}</h2></a></li>
            `
            }).join(``);
        const firstItems = `
        <li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs text-black font-bold transition-all duration-100 ease-in-out uppercase group-hover:text-black">${translateSection(firstKey)}</h2></a></li>
        <ul>${firstListHTML}</ul>
    `;

    const secondItemsArray = categoryID.categories[secondKey];

    const secondListHTML = secondItemsArray.map(itemName => {
        const items = categoryID.categories[allKeys[0]];
        return `
            <li class="py-1 py-1 group flex items-center"><a href="search.html?category=${category}&content=${category}:${createSlug(itemName)}"><h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1">${translateItem(itemName)}</h2></a></li>
            `
            }).join(``);
        const secondItems = `
        <li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs text-black font-bold transition-all duration-100 ease-in-out uppercase group-hover:text-black">${translateSection(secondKey)}</h2></a></li>
        <ul>${secondListHTML}</ul>
    `;

    modalSelector.innerHTML = `<div id="category-selector-first">
            ${firstItems}
            </div>
            <div id="category-selector-second">
            ${secondItems}
            </div> `;
    // modalSelectorSecond.innerHTML = `${secondItems};`

    console.log('toggle Category:', categoryID)
};

const openMenu = (e) => {
    clearTimeout(menuTimer);
    const category = e.currentTarget.getAttribute('data-category');

    console.log('Opening:', category);
    modalWindowScore = true;
    updateModalContent(category);
    modal.classList.remove('invisible');
};

const closeMenu = () => {
    menuTimer = setTimeout(() => {
        modal.classList.add('invisible');
        modalWindowScore = false;
    }, 200);
};

categoryTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', openMenu);
    trigger.addEventListener('mouseleave', closeMenu);
});

modal.addEventListener('mouseenter', () => clearTimeout(menuTimer));
modal.addEventListener('mouseleave', closeMenu);

closeZone.addEventListener('mouseenter', () => {
    clearTimeout(menuTimer);
    modalWindowScore = false;
    modal.classList.add('invisible');
});

const promoHeader = document.getElementById('header-first-list');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        promoHeader.classList.remove('h-[40px]', 'opacity-100');
        promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
    } else {
        promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
        promoHeader.classList.add('h-[40px]', 'opacity-300');
    }
});

function createSlug(text) {
    return text.toString().toLowerCase().trim().replace(/\s+/g, '-');
}
// const promoItemsViewBtn = document.querySelector('#promo-items-view-btn');
// const promoItemsText = document.querySelector('#promo-items-text');

// promoItemsViewBtn.addEventListener('click', function() {
//     window.location.href = `${createSlug(promoItemsText)}`
// })

// loadCategories()

function toggleSection(headerElement) {

    const section = headerElement.closest('.sidebar-section');
    const content = section.querySelector('.toggle-content');
    const arrow = headerElement.querySelector('.arrow-icon');

    content.classList.toggle('hidden');
    
    if (content.classList.contains('hidden')) {
        arrow.textContent = '⌄';
    } else {
        arrow.textContent = '⌃';
    }
}

let products = [];
const activeFilters = {
    sortBy: 'relevance',
    category: [],
    categoryContent: [],
    productType: [],
    size: [],
    color: [],
    searchQuery: ''
}

async function loadProducts () {
    try {
        const response = await fetch ('../database/products.json');
        const data = await response.json();
        products = data;
    }
    
    catch (error) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        productsContainer.innerHTML =
            `<p class="p-20 col-span-4 text-center text-red-500">${t('search.downloadError')}</p>`;
    }
}

function renderCards (dataToRender) {
    productsContainer.innerHTML = dataToRender.map(({id, name, price, style, rate, mainImage, category}) => 
        `<div class="product-card group relative">
            <button type="button" class="product-like-btn absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/90 text-black transition hover:border-black" data-product-id="${id}" aria-label="Add to wishlist"></button>
            <a href="./product.html?id=${id}&slug=${createSlug(name)}&category=${encodeURIComponent(category || '')}&style=${encodeURIComponent(style || '')}&price=${encodeURIComponent(price || '')}&image=${encodeURIComponent(mainImage || '')}">
                <img src="${mainImage}" alt="${name}" class="w-full aspect-[3/4] object-cover">
            </a>
            
            <div class="flex justify-between p-1 mt-2"> 
                <div>
                    <h3 class="text-s uppercase font-bold">${name}</h3>
                    <h3 class="text-xs text-gray-800">${style}</h3>
                    <p class="text-xs font-bold">US$${price}</p>
                </div>
                <div class="shrink-0">
                    <h3 class="flex items-center gap-0.5 text-xs font-bold">
                        <img src="../images/icons/rate.svg" class="w-4 h-4 shrink-0" alt="rate">
                        ${rate}
                    </h3>
                </div>
            </div>
        </div>`).join('');

    productsContainer.querySelectorAll('.product-like-btn').forEach((btn) => {
        if (window.GymsharkStore) {
            window.GymsharkStore.bindLikeButton(btn, btn.dataset.productId);
        }
    });
}

let lastFilteredProducts = [];

function applyFiltersAndRender() {
    let filteredProducts = products.filter(product => {
        const categorySlug = createSlug(product.category || '');
        const collectionSlugs = (product.collection || []).map(item => createSlug(item));

        const categoryFilterMatch = activeFilters.category.length === 0
            || activeFilters.category.some(filterValue => {
                if (filterValue === 'sale') {
                    return collectionSlugs.includes('sale');
                }
                if (filterValue === 'accessories') {
                    return categorySlug === 'accessories';
                }
                return categorySlug === filterValue;
            });

        const categoryContentFilterMatch = activeFilters.categoryContent.length === 0
            || activeFilters.categoryContent.some(filterKey => productMatchesScopedCategoryContent(product, filterKey));

        const searchMatch = !activeFilters.searchQuery
            || [product.name, product.style, product.category, ...(product.collection || [])]
                .join(' ')
                .toLowerCase()
                .includes(activeFilters.searchQuery.toLowerCase());

        return categoryFilterMatch && categoryContentFilterMatch && searchMatch;
    });

    if (activeFilters.sortBy === 'price-low') {
        filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
    } else if (activeFilters.sortBy === 'price-high') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
    } else if (activeFilters.sortBy === 'newest') {
        filteredProducts = [...filteredProducts].sort((a, b) => b.id - a.id);
    }

    lastFilteredProducts = filteredProducts;
    const totalPages = Math.max(1, Math.ceil(lastFilteredProducts.length / itemPerPage));

    if (currentPage > totalPages) {
        currentPage = totalPages;
    }
    if (currentPage < 1) {
        currentPage = 1;
    }

    const startIndex = (currentPage - 1) * itemPerPage;
    const paginatedProducts = lastFilteredProducts.slice(startIndex, startIndex + itemPerPage);

    renderCards(paginatedProducts);
    updateProductsMeta(lastFilteredProducts.length);
    updateNoProductsState(lastFilteredProducts.length);
    renderPagination(totalPages);
    syncFiltersToUrl();
}

let currentPage = 1;
const itemPerPage = 16;

function goToPage(pageNumber) {
    const totalPages = Math.max(1, Math.ceil(lastFilteredProducts.length / itemPerPage));
    const nextPage = Math.min(Math.max(1, pageNumber), totalPages);

    if (nextPage === currentPage) {
        return;
    }

    currentPage = nextPage;
    const startIndex = (currentPage - 1) * itemPerPage;
    const paginatedProducts = lastFilteredProducts.slice(startIndex, startIndex + itemPerPage);
    renderCards(paginatedProducts);
    renderPagination(totalPages);
    syncFiltersToUrl();

    const productsSection = document.getElementById('productsContainer');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function renderPagination(totalPages) {
    const pagination = document.getElementById('productsPagination');
    if (!pagination) {
        return;
    }

    if (totalPages <= 1 || lastFilteredProducts.length === 0) {
        pagination.classList.add('hidden');
        pagination.innerHTML = '';
        return;
    }

    pagination.classList.remove('hidden');

    const pageButtons = [];
    for (let page = 1; page <= totalPages; page += 1) {
        const isActive = page === currentPage;
        pageButtons.push(`
            <button
                type="button"
                data-page="${page}"
                class="min-w-9 h-9 px-3 text-sm font-medium border transition-colors ${isActive ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-300 hover:border-black'}"
                ${isActive ? 'aria-current="page"' : ''}
            >${page}</button>
        `);
    }

    const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
    pagination.innerHTML = `
        <button type="button" data-page-action="prev" class="h-9 px-3 text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:border-black transition-colors ${currentPage === 1 ? 'opacity-40 cursor-not-allowed' : ''}" ${currentPage === 1 ? 'disabled' : ''}>${t('search.prev')}</button>
        ${pageButtons.join('')}
        <button type="button" data-page-action="next" class="h-9 px-3 text-sm font-medium border border-gray-300 bg-white text-gray-700 hover:border-black transition-colors ${currentPage === totalPages ? 'opacity-40 cursor-not-allowed' : ''}" ${currentPage === totalPages ? 'disabled' : ''}>${t('search.next')}</button>
        <span class="w-full text-center text-xs text-gray-500 mt-2">${t('search.pageOf', { current: currentPage, total: totalPages })}</span>
    `;

    pagination.querySelectorAll('[data-page]').forEach(button => {
        button.addEventListener('click', () => {
            goToPage(Number(button.dataset.page));
        });
    });

    const prevButton = pagination.querySelector('[data-page-action="prev"]');
    const nextButton = pagination.querySelector('[data-page-action="next"]');

    if (prevButton) {
        prevButton.addEventListener('click', () => goToPage(currentPage - 1));
    }
    if (nextButton) {
        nextButton.addEventListener('click', () => goToPage(currentPage + 1));
    }
}

function resetPagination() {
    currentPage = 1;
}

function getLegacySlugFromUrl() {
    const rawQuery = window.location.search.replace('?', '').trim();
    if (!rawQuery || rawQuery.includes('=')) {
        return '';
    }
    return createSlug(decodeURIComponent(rawQuery));
}

function findParentsForContentSlug(contentSlug) {
    if (!Array.isArray(categories)) {
        return [];
    }

    const normalizedTarget = normalizeCategoryItemSlug(contentSlug);
    const parents = [];

    categories.forEach(categoryBlock => {
        const sections = categoryBlock.categories || {};
        const items = Object.values(sections).flat();
        const hasItem = items.some(itemName => normalizeCategoryItemSlug(createSlug(itemName)) === normalizedTarget);
        if (hasItem) {
            parents.push(categoryBlock.id);
        }
    });

    return parents;
}

function setupInitialFiltersFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const supportedCategories = ['women', 'men', 'accessories', 'sale'];

    activeFilters.category = [];
    activeFilters.categoryContent = [];
    activeFilters.sortBy = 'relevance';
    activeFilters.searchQuery = '';
    currentPage = 1;

    if (!window.location.search.includes('=')) {
        const legacySlug = getLegacySlugFromUrl();
        if (!legacySlug) {
            return;
        }

        if (supportedCategories.includes(legacySlug)) {
            activeFilters.category = [legacySlug];
            return;
        }

        const parents = findParentsForContentSlug(legacySlug);
        if (parents.length === 1) {
            activeFilters.category = [parents[0]];
            activeFilters.categoryContent = [`${parents[0]}:${legacySlug}`];
        } else {
            activeFilters.categoryContent = [legacySlug];
        }
        return;
    }

    const categoryParam = params.get('category');
    if (categoryParam) {
        activeFilters.category = categoryParam
            .split(',')
            .map(item => createSlug(item))
            .filter(item => supportedCategories.includes(item));
    }

    const contentParam = params.get('content');
    if (contentParam) {
        activeFilters.categoryContent = contentParam
            .split(',')
            .map(item => item.trim())
            .filter(Boolean);
    }

    const sortParam = params.get('sort');
    if (sortParam) {
        activeFilters.sortBy = sortParam;
    }

    const qParam = params.get('q');
    if (qParam) {
        activeFilters.searchQuery = qParam.trim();
        const pageTitle = document.getElementById('pageTitle');
        if (pageTitle) {
            const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
            pageTitle.textContent = t('search.searchTitle', { query: qParam.trim().toUpperCase() });
        }
    }

    const pageParam = Number(params.get('page'));
    if (pageParam > 0) {
        currentPage = pageParam;
    }
}

function syncFiltersToUrl() {
    const params = new URLSearchParams();

    if (activeFilters.category.length > 0) {
        params.set('category', activeFilters.category.join(','));
    }

    if (activeFilters.categoryContent.length > 0) {
        params.set('content', activeFilters.categoryContent.join(','));
    }

    if (activeFilters.sortBy && activeFilters.sortBy !== 'relevance') {
        params.set('sort', activeFilters.sortBy);
    }

    if (activeFilters.searchQuery) {
        params.set('q', activeFilters.searchQuery);
    }

    if (currentPage > 1) {
        params.set('page', String(currentPage));
    }

    const query = params.toString();
    const nextUrl = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, '', nextUrl);
}

function syncFilterInputsWithState() {
    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.checked = activeFilters.category.includes(input.value);
    });

    const sortInput = document.querySelector(`input[name="sortBy"][value="${activeFilters.sortBy}"]`);
    if (sortInput) {
        sortInput.checked = true;
    }

    const categoryContentInputs = document.querySelectorAll('input[name="categoryContent"]');
    categoryContentInputs.forEach(input => {
        input.checked = activeFilters.categoryContent.includes(input.value);
    });
}

function updateProductsMeta(filteredCount) {
    const countElement = document.getElementById('productsCount');
    if (countElement) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        countElement.textContent = t('search.productsFound', { count: filteredCount });
    }
}

function updateNoProductsState(filteredCount) {
    const noProductsMessage = document.getElementById('noProductsMessage');
    if (!noProductsMessage) {
        return;
    }

    if (filteredCount === 0) {
        noProductsMessage.classList.remove('hidden');
    } else {
        noProductsMessage.classList.add('hidden');
    }
}

function attachFiltersHandlers() {
    const sortInputs = document.querySelectorAll('input[name="sortBy"]');
    sortInputs.forEach(input => {
        input.addEventListener('change', (event) => {
            activeFilters.sortBy = event.target.value;
            resetPagination();
            applyFiltersAndRender();
        });
    });

    const categoryInputs = document.querySelectorAll('input[name="category"]');
    categoryInputs.forEach(input => {
        input.addEventListener('change', (event) => {
            const { value, checked } = event.target;
            if (checked) {
                if (!activeFilters.category.includes(value)) {
                    activeFilters.category.push(value);
                }
            } else {
                activeFilters.category = activeFilters.category.filter(item => item !== value);
            }
            resetPagination();
            applyFiltersAndRender();
        });
    });

    const clearAllButton = document.getElementById('clearAllFilters');
    if (clearAllButton) {
        clearAllButton.addEventListener('click', () => {
            activeFilters.sortBy = 'relevance';
            activeFilters.category = [];
            activeFilters.categoryContent = [];
            activeFilters.productType = [];
            activeFilters.size = [];
            activeFilters.color = [];
            resetPagination();
            syncFilterInputsWithState();
            applyFiltersAndRender();
        });
    }
}

function normalizeCategoryItemSlug(value) {
    return createSlug(value || '')
        .replace(/&/g, '')
        .replace(/-+/g, '-')
        .replace(/-drop$/, '-drops');
}

function productMatchesScopedCategoryContent(product, filterKey) {
    if (!filterKey) {
        return true;
    }

    if (filterKey.includes(':')) {
        const [parentSlug, contentSlug] = filterKey.split(':');
        const productCategorySlug = createSlug(product.category || '');

        if (parentSlug && productCategorySlug !== parentSlug) {
            return false;
        }

        return productMatchesCategoryContent(product, contentSlug);
    }

    return productMatchesCategoryContent(product, filterKey);
}

function productMatchesCategoryContent(product, itemSlug) {
    const normalizedItemSlug = normalizeCategoryItemSlug(itemSlug);
    const styleSlug = normalizeCategoryItemSlug(product.style || '');
    const nameSlug = normalizeCategoryItemSlug(product.name || '');
    const collectionSlugs = (product.collection || []).map(item => normalizeCategoryItemSlug(item));

    const aliases = {
        't-shirt-tops': ['t-shirt', 'tops'],
        'gym-jackets': ['jacket', 'jackets'],
        'all-socks': ['socks', 'sock'],
        'new-products-drop': ['new-arrivals', 'new-products-drops', 'new-products-drop'],
        'new-products-drops': ['new-arrivals', 'new-products-drop', 'new-products-drops'],
        'best-sellers': ['best-sellers'],
        'underwear-basics': ['underwear', 'basics']
    };

    const aliasCandidates = aliases[normalizedItemSlug] || [];
    const allCandidates = [normalizedItemSlug, ...aliasCandidates];

    return allCandidates.some(candidate =>
        collectionSlugs.includes(candidate) || styleSlug.includes(candidate) || nameSlug.includes(candidate)
    );
}

function renderCategoryContentFilters() {
    const container = document.getElementById('categoryContentFilters');
    if (!container || !Array.isArray(categories)) {
        return;
    }

    const translateNav = window.GymsharkI18n?.translateNavCategory || ((id) => id.toUpperCase());
    const translateItem = window.GymsharkI18n?.translateCategoryItem || ((name) => name);

    const blockHtml = categories.map(categoryBlock => {
        const title = categoryBlock.id ? translateNav(categoryBlock.id).toUpperCase() : 'CATEGORY';
        const sections = categoryBlock.categories || {};
        const mergedItems = Object.values(sections).flat();
        const uniqueItems = [...new Set(mergedItems)];

        const itemsHtml = uniqueItems.map(itemName => {
            const itemSlug = createSlug(itemName);
            const scopedValue = `${categoryBlock.id}:${itemSlug}`;
            return `
                <label class="flex items-center space-x-3 cursor-pointer group">
                    <input type="checkbox" name="categoryContent" value="${scopedValue}" class="w-4 h-4 border-gray-300 rounded text-black accent-black focus:ring-black cursor-pointer">
                    <span class="text-sm text-gray-600 group-hover:text-black transition-colors">${translateItem(itemName)}</span>
                </label>
            `;
        }).join('');

        return `
            <div class="space-y-2">
                <h4 class="text-xs uppercase font-bold text-gray-500 tracking-wider">${title}</h4>
                <div class="flex flex-col space-y-2">${itemsHtml}</div>
            </div>
        `;
    }).join('');

    container.innerHTML = blockHtml;
}

function attachCategoryContentHandlers() {
    const contentInputs = document.querySelectorAll('input[name="categoryContent"]');
    contentInputs.forEach(input => {
        input.addEventListener('change', (event) => {
            const { value, checked } = event.target;
            if (checked) {
                if (!activeFilters.categoryContent.includes(value)) {
                    activeFilters.categoryContent.push(value);
                }
            } else {
                activeFilters.categoryContent = activeFilters.categoryContent.filter(item => item !== value);
            }
            resetPagination();
            applyFiltersAndRender();
        });
    });
}

async function initCategoryContentFilters() {
    renderCategoryContentFilters();
    syncFilterInputsWithState();
    attachCategoryContentHandlers();
}

async function bootstrapSearchPage() {
    await loadCategories();
    await loadProducts();
    setupInitialFiltersFromUrl();
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle && !activeFilters.searchQuery) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        pageTitle.textContent = t('search.pageTitle');
    }
    attachFiltersHandlers();
    await initCategoryContentFilters();
    applyFiltersAndRender();
}

bootstrapSearchPage();

document.addEventListener('gymshark:lang-change', async () => {
    const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
    window.GymsharkI18n?.apply(document);
    const pageTitle = document.getElementById('pageTitle');
    if (pageTitle) {
        pageTitle.textContent = activeFilters.searchQuery
            ? t('search.searchTitle', { query: activeFilters.searchQuery.toUpperCase() })
            : t('search.pageTitle');
    }
    await initCategoryContentFilters();
    applyFiltersAndRender();
    const openCategory = document.querySelector('[data-category]:hover');
    if (openCategory) {
        updateModalContent(openCategory.getAttribute('data-category'));
    }
});

