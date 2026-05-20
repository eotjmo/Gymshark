async function loadProducts(params) {
    
}


const promoHeader = document.getElementById('header-first-list');

window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        promoHeader.classList.remove('h-[40px]', 'opacity-100')
        promoHeader.classList.add('h-0', 'opacity-0', 'py-0');
    } else {
        promoHeader.classList.remove('h-0', 'opacity-0', 'py-0');
        promoHeader.classList.add('h-[40px]', 'opacity-300')
    }
})