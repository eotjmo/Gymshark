(function () {
    const LANG_KEY = 'gymshark_lang';
    const SUPPORTED = ['en', 'uk'];

    const translations = {
        en: {
            'lang.label': 'EN',
            'lang.switch': 'Switch language',
            'promo.short': '10% off your first order — sign up to our emails ✉️',
            'promo.full': 'Get 10% off your first order when you sign up to our emails ✉️',
            'nav.women': 'Women',
            'nav.men': 'Men',
            'nav.accessories': 'Accessories',
            'search.placeholder': 'What are you looking for today?',
            'aria.openMenu': 'Open menu',
            'aria.closeMenu': 'Close menu',
            'aria.search': 'Search',
            'aria.close': 'Close',
            'aria.account': 'Account',
            'aria.wishlist': 'Wishlist',
            'aria.bag': 'Bag',
            'aria.closeBag': 'Close bag',
            'aria.removeItem': 'Remove item',
            'aria.addWishlist': 'Add to wishlist',
            'aria.removeWishlist': 'Remove from wishlist',
            'aria.shareProduct': 'Share product',
            'aria.scrollGalleryUp': 'Scroll gallery up',
            'aria.scrollGalleryDown': 'Scroll gallery down',
            'aria.openChat': 'Open chat',
            'banner.title': 'SELECT YOUR PRODUCT',
            'banner.forMen': 'FOR MEN',
            'banner.forWomen': 'FOR WOMEN',
            'home.newArrivals': 'NEW ARRIVALS',
            'home.viewAll': 'View All',
            'prefooter.h1.workout': 'Workout Clothes & Gym Clothes',
            'prefooter.p.workout1': 'Workout Clothes designed to help you become your personal best. Because when it comes to performing at your max, there should be no obstacles – least of all your workout clothes.',
            'prefooter.p.workout2': "Our Men's Workout Clothes feature sweat wicking workout shirts and tank tops, gym shorts, sweatpants and more. Whilst our Women's Workout Clothes are designed for a range of movements and feature sophisticated seamless technology, clever contouring and durable, quick-dry sweat wicking fabrics on leggings, sports bras and more.",
            'prefooter.p.workout3': "An obsession with lifting is what started this brand, and we haven't forgotten our roots. Our Women's and Men's Bodybuilding clothes feature classic styles, with modern cuts and innovative fabrics to help you raise the bar.",
            'prefooter.h1.weightroom': 'Gym Clothes built in the weight room',
            'prefooter.p.weightroom1': "Our legacy was built in the weight room. Gymshark was founded with a love for training and that passion continues into all our gym clothes today. You'll find the latest innovation in gym clothing and accessories to help you perform at your best and recover in style.",
            'prefooter.p.weightroom2': "Functional and comfortable, we create workout clothing you'll sweat in. Since 2012, we've designed and created the workout clothes we want to wear, because training and its people are what we know best.",
            'prefooter.h1.activewear': 'Activewear & Athleisure',
            'prefooter.p.activewear1': "Our legacy was built in the weight room. Gymshark was founded with a love for training and that passion continues into all our gym clothes today. You'll find the latest innovation in gym clothing and accessories to help you perform at your best and recover in style.",
            'prefooter.p.activewear2': "Functional and comfortable, we create workout clothing you'll sweat in. Since 2012, we've designed and created the workout clothes we want to wear, because training and its people are what we k",
            'prefooter.h1.more': 'More than your best workout clothing',
            'prefooter.p.more1': "Our legacy was built in the weight room. Gymshark was founded with a love for training and that passion continues into all our gym clothes today. You'll find the latest innovation in gym clothing and accessories to help you perform at your best and recover in style.",
            'prefooter.p.more2': "Functional and comfortable, we create workout clothing you'll sweat in. Since 2012, we've designed and created the workout clothes we want to wear, because training and its people are what we k",
            'footer.help': 'HELP',
            'footer.faq': 'FAQ',
            'footer.delivery': 'Delivery Information',
            'footer.returns': 'Returns Policy',
            'footer.makeReturn': 'Make A Return',
            'footer.orders': 'Orders',
            'footer.submitFake': 'Submit a Fake',
            'footer.myAccount': 'MY ACCOUNT',
            'footer.login': 'Login',
            'footer.register': 'Register',
            'footer.pages': 'PAGES',
            'footer.central': 'Gymshark Central',
            'footer.loyalty': 'Gymshark Loyalty',
            'footer.careers': 'Careers',
            'footer.about': 'About Us',
            'footer.student': 'Student Discount',
            'footer.trainingApp': 'Training App',
            'footer.factory': 'Factory List',
            'footer.copyright': '© 2026 | Gymshark Limited | All Rights Reserved. | We Do Gym.',
            'footer.terms': 'Terms and Conditions',
            'footer.termsUse': 'Terms of Use',
            'footer.privacy': 'Privacy Notice',
            'footer.cookies': 'Cookie Policy',
            'footer.slavery': 'Modern Slavery',
            'mobile.menu': 'Menu',
            'mobile.shop': 'Shop',
            'mobile.allProducts': 'All Products',
            'mobile.quickActions': 'Quick actions',
            'mobile.search': 'Search',
            'mobile.wishlist': 'Wishlist',
            'mobile.bag': 'Bag',
            'mobile.account': 'Account',
            'mobile.signIn': 'Sign in',
            'mobile.createAccount': 'Create account',
            'mobile.home': 'Gymshark Home',
            'mobile.hi': 'Hi, {name}',
            'mobile.hideFilters': 'Hide Filters',
            'mobile.filterSort': 'Filter & Sort',
            'auth.welcome': 'Welcome Back',
            'auth.signInSubtitle': 'Sign in to save items and checkout faster.',
            'auth.signIn': 'Sign In',
            'auth.register': 'Register',
            'auth.createAccount': 'Create Account',
            'auth.createSubtitle': 'Join the herd and unlock wishlist & checkout.',
            'auth.firstName': 'First name',
            'auth.lastName': 'Last name',
            'auth.email': 'Email',
            'auth.password': 'Password',
            'auth.demo': 'Demo account:',
            'account.wishlist': 'Wishlist',
            'account.orders': 'My orders',
            'account.signOut': 'Sign out',
            'account.signOutConfirm': 'Are you sure you want to sign out?',
            'account.cancel': 'Cancel',
            'cart.yourBag': 'Your Bag',
            'cart.subtotal': 'Subtotal',
            'cart.checkout': 'Checkout',
            'cart.empty': 'Your bag is empty',
            'cart.emptyHint': 'Add items to get started.',
            'cart.size': 'Size',
            'checkout.title': 'Checkout',
            'checkout.subtitle': 'Complete your order details below',
            'checkout.deliveryAddress': 'Delivery address',
            'checkout.fullName': 'Full name',
            'checkout.phone': 'Phone',
            'checkout.city': 'City',
            'checkout.address': 'Branch / Address',
            'checkout.deliveryService': 'Delivery service',
            'checkout.novaPoshta': 'Nova Poshta',
            'checkout.ukrposhta': 'Ukrposhta',
            'checkout.days12': '1–2 business days',
            'checkout.days24': '2–4 business days',
            'checkout.paymentMethod': 'Payment method',
            'checkout.cash': 'Cash',
            'checkout.payOnDelivery': 'Pay on delivery',
            'checkout.card': 'Card',
            'checkout.cardTypes': 'Visa / Mastercard',
            'checkout.orderTotal': 'Order total',
            'checkout.placeOrder': 'Place order',
            'checkout.orderPlaced': 'Order placed!',
            'checkout.myOrders': 'My orders',
            'checkout.continueShopping': 'Continue shopping',
            'checkout.itemsInBag': '{count} item in your bag',
            'checkout.itemsInBag_plural': '{count} items in your bag',
            'checkout.successDelivery': 'Your order will be delivered via {delivery} to {city}. Payment: {payment}.',
            'checkout.orderId': 'Order #{id}',
            'checkout.cashOnDelivery': 'Cash on delivery',
            'checkout.cardPayment': 'Card payment',
            'search.startTyping': 'Start typing to search products…',
            'search.noResults': 'No products found for "{query}"',
            'search.tryAnother': 'Try another keyword or browse all products.',
            'search.result': '{count} result',
            'search.results': '{count} results',
            'search.viewAllResults': 'View all {count} results',
            'search.close': 'Close',
            'search.pageTitle': 'GYMSHARK PRODUCTS',
            'search.productsFound': '{count} Products found',
            'search.tagline': "Brand new drops, brand new reasons to go gym. You're welcome.",
            'search.filterSort': 'Filter & Sort',
            'search.clearAll': 'Clear All',
            'search.sortBy': 'Sort By',
            'search.relevancy': 'Relevancy',
            'search.priceLow': 'Price: Low to High',
            'search.priceHigh': 'Price: High to Low',
            'search.newest': 'Newest',
            'search.categoryContent': 'Category Content',
            'search.noProducts': 'No products found. Try changing your filters.',
            'search.prev': 'Prev',
            'search.next': 'Next',
            'search.pageOf': 'Page {current} of {total}',
            'search.searchTitle': 'SEARCH: "{query}"',
            'search.downloadError': 'Downloading error. <br> Please, try to refresh the page.',
            'product.new': 'NEW',
            'product.learnMore': 'Learn more',
            'product.builtHistory': 'Built to make history',
            'product.gslc': "GSLC. Shape the new era in the premium lifter's collection.",
            'product.selectSize': 'Select a size',
            'product.sizeGuide': 'Size Guide',
            'product.addToBag': 'Add to bag',
            'product.rewards': 'Unlock Access to Exclusive Rewards & Benefits',
            'product.deliveryInfo': 'Prices & thresholds vary. Refer to our delivery information',
            'product.express': 'Express Delivery Available',
            'product.getLook': 'Get the look',
            'product.productsCount': '{count} Products',
            'product.defaultDescription': 'Designed for lifting. This piece is made from soft, stretchy fabric built for comfort in and out of the gym.',
            'product.selectSizeToast': 'Please select a size',
            'product.addedToBag': 'Added to bag',
            'product.xp': 'Purchasing this product earns {xp}XP',
            'likes.title': 'Your Wishlist',
            'likes.signedIn': 'Signed in as {name}',
            'likes.empty': 'No saved items yet',
            'likes.emptyHint': 'Tap the heart on any product to save it here.',
            'likes.shopNow': 'Shop now',
            'likes.home': '← Home',
            'orders.title': 'My Orders',
            'orders.subtitle': 'Track your recent purchases and delivery details.',
            'orders.empty': 'No orders yet',
            'orders.emptyHint': 'Your completed orders will appear here.',
            'orders.startShopping': 'Start shopping',
            'orders.delivery': 'Delivery:',
            'orders.payment': 'Payment:',
            'orders.address': 'Address:',
            'toast.signedOut': 'Signed out successfully',
            'toast.bagEmpty': 'Your bag is empty',
            'toast.orderPlaced': 'Order placed successfully',
            'error.invalidCredentials': 'Invalid email or password.',
            'error.nameRequired': 'Please enter your first and last name.',
            'error.passwordShort': 'Password must be at least 6 characters.',
            'error.emailExists': 'An account with this email already exists.',
            'error.generic': 'Something went wrong. Please try again.',
            'error.checkoutFields': 'Please fill in all delivery fields.',
            'cat.trending': 'trending',
            'cat.products': 'products',
            'cat.running': 'Running',
            'cat.bestSellers': 'Best Sellers',
            'cat.newDrop': 'New Products Drop',
            'cat.tShirtTops': 'T-Shirt & Tops',
            'cat.shorts': 'Shorts',
            'cat.pants': 'Pants',
            'cat.gymJackets': 'Gym Jackets',
            'cat.bodySuits': 'BodySuits',
            'cat.underwearBasics': 'Underwear & Basics',
            'cat.allSocks': 'All Socks',
            'cat.bananaSuit': 'Banana Suit',
            'cat.bags': 'Bags',
            'cat.equipment': 'Equipment',
            'cat.socks': 'Socks',
            'cat.underwear': 'Underwear',
            'cat.headwear': 'Headwear',
            'title.home': 'Gymshark | Official Store',
            'title.search': 'Search Products | Gymshark',
            'title.product': 'Product | Gymshark',
            'title.wishlist': 'Wishlist | Gymshark',
            'title.orders': 'My Orders | Gymshark'
        },
        uk: {
            'lang.label': 'UA',
            'lang.switch': 'Змінити мову',
            'promo.short': 'Знижка 10% на перше замовлення — підпишіться на нашу розсилку ✉️',
            'promo.full': 'Отримайте 10% знижки на перше замовлення, підписавшись на нашу розсилку ✉️',
            'nav.women': 'Жінкам',
            'nav.men': 'Чоловікам',
            'nav.accessories': 'Аксесуари',
            'search.placeholder': 'Що ви шукаєте сьогодні?',
            'aria.openMenu': 'Відкрити меню',
            'aria.closeMenu': 'Закрити меню',
            'aria.search': 'Пошук',
            'aria.close': 'Закрити',
            'aria.account': 'Обліковий запис',
            'aria.wishlist': 'Список бажань',
            'aria.bag': 'Кошик',
            'aria.closeBag': 'Закрити кошик',
            'aria.removeItem': 'Видалити товар',
            'aria.addWishlist': 'Додати до списку бажань',
            'aria.removeWishlist': 'Видалити зі списку бажань',
            'aria.shareProduct': 'Поділитися товаром',
            'aria.scrollGalleryUp': 'Прокрутити галерею вгору',
            'aria.scrollGalleryDown': 'Прокрутити галерею вниз',
            'aria.openChat': 'Відкрити чат',
            'banner.title': 'ОБЕРІТЬ СВІЙ ТОВАР',
            'banner.forMen': 'ДЛЯ ЧОЛОВІКІВ',
            'banner.forWomen': 'ДЛЯ ЖІНОК',
            'home.newArrivals': 'НОВИНКИ',
            'home.viewAll': 'Дивитись усе',
            'prefooter.h1.workout': 'Спортивний одяг та одяг для залу',
            'prefooter.p.workout1': 'Спортивний одяг, створений, щоб допомогти вам стати найкращою версією себе. Коли йдеться про максимальну продуктивність, не повинно бути перешкод — і тим більше у вашому одязі для тренувань.',
            'prefooter.p.workout2': 'Чоловічий спортивний одяг включає футболки та майки з відведенням вологи, шорти для залу, спортивні штани та інше. Жіночий спортивний одяг розроблений для різних рухів і поєднує безшовні технології, продумане моделювання та міцні швидковисихаючі тканини для легінсів, спортивних топів та іншого.',
            'prefooter.p.workout3': 'Одержимість силовими тренуваннями — те, з чого почався наш бренд, і ми не забули свої корені. Жіночий та чоловічий одяг для бодібілдингу поєднує класичні стилі з сучасним кроєм та інноваційними тканинами, щоб ви могли піднімати планку вище.',
            'prefooter.h1.weightroom': 'Одяг для залу, створений у залі',
            'prefooter.p.weightroom1': 'Наша спадщина народилася в залі зі штангою. Gymshark заснований з любов’ю до тренувань, і ця пристрасть живе в усьому нашому одязі сьогодні. Ви знайдете найновіші інновації в спортивному одязі та аксесуарах, щоб тренуватися на максимумі та відновлюватися стильно.',
            'prefooter.p.weightroom2': 'Функціональний і зручний — ми створюємо одяг для тренувань, у якому ви справді будете потіти. З 2012 року ми проєктуємо та виготовляємо одяг, який хочемо носити самі, бо тренування та його люди — це те, що ми знаємо найкраще.',
            'prefooter.h1.activewear': 'Активний одяг та athleisure',
            'prefooter.p.activewear1': 'Наша спадщина народилася в залі зі штангою. Gymshark заснований з любов’ю до тренувань, і ця пристрасть живе в усьому нашому одязі сьогодні. Ви знайдете найновіші інновації в спортивному одязі та аксесуарах, щоб тренуватися на максимумі та відновлюватися стильно.',
            'prefooter.p.activewear2': 'Функціональний і зручний — ми створюємо одяг для тренувань, у якому ви справді будете потіти. З 2012 року ми проєктуємо та виготовляємо одяг, який хочемо носити самі, бо тренування та його люди — це те, що ми знаємо найкраще.',
            'prefooter.h1.more': 'Більше, ніж просто ваш найкращий спортивний одяг',
            'prefooter.p.more1': 'Наша спадщина народилася в залі зі штангою. Gymshark заснований з любов’ю до тренувань, і ця пристрасть живе в усьому нашому одязі сьогодні. Ви знайдете найновіші інновації в спортивному одязі та аксесуарах, щоб тренуватися на максимумі та відновлюватися стильно.',
            'prefooter.p.more2': 'Функціональний і зручний — ми створюємо одяг для тренувань, у якому ви справді будете потіти. З 2012 року ми проєктуємо та виготовляємо одяг, який хочемо носити самі, бо тренування та його люди — це те, що ми знаємо найкраще.',
            'footer.help': 'ДОПОМОГА',
            'footer.faq': 'Часті запитання',
            'footer.delivery': 'Інформація про доставку',
            'footer.returns': 'Політика повернення',
            'footer.makeReturn': 'Оформити повернення',
            'footer.orders': 'Замовлення',
            'footer.submitFake': 'Повідомити про підробку',
            'footer.myAccount': 'МІЙ ОБЛІКОВИЙ ЗАПИС',
            'footer.login': 'Увійти',
            'footer.register': 'Зареєструватися',
            'footer.pages': 'СТОРІНКИ',
            'footer.central': 'Gymshark Central',
            'footer.loyalty': 'Gymshark Loyalty',
            'footer.careers': 'Кар’єра',
            'footer.about': 'Про нас',
            'footer.student': 'Знижка для студентів',
            'footer.trainingApp': 'Тренувальний застосунок',
            'footer.factory': 'Список фабрик',
            'footer.copyright': '© 2026 | Gymshark Limited | Усі права захищені. | We Do Gym.',
            'footer.terms': 'Умови та положення',
            'footer.termsUse': 'Умови використання',
            'footer.privacy': 'Повідомлення про конфіденційність',
            'footer.cookies': 'Політика cookie',
            'footer.slavery': 'Сучасне рабство',
            'mobile.menu': 'Меню',
            'mobile.shop': 'Магазин',
            'mobile.allProducts': 'Усі товари',
            'mobile.quickActions': 'Швидкі дії',
            'mobile.search': 'Пошук',
            'mobile.wishlist': 'Список бажань',
            'mobile.bag': 'Кошик',
            'mobile.account': 'Обліковий запис',
            'mobile.signIn': 'Увійти',
            'mobile.createAccount': 'Створити обліковий запис',
            'mobile.home': 'Gymshark — головна',
            'mobile.hi': 'Привіт, {name}',
            'mobile.hideFilters': 'Сховати фільтри',
            'mobile.filterSort': 'Фільтр і сортування',
            'auth.welcome': 'З поверненням',
            'auth.signInSubtitle': 'Увійдіть, щоб зберігати товари та швидше оформлювати замовлення.',
            'auth.signIn': 'Увійти',
            'auth.register': 'Реєстрація',
            'auth.createAccount': 'Створити обліковий запис',
            'auth.createSubtitle': 'Приєднуйтесь до спільноти та відкрийте список бажань і оформлення замовлення.',
            'auth.firstName': "Ім'я",
            'auth.lastName': 'Прізвище',
            'auth.email': 'Електронна пошта',
            'auth.password': 'Пароль',
            'auth.demo': 'Демо-обліковий запис:',
            'account.wishlist': 'Список бажань',
            'account.orders': 'Мої замовлення',
            'account.signOut': 'Вийти',
            'account.signOutConfirm': 'Ви впевнені, що хочете вийти?',
            'account.cancel': 'Скасувати',
            'cart.yourBag': 'Ваш кошик',
            'cart.subtotal': 'Проміжний підсумок',
            'cart.checkout': 'Оформити замовлення',
            'cart.empty': 'Ваш кошик порожній',
            'cart.emptyHint': 'Додайте товари, щоб почати.',
            'cart.size': 'Розмір',
            'checkout.title': 'Оформлення замовлення',
            'checkout.subtitle': 'Заповніть дані для доставки нижче',
            'checkout.deliveryAddress': 'Адреса доставки',
            'checkout.fullName': "Повне ім'я",
            'checkout.phone': 'Телефон',
            'checkout.city': 'Місто',
            'checkout.address': 'Відділення / Адреса',
            'checkout.deliveryService': 'Служба доставки',
            'checkout.novaPoshta': 'Нова Пошта',
            'checkout.ukrposhta': 'Укрпошта',
            'checkout.days12': '1–2 робочі дні',
            'checkout.days24': '2–4 робочі дні',
            'checkout.paymentMethod': 'Спосіб оплати',
            'checkout.cash': 'Готівка',
            'checkout.payOnDelivery': 'Оплата при отриманні',
            'checkout.card': 'Картка',
            'checkout.cardTypes': 'Visa / Mastercard',
            'checkout.orderTotal': 'Сума замовлення',
            'checkout.placeOrder': 'Замовити',
            'checkout.orderPlaced': 'Замовлення оформлено!',
            'checkout.myOrders': 'Мої замовлення',
            'checkout.continueShopping': 'Продовжити покупки',
            'checkout.itemsInBag': '{count} товар у кошику',
            'checkout.itemsInBag_plural': '{count} товарів у кошику',
            'checkout.successDelivery': 'Ваше замовлення буде доставлено через {delivery} до {city}. Оплата: {payment}.',
            'checkout.orderId': 'Замовлення #{id}',
            'checkout.cashOnDelivery': 'Оплата при отриманні',
            'checkout.cardPayment': 'Оплата карткою',
            'search.startTyping': 'Почніть вводити текст для пошуку товарів…',
            'search.noResults': 'Товарів за запитом «{query}» не знайдено',
            'search.tryAnother': 'Спробуйте інше ключове слово або перегляньте всі товари.',
            'search.result': '{count} результат',
            'search.results': '{count} результатів',
            'search.viewAllResults': 'Переглянути всі {count} результатів',
            'search.close': 'Закрити',
            'search.pageTitle': 'ТОВАРИ GYMSHARK',
            'search.productsFound': 'Знайдено товарів: {count}',
            'search.tagline': 'Нові дропи — нові причини йти в зал. Будь ласка.',
            'search.filterSort': 'Фільтр і сортування',
            'search.clearAll': 'Скинути все',
            'search.sortBy': 'Сортувати за',
            'search.relevancy': 'Релевантністю',
            'search.priceLow': 'Ціна: від низької до високої',
            'search.priceHigh': 'Ціна: від високої до низької',
            'search.newest': 'Найновіші',
            'search.categoryContent': 'Вміст категорії',
            'search.noProducts': 'Товарів не знайдено. Спробуйте змінити фільтри.',
            'search.prev': 'Назад',
            'search.next': 'Далі',
            'search.pageOf': 'Сторінка {current} з {total}',
            'search.searchTitle': 'ПОШУК: «{query}»',
            'search.downloadError': 'Помилка завантаження. <br> Спробуйте оновити сторінку.',
            'product.new': 'НОВИНКА',
            'product.learnMore': 'Дізнатися більше',
            'product.builtHistory': 'Створено, щоб увійти в історію',
            'product.gslc': 'GSLC. Формуйте нову еру преміальної колекції для ліфтерів.',
            'product.selectSize': 'Оберіть розмір',
            'product.sizeGuide': 'Таблиця розмірів',
            'product.addToBag': 'Додати в кошик',
            'product.rewards': 'Відкрийте доступ до ексклюзивних нагород і переваг',
            'product.deliveryInfo': 'Ціни та пороги доставки відрізняються. Див. інформацію про доставку',
            'product.express': 'Доступна експрес-доставка',
            'product.getLook': 'Збери образ',
            'product.productsCount': '{count} товарів',
            'product.defaultDescription': 'Створено для силових тренувань. М’яка еластична тканина забезпечує комфорт у залі та поза ним.',
            'product.selectSizeToast': 'Будь ласка, оберіть розмір',
            'product.addedToBag': 'Додано в кошик',
            'product.xp': 'За покупку цього товару ви отримаєте {xp}XP',
            'likes.title': 'Ваш список бажань',
            'likes.signedIn': 'Ви увійшли як {name}',
            'likes.empty': 'Поки що немає збережених товарів',
            'likes.emptyHint': 'Натисніть серце на будь-якому товарі, щоб зберегти його тут.',
            'likes.shopNow': 'Перейти до покупок',
            'likes.home': '← Головна',
            'orders.title': 'Мої замовлення',
            'orders.subtitle': 'Відстежуйте нещодавні покупки та деталі доставки.',
            'orders.empty': 'Замовлень ще немає',
            'orders.emptyHint': 'Ваші оформлені замовлення з’являться тут.',
            'orders.startShopping': 'Почати покупки',
            'orders.delivery': 'Доставка:',
            'orders.payment': 'Оплата:',
            'orders.address': 'Адреса:',
            'toast.signedOut': 'Ви успішно вийшли',
            'toast.bagEmpty': 'Ваш кошик порожній',
            'toast.orderPlaced': 'Замовлення успішно оформлено',
            'error.invalidCredentials': 'Невірна електронна пошта або пароль.',
            'error.nameRequired': 'Будь ласка, введіть ім’я та прізвище.',
            'error.passwordShort': 'Пароль має містити щонайменше 6 символів.',
            'error.emailExists': 'Обліковий запис з цією електронною поштою вже існує.',
            'error.generic': 'Щось пішло не так. Спробуйте ще раз.',
            'error.checkoutFields': 'Будь ласка, заповніть усі поля доставки.',
            'cat.trending': 'трендове',
            'cat.products': 'товари',
            'cat.running': 'Біг',
            'cat.bestSellers': 'Бестселери',
            'cat.newDrop': 'Нові надходження',
            'cat.tShirtTops': 'Футболки та топи',
            'cat.shorts': 'Шорти',
            'cat.pants': 'Штани',
            'cat.gymJackets': 'Куртки для залу',
            'cat.bodySuits': 'Боді',
            'cat.underwearBasics': 'Білизна та базовий одяг',
            'cat.allSocks': 'Усі шкарпетки',
            'cat.bananaSuit': 'Banana Suit',
            'cat.bags': 'Сумки',
            'cat.equipment': 'Обладнання',
            'cat.socks': 'Шкарпетки',
            'cat.underwear': 'Білизна',
            'cat.headwear': 'Головні убори',
            'title.home': 'Gymshark | Офіційний магазин',
            'title.search': 'Пошук товарів | Gymshark',
            'title.product': 'Товар | Gymshark',
            'title.wishlist': 'Список бажань | Gymshark',
            'title.orders': 'Мої замовлення | Gymshark'
        }
    };

    const categoryItemMap = {
        Running: 'cat.running',
        'Best Sellers': 'cat.bestSellers',
        'New Products Drop': 'cat.newDrop',
        'T-Shirt & Tops': 'cat.tShirtTops',
        Shorts: 'cat.shorts',
        Pants: 'cat.pants',
        'Gym Jackets': 'cat.gymJackets',
        BodySuits: 'cat.bodySuits',
        'Underwear & Basics': 'cat.underwearBasics',
        'All Socks': 'cat.allSocks',
        'Banana Suit': 'cat.bananaSuit',
        Bags: 'cat.bags',
        Equipment: 'cat.equipment',
        Socks: 'cat.socks',
        Underwear: 'cat.underwear',
        Headwear: 'cat.headwear'
    };

    const categorySectionMap = {
        trending: 'cat.trending',
        products: 'cat.products'
    };

    const navCategoryMap = {
        women: 'nav.women',
        men: 'nav.men',
        accessories: 'nav.accessories'
    };

    let currentLang = 'en';

    function getStoredLang() {
        try {
            const stored = localStorage.getItem(LANG_KEY);
            return SUPPORTED.includes(stored) ? stored : 'en';
        } catch {
            return 'en';
        }
    }

    function interpolate(template, vars = {}) {
        return template.replace(/\{(\w+)\}/g, (_, key) => (vars[key] != null ? String(vars[key]) : ''));
    }

    function t(key, vars) {
        const dict = translations[currentLang] || translations.en;
        const fallback = translations.en[key] || key;
        const value = dict[key] ?? fallback;
        return vars ? interpolate(value, vars) : value;
    }

    function translateCategoryItem(name) {
        const key = categoryItemMap[name];
        return key ? t(key) : name;
    }

    function translateCategorySection(sectionKey) {
        const key = categorySectionMap[sectionKey];
        return key ? t(key) : sectionKey;
    }

    function translateNavCategory(categoryId) {
        const key = navCategoryMap[categoryId];
        return key ? t(key) : categoryId;
    }

    function apply(root = document) {
        root.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.dataset.i18n;
            if (!key) return;
            el.textContent = t(key);
        });

        root.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.dataset.i18nHtml;
            if (!key) return;
            el.innerHTML = t(key);
        });

        root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
            const key = el.dataset.i18nPlaceholder;
            if (!key) return;
            el.placeholder = t(key);
        });

        root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.dataset.i18nAria;
            if (!key) return;
            el.setAttribute('aria-label', t(key));
        });

        const titleKey = document.body?.dataset?.pageTitleKey;
        if (titleKey && root === document) {
            document.title = t(titleKey);
        }

        updateSwitcherLabel();
    }

    function updateSwitcherLabel() {
        const logo = document.getElementById('header-language-switcher-logo');
        if (logo) {
            logo.textContent = t('lang.label');
        }
        const switcher = document.getElementById('header-language-switcher');
        if (switcher) {
            switcher.setAttribute('aria-label', t('lang.switch'));
        }
    }

    function setLang(lang) {
        if (!SUPPORTED.includes(lang)) return;
        currentLang = lang;
        try {
            localStorage.setItem(LANG_KEY, lang);
        } catch {
            /* ignore */
        }
        document.documentElement.lang = lang === 'uk' ? 'uk' : 'en';
        apply(document);
        document.dispatchEvent(new CustomEvent('gymshark:lang-change', { detail: { lang } }));
    }

    function toggleLang() {
        setLang(currentLang === 'en' ? 'uk' : 'en');
    }

    function getLang() {
        return currentLang;
    }

    function bindSwitcher() {
        document.getElementById('header-language-switcher')?.addEventListener('click', toggleLang);
    }

    function init() {
        currentLang = getStoredLang();
        document.documentElement.lang = currentLang === 'uk' ? 'uk' : 'en';
        apply(document);
        bindSwitcher();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkI18n = {
        t,
        apply,
        setLang,
        toggleLang,
        getLang,
        translateCategoryItem,
        translateCategorySection,
        translateNavCategory
    };
})();
