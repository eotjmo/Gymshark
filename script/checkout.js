(function () {
    const ORDERS_PREFIX = 'gymshark_orders_';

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

    function getUserId() {
        return window.GymsharkAuth?.getCurrentUser()?.id || null;
    }

    function ordersKey(userId) {
        return `${ORDERS_PREFIX}${userId}`;
    }

    function getOrders() {
        const userId = getUserId();
        if (!userId) return [];
        return readJson(ordersKey(userId), []);
    }

    function saveOrder(order) {
        const userId = getUserId();
        if (!userId) return;
        const orders = getOrders();
        orders.unshift(order);
        writeJson(ordersKey(userId), orders);
    }

    function injectCheckoutModal() {
        if (document.getElementById('checkout-modal')) return;

        document.body.insertAdjacentHTML(
            'beforeend',
            `
        <div id="checkout-modal" class="fixed inset-0 z-[195] hidden items-center justify-center p-4" aria-hidden="true">
            <div id="checkout-backdrop" class="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
            <div class="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden bg-white shadow-2xl" role="dialog" aria-modal="true">
                <div class="flex items-center justify-between border-b border-gray-200 px-6 py-5">
                    <div>
                        <h2 class="text-sm font-bold uppercase tracking-wider">Checkout</h2>
                        <p class="mt-1 text-xs text-gray-500">Complete your order details below</p>
                    </div>
                    <button type="button" id="checkout-close" class="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-black" aria-label="Close">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                    </button>
                </div>

                <div id="checkout-form-view" class="overflow-y-auto px-6 py-5">
                    <form id="checkout-form" class="space-y-6" novalidate>
                        <section>
                            <h3 class="mb-3 text-[11px] font-bold uppercase tracking-wide text-gray-500">Delivery address</h3>
                            <div class="grid gap-3 sm:grid-cols-2">
                                <div class="sm:col-span-2">
                                    <label for="checkout-name" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600">Full name</label>
                                    <input id="checkout-name" required class="w-full border border-gray-300 px-3 py-3 text-sm outline-none focus:border-black" placeholder="Ivan Petrenko">
                                </div>
                                <div>
                                    <label for="checkout-phone" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600">Phone</label>
                                    <input id="checkout-phone" type="tel" required class="w-full border border-gray-300 px-3 py-3 text-sm outline-none focus:border-black" placeholder="+380 XX XXX XX XX">
                                </div>
                                <div>
                                    <label for="checkout-city" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600">City</label>
                                    <input id="checkout-city" required class="w-full border border-gray-300 px-3 py-3 text-sm outline-none focus:border-black" placeholder="Kyiv">
                                </div>
                                <div class="sm:col-span-2">
                                    <label for="checkout-address" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600">Branch / Address</label>
                                    <input id="checkout-address" required class="w-full border border-gray-300 px-3 py-3 text-sm outline-none focus:border-black" placeholder="Nova Poshta branch #12, vul. Khreshchatyk 1">
                                </div>
                            </div>
                        </section>

                        <section>
                            <h3 class="mb-3 text-[11px] font-bold uppercase tracking-wide text-gray-500">Delivery service</h3>
                            <div class="grid gap-3 sm:grid-cols-2">
                                <label class="checkout-option group cursor-pointer">
                                    <input type="radio" name="delivery" value="nova-poshta" class="peer sr-only" checked>
                                    <div class="flex items-center gap-3 border border-gray-200 p-4 transition peer-checked:border-black peer-checked:bg-gray-50">
                                        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white">NP</span>
                                        <div>
                                            <p class="text-xs font-bold uppercase">Nova Poshta</p>
                                            <p class="text-[11px] text-gray-500">1–2 business days</p>
                                        </div>
                                    </div>
                                </label>
                                <label class="checkout-option group cursor-pointer">
                                    <input type="radio" name="delivery" value="ukrposhta" class="peer sr-only">
                                    <div class="flex items-center gap-3 border border-gray-200 p-4 transition peer-checked:border-black peer-checked:bg-gray-50">
                                        <span class="flex h-10 w-10 items-center justify-center rounded-full bg-yellow-500 text-[10px] font-bold text-black">UP</span>
                                        <div>
                                            <p class="text-xs font-bold uppercase">Ukrposhta</p>
                                            <p class="text-[11px] text-gray-500">2–4 business days</p>
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </section>

                        <section>
                            <h3 class="mb-3 text-[11px] font-bold uppercase tracking-wide text-gray-500">Payment method</h3>
                            <div class="grid gap-3 sm:grid-cols-2">
                                <label class="checkout-option group cursor-pointer">
                                    <input type="radio" name="payment" value="cash" class="peer sr-only" checked>
                                    <div class="flex items-center gap-3 border border-gray-200 p-4 transition peer-checked:border-black peer-checked:bg-gray-50">
                                        <svg class="h-6 w-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg>
                                        <div>
                                            <p class="text-xs font-bold uppercase">Cash</p>
                                            <p class="text-[11px] text-gray-500">Pay on delivery</p>
                                        </div>
                                    </div>
                                </label>
                                <label class="checkout-option group cursor-pointer">
                                    <input type="radio" name="payment" value="card" class="peer sr-only">
                                    <div class="flex items-center gap-3 border border-gray-200 p-4 transition peer-checked:border-black peer-checked:bg-gray-50">
                                        <svg class="h-6 w-6 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
                                        <div>
                                            <p class="text-xs font-bold uppercase">Card</p>
                                            <p class="text-[11px] text-gray-500">Visa / Mastercard</p>
                                        </div>
                                    </div>
                                </label>
                            </div>
                        </section>

                        <div class="rounded-md bg-gray-50 p-4">
                            <div class="flex items-center justify-between text-sm">
                                <span class="font-semibold uppercase tracking-wide">Order total</span>
                                <span id="checkout-total" class="text-lg font-bold">US$0</span>
                            </div>
                            <p id="checkout-items-summary" class="mt-1 text-[11px] text-gray-500"></p>
                        </div>

                        <p id="checkout-error" class="hidden text-xs font-medium text-red-600"></p>
                        <button type="submit" id="checkout-submit" class="w-full rounded-full bg-black py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-800">Place order</button>
                    </form>
                </div>

                <div id="checkout-success-view" class="hidden flex-col items-center px-6 py-12 text-center">
                    <div class="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <svg class="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6 9 17l-5-5"/></svg>
                    </div>
                    <h3 class="text-lg font-bold uppercase tracking-wide">Order placed!</h3>
                    <p id="checkout-success-text" class="mt-2 max-w-sm text-sm text-gray-600"></p>
                    <p id="checkout-order-id" class="mt-4 text-xs font-semibold uppercase tracking-wide text-gray-400"></p>
                    <div class="mt-8 flex flex-wrap justify-center gap-3">
                        <a href="orders.html" class="rounded-full border border-black px-6 py-3 text-xs font-bold uppercase tracking-widest transition hover:bg-black hover:text-white">My orders</a>
                        <button type="button" id="checkout-success-close" class="rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-800">Continue shopping</button>
                    </div>
                </div>
            </div>
        </div>`
        );

        bindCheckoutEvents();
    }

    function prefillCheckoutForm() {
        const user = window.GymsharkAuth?.getCurrentUser();
        const nameInput = document.getElementById('checkout-name');
        if (user && nameInput && !nameInput.value) {
            nameInput.value = `${user.firstName} ${user.lastName}`.trim();
        }
    }

    function updateCheckoutSummary() {
        const cart = window.GymsharkStore?.getCart() || [];
        const total = window.GymsharkStore?.getCartTotal() || 0;
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);

        const totalEl = document.getElementById('checkout-total');
        const summaryEl = document.getElementById('checkout-items-summary');
        if (totalEl) totalEl.textContent = `US$${total.toFixed(0)}`;
        if (summaryEl) summaryEl.textContent = `${count} item${count === 1 ? '' : 's'} in your bag`;
    }

    function showCheckoutError(message) {
        const el = document.getElementById('checkout-error');
        if (!el) return;
        el.textContent = message;
        el.classList.toggle('hidden', !message);
    }

    function openCheckoutModal() {
        const cart = window.GymsharkStore?.getCart() || [];
        if (!cart.length) {
            window.GymsharkStore?.showToast('Your bag is empty');
            return;
        }

        injectCheckoutModal();
        prefillCheckoutForm();
        updateCheckoutSummary();

        document.getElementById('checkout-form-view')?.classList.remove('hidden');
        const successView = document.getElementById('checkout-success-view');
        successView?.classList.add('hidden');
        successView?.classList.remove('flex');
        showCheckoutError('');

        const modal = document.getElementById('checkout-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
    }

    function closeCheckoutModal() {
        const modal = document.getElementById('checkout-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
        document.getElementById('checkout-form')?.reset();
        showCheckoutError('');
    }

    function showSuccess(order) {
        document.getElementById('checkout-form-view')?.classList.add('hidden');
        const successView = document.getElementById('checkout-success-view');
        successView?.classList.remove('hidden');
        successView?.classList.add('flex');

        const deliveryLabels = { 'nova-poshta': 'Nova Poshta', ukrposhta: 'Ukrposhta' };
        const paymentLabels = { cash: 'Cash on delivery', card: 'Card payment' };

        document.getElementById('checkout-success-text').textContent =
            `Your order will be delivered via ${deliveryLabels[order.delivery] || order.delivery} to ${order.city}. Payment: ${paymentLabels[order.payment] || order.payment}.`;
        document.getElementById('checkout-order-id').textContent = `Order #${order.id}`;
    }

    function bindCheckoutEvents() {
        document.getElementById('checkout-close')?.addEventListener('click', closeCheckoutModal);
        document.getElementById('checkout-backdrop')?.addEventListener('click', closeCheckoutModal);
        document.getElementById('checkout-success-close')?.addEventListener('click', closeCheckoutModal);

        document.getElementById('checkout-form')?.addEventListener('submit', (event) => {
            event.preventDefault();
            showCheckoutError('');

            const name = document.getElementById('checkout-name').value.trim();
            const phone = document.getElementById('checkout-phone').value.trim();
            const city = document.getElementById('checkout-city').value.trim();
            const address = document.getElementById('checkout-address').value.trim();
            const delivery = document.querySelector('input[name="delivery"]:checked')?.value;
            const payment = document.querySelector('input[name="payment"]:checked')?.value;
            const cart = window.GymsharkStore?.getCart() || [];

            if (!name || !phone || !city || !address) {
                showCheckoutError('Please fill in all delivery fields.');
                return;
            }

            const order = {
                id: `GS-${Date.now().toString(36).toUpperCase()}`,
                createdAt: new Date().toISOString(),
                customer: { name, phone, city, address },
                delivery,
                payment,
                items: cart.map((item) => ({ ...item })),
                total: window.GymsharkStore.getCartTotal()
            };

            saveOrder(order);
            window.GymsharkStore.clearCart();
            window.GymsharkStore.closeCartDrawer();
            showSuccess(order);
            window.GymsharkStore.showToast('Order placed successfully');
        });
    }

    function init() {
        injectCheckoutModal();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkCheckout = {
        openCheckoutModal,
        closeCheckoutModal,
        getOrders,
        saveOrder
    };
})();
