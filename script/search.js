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
    
    const firstItemsArray = categoryID.categories[firstKey];

    const firstListHTML = firstItemsArray.map(itemName => {
        const items = categoryID.categories[allKeys[0]];
            return `
            <li class="py-1 py-1 group flex items-center"><a href="search.html?${createSlug(itemName)}"><h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1">${itemName}</h2></a></li>
            `
            }).join(``);
        const firstItems = `
        <li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs text-black font-bold transition-all duration-100 ease-in-out uppercase group-hover:text-black">${firstKey}</h2></a></li>
        <ul>${firstListHTML}</ul>
    `;

    const secondItemsArray = categoryID.categories[secondKey];

    const secondListHTML = secondItemsArray.map(itemName => {
        const items = categoryID.categories[allKeys[0]];
        return `
            <li class="py-1 py-1 group flex items-center"><a href="search.html?${createSlug(itemName)}"><h2 class="text-xs text-black transition-all duration-100 ease-in-out group-hover:text-black group-hover:translate-x-1">${itemName}</h2></a></li>
            `
            }).join(``);
        const secondItems = `
        <li class="py-1 py-1 group flex items-center"><a href=""><h2 class="text-xs text-black font-bold transition-all duration-100 ease-in-out uppercase group-hover:text-black">${secondKey}</h2></a></li>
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
    modalWindowScore = false;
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

const promoHeader = document.getElementById('header-first-list');

window.addEventListener('scroll', () => {
    if 
    (!modalWindowScore) {
         if (window.scrollY > 50) {
            promoHeader.classList.remove('h-[40px]', 'opacity-100')
            promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
        } else {
            promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
            promoHeader.classList.add('h-[40px]', 'opacity-300')
        }
    } else if 
        (modalWindowScore) {
            promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
            promoHeader.classList.add('h-[40px]', 'opacity-300')
        }
})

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
    // Находим контент, который идет сразу за заголовком (внутри родительского div)
    const section = headerElement.closest('.sidebar-section');
    const content = section.querySelector('.toggle-content');
    const arrow = headerElement.querySelector('.arrow-icon');

    // Переключаем видимость
    content.classList.toggle('hidden');

    // Меняем иконку (если контент скрыт — стрелка вниз, если открыт — вверх)
    if (content.classList.contains('hidden')) {
        arrow.textContent = '⌄';
    } else {
        arrow.textContent = '⌃';
    }
}

async function loadProducts () {
    const response = await fetch ('../database/products.json');
    const products = await response.json();
    console.log(products);
}

loadProducts();