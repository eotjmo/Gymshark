
const promoHeader = document.getElementById('header-first-list');

// HEADER SCROLLING ANIMATION

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        promoHeader.classList.remove('h-[40px]', 'opacity-100')
        promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
    } else {
        promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
        promoHeader.classList.add('h-[40px]', 'opacity-300')
    }
})

// TRIGGERS FOR HEADER CATEGORIES

let allCategories = [];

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
    updateModalContent(category);
    
    modal.classList.remove('invisible');
};

const closeMenu = () => {
    menuTimer = setTimeout(() => {
        modal.classList.add('invisible');
    }, 200);
};

categoryTriggers.forEach(trigger => {
    trigger.addEventListener('mouseenter', openMenu);
    trigger.addEventListener('mouseleave', closeMenu);
});

modal.addEventListener('mouseenter', () => clearTimeout(menuTimer));
modal.addEventListener('mouseleave', closeMenu);

closeZone.addEventListener('mouseenter', () => {
    modal.classList.add('invisible');
});

// PRODUCTS

function createSlug(text) {
    return text.toString().toLowerCase().trim().replace(/\s+/g, '-');
}
const promoItemsViewBtn = document.querySelector('#promo-items-view-btn');
const promoItemsText = document.querySelector('#promo-items-text');

promoItemsViewBtn.addEventListener('click', function() {
    window.location.href = `${createSlug(promoItemsText)}`
})

function renderCollection(products, collectionName, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = '';

    products.forEach((product) => {
        if (product.collection.includes(collectionName)) {
            const cardHTML = `
            <div class="swiper-slide">
                <div class="product-card group relative">
                    <button type="button" class="product-like-btn absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-gray-300 bg-white/90 text-black transition hover:border-black" data-product-id="${product.id}" aria-label="Add to wishlist"></button>
                    <a href="product.html?id=${product.id}&slug=${createSlug(product.name)}"><img src="${product.mainImage}" alt="${product.name}" class="w-full aspect-[3/4] object-cover"></a>
                    
                    <div class="flex justify-between p-1 mt-2"> 
                        <div>
                            <h3 class="text-s uppercase font-bold">${product.name}</h3>
                            <h3 class="text-xs text-gray-800">${product.style}</h3>
                            <p class="text-xs font-bold">US$${product.price}</p>
                        </div>
                        <div class="shrink-0">
                            <h3 class="flex items-center gap-0.5 text-xs font-bold">
                                <img src="../images/icons/rate.svg" class="w-4 h-4 shrink-0" alt="rate">
                                ${product.rate}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>`;

            container.insertAdjacentHTML('beforeend', cardHTML);
        }
    });

    container.querySelectorAll('.product-like-btn').forEach((btn) => {
        if (window.GymsharkStore) {
            window.GymsharkStore.bindLikeButton(btn, btn.dataset.productId);
        }
    });
}

async function loadProducts() {
    const response = await fetch('../database/products.json');
    const products = await response.json();
    renderCollection(products, "New Arrivals", ".swiper-wrapper");
}

function searchProducts(products, query) {
    return products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.style.toLowerCase().includes(query.toLowerCase())
    );
}

const swiper = new Swiper('.newArrivalsSwiper', {
    slidesPerView: 1.15,
    spaceBetween: 12,
    breakpoints: {
        480: { slidesPerView: 2, spaceBetween: 16 },
        768: { slidesPerView: 3, spaceBetween: 20 },
        1024: { slidesPerView: 4, spaceBetween: 20 }
    },
    navigation: {
        prevEl:'.wrapper-arrivals-prev',
        nextEl:'.wrapper-arrivals-next'
    }
});

loadCategories()
loadProducts();
createSlug('HELLOwoR ld');

document.addEventListener('gymshark:lang-change', () => {
    const openCategory = document.querySelector('[data-category]:hover');
    if (openCategory) {
        updateModalContent(openCategory.getAttribute('data-category'));
    }
});