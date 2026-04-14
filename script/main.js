
const promoHeader = document.getElementById('header-first-list');

// HEADER SCROLLING ANIMATION

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        promoHeader.classList.remove('h-[40px]', 'opacity-100')
        promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
        console.log('hi')
    } else {
        promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
        promoHeader.classList.add('h-[40px]', 'opacity-100')
        console.log('hello')
    }
})

// SWIPERS

const swiper = new Swiper('.mySwiper', {
    slidesPerView: 4,
    spaceBetween: 20,

    navigation: {
        prevEl:'.wrapper-arrivals-prev',
        nextEl:'.wrapper-arrivals-next'
    }
});


// PRODUCTS
async function loadProducts() {
    const response = await fetch('../database/products.json');
    console.log(response);
    const products = response.json();
    console.log(products);
}

loadProducts();
