(function () {
    const LIKES_PREFIX = 'gymshark_likes_';
    const CART_PREFIX = 'gymshark_cart_';

    function getUserId() {
        const user = window.GymsharkAuth?.getCurrentUser();
        return user ? user.id : null;
    }

    function readJson(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function writeJson(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }

    function dispatchStoreChange() {
        document.dispatchEvent(new CustomEvent('gymshark:store-change'));
    }

    function likesKey(userId) {
        return `${LIKES_PREFIX}${userId}`;
    }

    function cartKey(userId) {
        return `${CART_PREFIX}${userId}`;
    }

    function getLikes() {
        const userId = getUserId();
        if (!userId) return [];
        return readJson(likesKey(userId), []);
    }

    function isLiked(productId) {
        return getLikes().includes(Number(productId));
    }

    function toggleLike(productId) {
        const userId = getUserId();
        if (!userId) return false;

        const id = Number(productId);
        const likes = getLikes();
        const index = likes.indexOf(id);
        if (index >= 0) {
            likes.splice(index, 1);
        } else {
            likes.push(id);
        }
        writeJson(likesKey(userId), likes);
        dispatchStoreChange();
        return index < 0;
    }

    function getCart() {
        const userId = getUserId();
        if (!userId) return [];
        return readJson(cartKey(userId), []);
    }

    function getCartCount() {
        return getCart().reduce((sum, item) => sum + (item.quantity || 1), 0);
    }

    function buildCartItemId(productId, size, color) {
        return `${productId}-${size}-${color}`;
    }

    function addToCart(product, options = {}) {
        const userId = getUserId();
        if (!userId) return null;

        const size = options.size || 'M';
        const color = options.color || (product.colors?.[0] || 'Default');
        const itemId = buildCartItemId(product.id, size, color);
        const cart = getCart();
        const existing = cart.find((item) => item.id === itemId);

        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: itemId,
                productId: Number(product.id),
                name: product.name,
                price: product.price,
                size,
                color,
                image: product.mainImage,
                quantity: 1
            });
        }

        writeJson(cartKey(userId), cart);
        dispatchStoreChange();
        return cart;
    }

    function removeFromCart(itemId) {
        const userId = getUserId();
        if (!userId) return;

        const cart = getCart().filter((item) => item.id !== itemId);
        writeJson(cartKey(userId), cart);
        dispatchStoreChange();
    }

    function updateCartQuantity(itemId, quantity) {
        const userId = getUserId();
        if (!userId) return;

        const cart = getCart();
        const item = cart.find((entry) => entry.id === itemId);
        if (!item) return;

        if (quantity <= 0) {
            removeFromCart(itemId);
            return;
        }

        item.quantity = quantity;
        writeJson(cartKey(userId), cart);
        dispatchStoreChange();
    }

    function getCartTotal() {
        return getCart().reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);
    }

    function clearCart() {
        const userId = getUserId();
        if (!userId) return;
        writeJson(cartKey(userId), []);
        dispatchStoreChange();
    }

    function injectCartDrawer() {
        if (document.getElementById('cart-drawer')) return;

        const html = `
        <div id="cart-drawer" class="fixed inset-0 z-[190] hidden" aria-hidden="true">
            <div id="cart-drawer-backdrop" class="absolute inset-0 bg-black/50"></div>
            <aside class="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
                <div class="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                    <h2 class="text-sm font-bold uppercase tracking-wider" data-i18n="cart.yourBag">Your Bag</h2>
                    <button type="button" id="cart-drawer-close" class="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-black" data-i18n-aria="aria.closeBag" aria-label="Close bag">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    </button>
                </div>
                <div id="cart-drawer-items" class="flex-1 overflow-y-auto px-6 py-4"></div>
                <div class="border-t border-gray-200 px-6 py-5">
                    <div class="mb-4 flex items-center justify-between text-sm">
                        <span class="font-semibold uppercase tracking-wide" data-i18n="cart.subtotal">Subtotal</span>
                        <span id="cart-drawer-total" class="font-bold">US$0</span>
                    </div>
                    <button type="button" id="cart-checkout-btn" class="w-full rounded-full bg-black py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-800" data-i18n="cart.checkout">Checkout</button>
                </div>
            </aside>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', html);
        window.GymsharkI18n?.apply(document.getElementById('cart-drawer'));

        document.getElementById('cart-drawer-close')?.addEventListener('click', closeCartDrawer);
        document.getElementById('cart-drawer-backdrop')?.addEventListener('click', closeCartDrawer);
        document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
            window.GymsharkCheckout?.openCheckoutModal();
        });
    }

    function renderCartDrawer() {
        injectCartDrawer();
        const container = document.getElementById('cart-drawer-items');
        const totalEl = document.getElementById('cart-drawer-total');
        if (!container || !totalEl) return;

        const cart = getCart();

        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);

        if (!cart.length) {
            container.innerHTML = `
                <div class="flex h-full flex-col items-center justify-center py-16 text-center">
                    <svg class="mb-4 h-10 w-10 text-gray-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.2236 12.5257C19.6384 9.40452 19.3458 7.84393 18.2349 6.92196C17.124 6 15.5362 6 12.3606 6H11.6394C8.46386 6 6.87608 6 5.76518 6.92196C4.65428 7.84393 4.36167 9.40452 3.77645 12.5257C2.95353 16.9146 2.54207 19.1091 3.74169 20.5545C4.94131 22 7.17402 22 11.6394 22H12.3606C16.826 22 19.0587 22 20.2584 20.5545C20.9543 19.7159 21.108 18.6252 20.9537 17"/><path d="M9 6V5C9 3.34315 10.3431 2 12 2C13.6569 2 15 3.34315 15 5V6"/></svg>
                    <p class="text-sm font-semibold uppercase tracking-wide">${t('cart.empty')}</p>
                    <p class="mt-2 text-xs text-gray-500">${t('cart.emptyHint')}</p>
                </div>`;
            totalEl.textContent = 'US$0';
            return;
        }

        container.innerHTML = cart
            .map(
                (item) => `
            <div class="mb-5 flex gap-4 border-b border-gray-100 pb-5" data-cart-item="${item.id}">
                <a href="product.html?id=${item.productId}" class="block h-24 w-20 shrink-0 overflow-hidden bg-[#f4f2ef]">
                    <img src="${item.image}" alt="${item.name}" class="h-full w-full object-cover">
                </a>
                <div class="flex min-w-0 flex-1 flex-col">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <p class="text-xs font-bold uppercase">${item.name}</p>
                            <p class="mt-1 text-[11px] text-gray-500">${item.color} · ${t('cart.size')} ${item.size}</p>
                        </div>
                        <button type="button" data-remove-cart="${item.id}" class="text-gray-400 transition hover:text-black" aria-label="${t('aria.removeItem')}">
                            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                        </button>
                    </div>
                    <div class="mt-auto flex items-center justify-between pt-3">
                        <div class="flex items-center border border-gray-200">
                            <button type="button" data-cart-qty="${item.id}" data-qty-delta="-1" class="px-2 py-1 text-sm hover:bg-gray-50">−</button>
                            <span class="min-w-[2rem] px-2 text-center text-xs">${item.quantity}</span>
                            <button type="button" data-cart-qty="${item.id}" data-qty-delta="1" class="px-2 py-1 text-sm hover:bg-gray-50">+</button>
                        </div>
                        <p class="text-sm font-bold">US$${(item.price * item.quantity).toFixed(0)}</p>
                    </div>
                </div>
            </div>`
            )
            .join('');

        totalEl.textContent = `US$${getCartTotal().toFixed(0)}`;

        container.querySelectorAll('[data-remove-cart]').forEach((btn) => {
            btn.addEventListener('click', () => removeFromCart(btn.dataset.removeCart));
        });

        container.querySelectorAll('[data-cart-qty]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const item = cart.find((entry) => entry.id === btn.dataset.cartQty);
                if (!item) return;
                updateCartQuantity(item.id, item.quantity + Number(btn.dataset.qtyDelta));
            });
        });

        document.getElementById('cart-checkout-btn')?.addEventListener('click', () => {
            window.GymsharkCheckout?.openCheckoutModal();
        });
    }

    function openCartDrawer() {
        injectCartDrawer();
        renderCartDrawer();
        const drawer = document.getElementById('cart-drawer');
        drawer.classList.remove('hidden');
        drawer.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
    }

    function closeCartDrawer() {
        const drawer = document.getElementById('cart-drawer');
        if (!drawer) return;
        drawer.classList.add('hidden');
        drawer.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
    }

    function updateHeaderBadges() {
        const likesCount = getLikes().length;
        const cartCount = getCartCount();

        document.querySelectorAll('[data-likes-count]').forEach((el) => {
            el.textContent = likesCount > 0 ? String(likesCount) : '';
            el.classList.toggle('hidden', likesCount === 0);
        });

        document.querySelectorAll('[data-cart-count]').forEach((el) => {
            el.textContent = cartCount > 0 ? String(cartCount) : '';
            el.classList.toggle('hidden', cartCount === 0);
        });
    }

    function ensureHeaderBadges() {
        const likesLink = document.getElementById('header-likes');
        if (likesLink && !likesLink.querySelector('[data-likes-count]')) {
            likesLink.classList.add('relative');
            likesLink.insertAdjacentHTML(
                'beforeend',
                '<span data-likes-count class="absolute -right-2 -top-2 hidden flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white"></span>'
            );
        }

        const cartBtn = document.getElementById('header-cart');
        if (cartBtn && !cartBtn.querySelector('[data-cart-count]')) {
            cartBtn.classList.add('relative');
            cartBtn.insertAdjacentHTML(
                'beforeend',
                '<span data-cart-count class="absolute -right-2 -top-2 hidden flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white"></span>'
            );
        }
    }

    function bindHeaderActions() {
        ensureHeaderBadges();

        const likesLink = document.getElementById('header-likes');
        if (likesLink) {
            likesLink.addEventListener('click', (event) => {
                event.preventDefault();
                window.GymsharkAuth.requireAuth(() => {
                    window.location.href = 'likes.html';
                });
            });
        }

        const cartBtn = document.getElementById('header-cart');
        if (cartBtn) {
            cartBtn.addEventListener('click', (event) => {
                event.preventDefault();
                window.GymsharkAuth.requireAuth(() => {
                    openCartDrawer();
                });
            });
        }
    }

    function getLikeButtonSvg(filled) {
        if (filled) {
            return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`;
        }
        return `<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg>`;
    }

    function syncLikeButton(button, productId) {
        if (!button) return;
        const liked = isLiked(productId);
        button.classList.toggle('text-red-500', liked);
        button.classList.toggle('border-red-400', liked);
        button.innerHTML = getLikeButtonSvg(liked);
        button.setAttribute('aria-pressed', liked ? 'true' : 'false');
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        button.setAttribute('aria-label', liked ? t('aria.removeWishlist') : t('aria.addWishlist'));
    }

    function syncAllLikeButtons() {
        document.querySelectorAll('.product-like-btn[data-product-id]').forEach((button) => {
            syncLikeButton(button, button.dataset.productId);
        });
        const wishlistBtn = document.getElementById('product-wishlist-btn');
        if (wishlistBtn?.dataset.productId) {
            syncLikeButton(wishlistBtn, wishlistBtn.dataset.productId);
        }
    }

    function bindLikeButton(button, productId) {
        if (!button || button.dataset.likeBound === 'true') return;
        button.dataset.likeBound = 'true';
        button.dataset.productId = String(productId);
        button.classList.add('product-like-btn');

        syncLikeButton(button, productId);

        button.addEventListener('click', (event) => {
            event.preventDefault();
            event.stopPropagation();
            window.GymsharkAuth.requireAuth(() => {
                toggleLike(productId);
                syncLikeButton(button, productId);
            });
        });
    }

    function showToast(message) {
        let toast = document.getElementById('gymshark-toast');
        if (!toast) {
            document.body.insertAdjacentHTML(
                'beforeend',
                '<div id="gymshark-toast" class="fixed bottom-24 left-1/2 z-[210] -translate-x-1/2 translate-y-4 rounded-full bg-black px-5 py-3 text-xs font-semibold uppercase tracking-wide text-white opacity-0 shadow-lg transition-all duration-300 pointer-events-none"></div>'
            );
            toast = document.getElementById('gymshark-toast');
        }
        toast.textContent = message;
        toast.classList.remove('opacity-0', 'translate-y-4');
        toast.classList.add('opacity-100', 'translate-y-0');
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => {
            toast.classList.add('opacity-0', 'translate-y-4');
            toast.classList.remove('opacity-100', 'translate-y-0');
        }, 2400);
    }

    function init() {
        injectCartDrawer();
        bindHeaderActions();
        updateHeaderBadges();

        document.addEventListener('gymshark:store-change', () => {
            updateHeaderBadges();
            renderCartDrawer();
            syncAllLikeButtons();
        });

        document.addEventListener('gymshark:auth-change', () => {
            updateHeaderBadges();
            renderCartDrawer();
            syncAllLikeButtons();
        });

        document.addEventListener('gymshark:lang-change', () => {
            window.GymsharkI18n?.apply(document.getElementById('cart-drawer'));
            renderCartDrawer();
            syncAllLikeButtons();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkStore = {
        getLikes,
        isLiked,
        toggleLike,
        getCart,
        getCartCount,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        getCartTotal,
        clearCart,
        openCartDrawer,
        closeCartDrawer,
        bindLikeButton,
        showToast,
        updateHeaderBadges,
        syncAllLikeButtons
    };
})();
