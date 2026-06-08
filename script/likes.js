function createSlug(text) {
    return text.toString().toLowerCase().trim().replace(/\s+/g, '-');
}

async function loadProductsByIds(ids) {
    if (!ids.length) return [];
    try {
        const response = await fetch('../database/products.json');
        const products = await response.json();
        const idSet = new Set(ids.map(Number));
        return products.filter((product) => idSet.has(Number(product.id)));
    } catch {
        return [];
    }
}

function renderLikesPage() {
    const user = window.GymsharkAuth.getCurrentUser();
    if (!user) {
        window.GymsharkAuth.openAuthModal('login');
        return;
    }

    const greeting = document.getElementById('likes-user-greeting');
    if (greeting) {
        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);
        greeting.textContent = t('likes.signedIn', { name: `${user.firstName} ${user.lastName}` });
    }

    const likeIds = window.GymsharkStore.getLikes();
    const grid = document.getElementById('likes-grid');
    const empty = document.getElementById('likes-empty');

    if (!likeIds.length) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }

    empty.classList.add('hidden');

    loadProductsByIds(likeIds).then((products) => {
        if (!products.length) {
            grid.innerHTML = '';
            empty.classList.remove('hidden');
            return;
        }

        grid.innerHTML = products
            .map(
                (product) => `
            <article class="product-card group relative">
                <button type="button" class="product-like-btn absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white/90 text-black transition hover:border-black" data-product-id="${product.id}" aria-label="Remove from wishlist"></button>
                <a href="product.html?id=${product.id}&slug=${createSlug(product.name)}">
                    <img src="${product.mainImage}" alt="${product.name}" class="product-image" loading="lazy">
                </a>
                <div class="mt-2">
                    <h3 class="text-xs font-bold uppercase">${product.name}</h3>
                    <p class="text-xs text-gray-600">${product.style || ''}</p>
                    <p class="mt-1 text-xs font-bold">US$${product.price}</p>
                </div>
            </article>`
            )
            .join('');

        grid.querySelectorAll('.product-like-btn').forEach((btn) => {
            window.GymsharkStore.bindLikeButton(btn, btn.dataset.productId);
        });
    });
}

document.addEventListener('gymshark:auth-change', renderLikesPage);
document.addEventListener('gymshark:store-change', renderLikesPage);
document.addEventListener('gymshark:lang-change', () => {
    window.GymsharkI18n?.apply(document);
    renderLikesPage();
});

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        setTimeout(renderLikesPage, 0);
    });
} else {
    setTimeout(renderLikesPage, 0);
}
