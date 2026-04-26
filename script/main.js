
const promoHeader = document.getElementById('header-first-list');

// HEADER SCROLLING ANIMATION

window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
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
const modalSelectorFirst = document.getElementById(`category-selector-first`);
const modalSelectorSecond = document.getElementById(`category-selector-second`);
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

    const firstItems = categoryID.categories[allKeys[0]].map(element => {
        const items = categoryID.categories[allKeys[0]];
        const listHTML = items.map(itemName => {
            return `<li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1"><a href=""><h2 class="text-xs">${itemName}</h2></a></li>`
        }).join(``);
        return `
        <h2 class="mb-[10px] uppercase text-gray-400 font-bold text-xs">${firstKey}</h2>
        <ul>${listHTML}</ul>
        `;
    }).join('');

    const secondItems = categoryID.categories[allKeys[0]].map(element => {
        const items = categoryID.categories[allKeys[0]];
        const listHTML = items.map(itemName => {
            return `<li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1"><a href=""><h2 class="text-xs">${itemName}</h2></a></li>`
        }).join(``);
        return `
        <h2 class="mb-[10px] uppercase text-gray-400 font-bold text-xs">${secondKey}</h2>
        <ul>${listHTML}</ul>
        `;
    }).join('');


    modalSelectorFirst.innerHTML = `${firstItems}`;
    modalSelectorSecond.innerHTML = `${secondItems};`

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

function renderCollection(products, collectionName, containerSelector) {
    const container = document.querySelector(containerSelector);
    if (!container) return;

    container.innerHTML = ''; 

    products.forEach(product => {
        if (product.collection.includes(collectionName)) {
            const cardHTML = `
            <div class="swiper-slide">
                <div class="product-card">
                    <a href="products.html?id=${product.id}&slug=${createSlug(product.name)}"><img src="${product.mainImage}" alt="${product.name}"></a>
                    
                    <div class="flex justify-between p-1 mt-2"> 
                        <div>
                            <h3 class="text-s uppercase font-bold">${product.name}</h3>
                            <h3 class="text-xs text-gray-800">${product.style}</h3>
                            <p class="text-xs font-bold">US$${product.price}</p>
                        </div>
                        <div>
                            <h3 class="flex text-xs font-bold">
                                <img src="../images/icons/rate.svg" class="w-4" alt="rate">
                                ${product.rate}
                            </h3>
                        </div>
                    </div>
                </div>
            </div>`;
            
            container.insertAdjacentHTML('beforeend', cardHTML);
        }
    });
}

async function loadProducts() {
    const response = await fetch('../database/products.json');
    const products = await response.json();
    renderCollection(products, "New Arrivals", ".swiper-wrapper");
    // initSwiper(); 
}


const swiper = new Swiper('.newArrivalsSwiper', {
    slidesPerView: 4,
    spaceBetween: 20,

    navigation: {
        prevEl:'.wrapper-arrivals-prev',
        nextEl:'.wrapper-arrivals-next'
    }
});

loadCategories()
loadProducts();
createSlug('HELLOwoR ld');