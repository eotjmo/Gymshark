(function () {
    let productsCache = [];
    let debounceTimer;

    function createSlug(text) {
        return text.toString().toLowerCase().trim().replace(/\s+/g, '-');
    }

    async function loadProducts() {
        if (productsCache.length) return productsCache;
        try {
            const response = await fetch('../database/products.json');
            productsCache = await response.json();
        } catch {
            productsCache = [];
        }
        return productsCache;
    }

    function searchProducts(query) {
        const normalized = query.trim().toLowerCase();
        if (!normalized) return [];

        return productsCache.filter((product) => {
            const haystack = [product.name, product.style, product.category, ...(product.collection || [])]
                .join(' ')
                .toLowerCase();
            return haystack.includes(normalized);
        });
    }

    function injectSearchOverlay() {
        if (document.getElementById('header-search-overlay')) return;

        document.body.insertAdjacentHTML(
            'beforeend',
            `
        <div id="header-search-overlay" class="fixed inset-0 z-[120] hidden" aria-hidden="true">
            <div id="header-search-backdrop" class="absolute inset-0 bg-black/40 backdrop-blur-[1px]"></div>
            <div class="relative bg-white shadow-xl">
                <div class="mx-auto flex max-w-screen-xl items-center gap-4 px-6 py-4">
                    <svg class="h-4 w-4 shrink-0 text-gray-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input
                        id="header-search-input"
                        type="search"
                        data-i18n-placeholder="search.placeholder" placeholder="What are you looking for today?"
                        class="min-w-0 flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-gray-400"
                        autocomplete="off"
                    >
                    <button type="button" id="header-search-close" class="shrink-0 text-xs font-semibold uppercase tracking-wide text-gray-500 transition hover:text-black" data-i18n="search.close">Close</button>
                </div>
                <div id="header-search-results" class="mx-auto max-h-[min(60vh,420px)] max-w-screen-xl overflow-y-auto border-t border-gray-100 px-6 py-2"></div>
            </div>
        </div>`
        );

        bindSearchEvents();
        window.GymsharkI18n?.apply(document.getElementById('header-search-overlay'));
    }

    function renderResults(query) {
        const container = document.getElementById('header-search-results');
        if (!container) return;

        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        const results = searchProducts(query);

        if (!query.trim()) {
            container.innerHTML = `
                <p class="py-6 text-center text-xs text-gray-400">${t('search.startTyping')}</p>`;
            return;
        }

        if (!results.length) {
            container.innerHTML = `
                <p class="py-8 text-center text-sm text-gray-500">${t('search.noResults', { query: query.trim() })}</p>
                <p class="pb-6 text-center text-xs text-gray-400">${t('search.tryAnother')}</p>`;
            return;
        }

        const limited = results.slice(0, 6);
        container.innerHTML = `
            <p class="py-3 text-[11px] font-semibold uppercase tracking-wide text-gray-400">${results.length === 1 ? t('search.result', { count: results.length }) : t('search.results', { count: results.length })}</p>
            <ul class="divide-y divide-gray-100 pb-4">
                ${limited
                    .map(
                        (product) => `
                    <li>
                        <a href="product.html?id=${product.id}&slug=${createSlug(product.name)}" class="flex items-center gap-4 py-3 transition hover:bg-gray-50">
                            <img src="${product.mainImage}" alt="" class="h-16 w-12 shrink-0 object-cover bg-[#f4f2ef]">
                            <div class="min-w-0 flex-1">
                                <p class="truncate text-xs font-bold uppercase">${product.name}</p>
                                <p class="text-[11px] text-gray-500">${product.style || ''} · ${product.category || ''}</p>
                            </div>
                            <p class="shrink-0 text-xs font-bold">US$${product.price}</p>
                        </a>
                    </li>`
                    )
                    .join('')}
            </ul>
            ${
                results.length > 6
                    ? `<button type="button" id="header-search-view-all" class="mb-4 w-full border border-gray-200 py-3 text-xs font-bold uppercase tracking-wide transition hover:border-black">${t('search.viewAllResults', { count: results.length })}</button>`
                    : ''
            }`;

        document.getElementById('header-search-view-all')?.addEventListener('click', () => {
            goToSearchPage(query);
        });
    }

    function goToSearchPage(query) {
        const params = new URLSearchParams();
        params.set('q', query.trim());
        window.location.href = `search.html?${params.toString()}`;
    }

    function openSearch() {
        injectSearchOverlay();
        const overlay = document.getElementById('header-search-overlay');
        overlay.classList.remove('hidden');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');

        const input = document.getElementById('header-search-input');
        input.value = '';
        renderResults('');
        setTimeout(() => input?.focus(), 50);
    }

    function closeSearch() {
        const overlay = document.getElementById('header-search-overlay');
        if (!overlay) return;
        overlay.classList.add('hidden');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    function bindSearchEvents() {
        const input = document.getElementById('header-search-input');
        const closeBtn = document.getElementById('header-search-close');
        const backdrop = document.getElementById('header-search-backdrop');

        closeBtn?.addEventListener('click', closeSearch);
        backdrop?.addEventListener('click', closeSearch);

        input?.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => renderResults(input.value), 120);
        });

        input?.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' && input.value.trim()) {
                goToSearchPage(input.value);
            }
            if (event.key === 'Escape') {
                closeSearch();
            }
        });
    }

    function bindSearchTrigger() {
        document.querySelectorAll('#header-search-btn, #header-search-btn-mobile').forEach((btn) => {
            btn.addEventListener('click', (event) => {
                event.preventDefault();
                openSearch();
            });
        });
    }

    async function init() {
        await loadProducts();
        bindSearchTrigger();
        document.addEventListener('gymshark:lang-change', () => {
            window.GymsharkI18n?.apply(document.getElementById('header-search-overlay'));
            const input = document.getElementById('header-search-input');
            if (input && !document.getElementById('header-search-overlay')?.classList.contains('hidden')) {
                renderResults(input.value);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkSearch = { openSearch, closeSearch, loadProducts, searchProducts };
})();
