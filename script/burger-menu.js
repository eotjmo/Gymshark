(function () {
    const MOBILE_MQ = window.matchMedia('(max-width: 1023px)');

    function injectMobileMenu() {
        if (document.getElementById('mobile-menu')) return;

        document.body.insertAdjacentHTML(
            'beforeend',
            `
        <div id="mobile-menu" class="fixed inset-0 z-[200] lg:hidden invisible pointer-events-none opacity-0 transition-opacity duration-200" aria-hidden="true">
            <div id="mobile-menu-backdrop" class="absolute inset-0 bg-black/50"></div>
            <aside id="mobile-menu-panel" class="absolute left-0 top-0 flex h-full w-[min(320px,88vw)] max-w-full -translate-x-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-out">
                <div class="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <span class="text-xs font-bold uppercase tracking-widest" data-i18n="mobile.menu">Menu</span>
                    <button type="button" id="mobile-menu-close" class="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-black hover:text-black" data-i18n-aria="aria.closeMenu" aria-label="Close menu">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    </button>
                </div>
                <nav class="flex-1 overflow-y-auto px-5 py-6">
                    <p class="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-400" data-i18n="mobile.shop">Shop</p>
                    <ul class="space-y-1">
                        <li><a href="search.html?category=women" class="mobile-menu-link block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50" data-i18n="nav.women">Women</a></li>
                        <li><a href="search.html?category=men" class="mobile-menu-link block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50" data-i18n="nav.men">Men</a></li>
                        <li><a href="search.html?category=accessories" class="mobile-menu-link block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide text-red-500 transition hover:bg-gray-50" data-i18n="nav.accessories">Accessories</a></li>
                        <li><a href="search.html" class="mobile-menu-link block rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50" data-i18n="mobile.allProducts">All Products</a></li>
                    </ul>
                    <hr class="my-6 border-gray-100">
                    <p class="mb-3 text-[10px] font-bold uppercase tracking-widest text-gray-400" data-i18n="mobile.quickActions">Quick actions</p>
                    <ul class="space-y-1">
                        <li><button type="button" id="mobile-menu-search" class="mobile-menu-link flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50">
                            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                            <span data-i18n="mobile.search">Search</span>
                        </button></li>
                        <li><button type="button" id="mobile-menu-wishlist" class="mobile-menu-link flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50">
                            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg>
                            <span data-i18n="mobile.wishlist">Wishlist</span>
                        </button></li>
                        <li><button type="button" id="mobile-menu-cart" class="mobile-menu-link flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50">
                            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.2236 12.5257C19.6384 9.40452 19.3458 7.84393 18.2349 6.92196C17.124 6 15.5362 6 12.3606 6H11.6394C8.46386 6 6.87608 6 5.76518 6.92196"/><path d="M9 6V5a3 3 0 1 1 6 0v1"/></svg>
                            <span data-i18n="mobile.bag">Bag</span>
                        </button></li>
                        <li><button type="button" id="mobile-menu-account" class="mobile-menu-link flex w-full items-center gap-3 rounded-md px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide transition hover:bg-gray-50">
                            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9.16 10.87C6.45 10.79 4.56 8.84 4.56 6.44 4.56 3.99 6.54 2 9 2c2.45 0 4.44 1.99 4.44 4.44"/><path d="M4.16 14.56C1.74 16.18 1.74 18.82 4.16 20.43c2.75 1.84 7.26 1.84 10.01 0"/></svg>
                            <span data-i18n="mobile.account">Account</span>
                        </button></li>
                    </ul>
                    <hr class="my-6 border-gray-100">
                    <div id="mobile-menu-auth-actions" class="flex flex-col gap-2">
                        <button type="button" data-auth-open="login" class="w-full rounded-full border border-black py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-black hover:text-white" data-i18n="mobile.signIn">Sign in</button>
                        <button type="button" data-auth-open="register" class="w-full rounded-full bg-black py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-800" data-i18n="mobile.createAccount">Create account</button>
                    </div>
                    <p id="mobile-menu-user-greeting" class="hidden text-sm font-semibold text-gray-700"></p>
                </nav>
                <div class="border-t border-gray-100 px-5 py-4">
                    <a href="index.html" class="text-[10px] font-bold uppercase tracking-widest text-gray-500 transition hover:text-black" data-i18n="mobile.home">Gymshark Home</a>
                </div>
            </aside>
        </div>`
        );

        bindMobileMenuEvents();
        window.GymsharkI18n?.apply(document.getElementById('mobile-menu'));
    }

    function openMobileMenu() {
        injectMobileMenu();
        const menu = document.getElementById('mobile-menu');
        const panel = document.getElementById('mobile-menu-panel');
        const burger = document.getElementById('header-burger-btn');

        menu.classList.remove('invisible', 'pointer-events-none', 'opacity-0');
        menu.setAttribute('aria-hidden', 'false');
        panel.classList.remove('-translate-x-full');
        panel.classList.add('translate-x-0');
        burger?.setAttribute('aria-expanded', 'true');
        document.body.classList.add('overflow-hidden');
    }

    function closeMobileMenu() {
        const menu = document.getElementById('mobile-menu');
        const panel = document.getElementById('mobile-menu-panel');
        const burger = document.getElementById('header-burger-btn');
        if (!menu) return;

        menu.classList.add('invisible', 'pointer-events-none', 'opacity-0');
        menu.setAttribute('aria-hidden', 'true');
        panel?.classList.add('-translate-x-full');
        panel?.classList.remove('translate-x-0');
        burger?.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('overflow-hidden');
    }

    function bindMobileMenuEvents() {
        document.getElementById('mobile-menu-close')?.addEventListener('click', closeMobileMenu);
        document.getElementById('mobile-menu-backdrop')?.addEventListener('click', closeMobileMenu);

        document.querySelectorAll('.mobile-menu-link[href]').forEach((link) => {
            link.addEventListener('click', () => closeMobileMenu());
        });

        document.getElementById('mobile-menu-search')?.addEventListener('click', () => {
            closeMobileMenu();
            if (window.GymsharkSearch?.openSearch) {
                window.GymsharkSearch.openSearch();
            } else {
                document.getElementById('header-search-btn-mobile')?.click();
            }
        });

        document.getElementById('mobile-menu-wishlist')?.addEventListener('click', () => {
            closeMobileMenu();
            window.GymsharkAuth?.requireAuth(() => {
                window.location.href = 'likes.html';
            });
        });

        document.getElementById('mobile-menu-cart')?.addEventListener('click', () => {
            closeMobileMenu();
            window.GymsharkAuth?.requireAuth(() => window.GymsharkStore?.openCartDrawer());
        });

        document.getElementById('mobile-menu-account')?.addEventListener('click', () => {
            closeMobileMenu();
            if (window.GymsharkAuth?.isAuthenticated()) {
                window.GymsharkAuth.openAccountMenu?.();
            } else {
                window.GymsharkAuth?.openAuthModal('login');
            }
        });

        document.querySelectorAll('#mobile-menu [data-auth-open]').forEach((btn) => {
            btn.addEventListener('click', () => {
                closeMobileMenu();
                window.GymsharkAuth?.openAuthModal(btn.dataset.authOpen || 'login');
            });
        });
    }

    function bindBurgerButton() {
        document.getElementById('header-burger-btn')?.addEventListener('click', () => {
            const menu = document.getElementById('mobile-menu');
            if (menu?.classList.contains('opacity-0') || menu?.classList.contains('invisible')) {
                openMobileMenu();
            } else {
                closeMobileMenu();
            }
        });
    }

    function initSearchFiltersToggle() {
        const sidebar = document.getElementById('search-filters-sidebar');
        const toggle = document.getElementById('mobile-filters-toggle');
        if (!sidebar || !toggle || toggle.dataset.bound === 'true') return;

        toggle.dataset.bound = 'true';
        toggle.addEventListener('click', () => {
            const isHidden = sidebar.classList.contains('max-lg:hidden');
            sidebar.classList.toggle('max-lg:hidden', !isHidden);
            const labelEl = toggle.querySelector('[data-label]');
            if (labelEl) {
                labelEl.textContent = window.GymsharkI18n?.t(isHidden ? 'mobile.hideFilters' : 'mobile.filterSort') || (isHidden ? 'Hide Filters' : 'Filter & Sort');
            }
            toggle.classList.toggle('border-black', isHidden);
        });
    }

    function updateMobileMenuAuthUI() {
        const authActions = document.getElementById('mobile-menu-auth-actions');
        const greeting = document.getElementById('mobile-menu-user-greeting');
        const user = window.GymsharkAuth?.getCurrentUser?.();

        if (authActions) {
            authActions.classList.toggle('hidden', Boolean(user));
        }
        if (greeting) {
            if (user) {
                greeting.textContent = window.GymsharkI18n?.t('mobile.hi', { name: user.firstName }) || `Hi, ${user.firstName}`;
                greeting.classList.remove('hidden');
            } else {
                greeting.textContent = '';
                greeting.classList.add('hidden');
            }
        }
    }

    function init() {
        injectMobileMenu();
        bindBurgerButton();
        initSearchFiltersToggle();
        updateMobileMenuAuthUI();

        document.addEventListener('gymshark:auth-change', updateMobileMenuAuthUI);
        document.addEventListener('gymshark:lang-change', () => {
            window.GymsharkI18n?.apply(document.getElementById('mobile-menu'));
            updateMobileMenuAuthUI();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeMobileMenu();
        });

        MOBILE_MQ.addEventListener('change', (event) => {
            if (!event.matches) closeMobileMenu();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkBurger = { openMobileMenu, closeMobileMenu };
})();
