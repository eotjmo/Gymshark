const DELIVERY_LABELS = {
    'nova-poshta': 'Nova Poshta',
    ukrposhta: 'Ukrposhta'
};

const PAYMENT_LABELS = {
    cash: 'Cash on delivery',
    card: 'Card payment'
};

function formatDate(iso) {
    try {
        return new Date(iso).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch {
        return iso;
    }
}

function renderOrders() {
    if (!window.GymsharkAuth?.isAuthenticated()) {
        window.GymsharkAuth?.openAuthModal('login');
        return;
    }

    const orders = window.GymsharkCheckout?.getOrders() || [];
    const list = document.getElementById('orders-list');
    const empty = document.getElementById('orders-empty');

    if (!orders.length) {
        list.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }

    empty.classList.add('hidden');
    list.innerHTML = orders
        .map(
            (order) => `
        <article class="rounded-xl border border-gray-200 p-5 transition hover:border-gray-300">
            <div class="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <p class="text-xs font-bold uppercase tracking-wide">${order.id}</p>
                    <p class="mt-1 text-[11px] text-gray-500">${formatDate(order.createdAt)}</p>
                </div>
                <p class="text-sm font-bold">US$${Number(order.total || 0).toFixed(0)}</p>
            </div>
            <div class="mt-4 grid gap-2 text-xs text-gray-600 sm:grid-cols-2">
                <p><span class="font-semibold text-black">Delivery:</span> ${DELIVERY_LABELS[order.delivery] || order.delivery}</p>
                <p><span class="font-semibold text-black">Payment:</span> ${PAYMENT_LABELS[order.payment] || order.payment}</p>
                <p class="sm:col-span-2"><span class="font-semibold text-black">Address:</span> ${order.customer?.city || ''}, ${order.customer?.address || ''}</p>
            </div>
            <ul class="mt-4 divide-y divide-gray-100 border-t border-gray-100 pt-3">
                ${(order.items || [])
                    .map(
                        (item) => `
                    <li class="flex items-center justify-between py-2 text-xs">
                        <span class="font-medium uppercase">${item.name} · ${item.size} · x${item.quantity}</span>
                        <span class="font-bold">US$${(item.price * item.quantity).toFixed(0)}</span>
                    </li>`
                    )
                    .join('')}
            </ul>
        </article>`
        )
        .join('');
}

document.addEventListener('gymshark:auth-change', renderOrders);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(renderOrders, 0));
} else {
    setTimeout(renderOrders, 0);
}
