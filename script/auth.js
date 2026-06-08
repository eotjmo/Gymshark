(function () {
    const SESSION_KEY = 'gymshark_session';
    const REGISTERED_USERS_KEY = 'gymshark_registered_users';

    let usersCache = [];
    let pendingAction = null;
    let activeTab = 'login';

    function getRegisteredUsers() {
        try {
            return JSON.parse(localStorage.getItem(REGISTERED_USERS_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveRegisteredUsers(users) {
        localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
    }

    function getAllUsers() {
        return [...usersCache, ...getRegisteredUsers()];
    }

    async function loadUsers() {
        if (usersCache.length) return usersCache;
        try {
            const response = await fetch('../database/users.json');
            usersCache = await response.json();
        } catch (error) {
            console.error('Failed to load users:', error);
            usersCache = [];
        }
        return usersCache;
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch {
            return null;
        }
    }

    function setSession(user) {
        const sessionUser = {
            id: user.id,
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName
        };
        localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
        document.dispatchEvent(new CustomEvent('gymshark:auth-change', { detail: { user: sessionUser } }));
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
        document.dispatchEvent(new CustomEvent('gymshark:auth-change', { detail: { user: null } }));
    }

    function isAuthenticated() {
        return Boolean(getSession());
    }

    function getCurrentUser() {
        return getSession();
    }

    function findUserByEmail(email) {
        const normalized = email.trim().toLowerCase();
        return getAllUsers().find((user) => user.email.toLowerCase() === normalized) || null;
    }

    function injectAuthModal() {
        if (document.getElementById('auth-modal')) return;

        const modalHtml = `
        <div id="auth-modal" class="fixed inset-0 z-[200] hidden items-center justify-center p-4" aria-hidden="true">
            <div id="auth-modal-backdrop" class="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
            <div class="relative w-full max-w-[420px] bg-white shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
                <button type="button" id="auth-modal-close" class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-100 hover:text-black" data-i18n-aria="aria.close" aria-label="Close">
                    <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18M6 6l12 12"/></svg>
                </button>

                <div class="border-b border-gray-200 px-8 pt-8">
                    <h2 id="auth-modal-title" class="text-center text-lg font-bold uppercase tracking-wide" data-i18n="auth.welcome">Welcome Back</h2>
                    <p id="auth-modal-subtitle" class="mt-2 text-center text-xs text-gray-500" data-i18n="auth.signInSubtitle">Sign in to save items and checkout faster.</p>
                    <div class="mt-6 flex border-b border-gray-200">
                        <button type="button" data-auth-tab="login" class="auth-tab flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition border-b-2 border-black text-black" data-i18n="auth.signIn">Sign In</button>
                        <button type="button" data-auth-tab="register" class="auth-tab flex-1 pb-3 text-xs font-bold uppercase tracking-wider transition border-b-2 border-transparent text-gray-400 hover:text-black" data-i18n="auth.register">Register</button>
                    </div>
                </div>

                <form id="auth-form" class="px-8 py-6 space-y-4" novalidate>
                    <div id="auth-name-field" class="hidden">
                        <label for="auth-first-name" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600" data-i18n="auth.firstName">First name</label>
                        <input id="auth-first-name" type="text" autocomplete="given-name" class="w-full border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-black" data-i18n-placeholder="auth.firstName" placeholder="First name">
                    </div>
                    <div id="auth-last-name-field" class="hidden">
                        <label for="auth-last-name" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600" data-i18n="auth.lastName">Last name</label>
                        <input id="auth-last-name" type="text" autocomplete="family-name" class="w-full border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-black" data-i18n-placeholder="auth.lastName" placeholder="Last name">
                    </div>
                    <div>
                        <label for="auth-email" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600" data-i18n="auth.email">Email</label>
                        <input id="auth-email" type="email" required autocomplete="email" class="w-full border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-black" placeholder="you@example.com">
                    </div>
                    <div>
                        <label for="auth-password" class="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-600" data-i18n="auth.password">Password</label>
                        <input id="auth-password" type="password" required minlength="6" autocomplete="current-password" class="w-full border border-gray-300 px-3 py-3 text-sm outline-none transition focus:border-black" placeholder="••••••••">
                    </div>
                    <p id="auth-error" class="hidden text-xs font-medium text-red-600"></p>
                    <button type="submit" id="auth-submit" class="w-full rounded-full bg-black py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-800" data-i18n="auth.signIn">Sign In</button>
                </form>

                <p class="px-8 pb-8 text-center text-[11px] text-gray-500">
                    <span data-i18n="auth.demo">Demo account:</span> <span class="font-semibold text-black">artemsinkovsky@gymshark.com</span> / <span class="font-semibold text-black">artem123</span>
                </p>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHtml);
        bindAuthModalEvents();
        window.GymsharkI18n?.apply(document.getElementById('auth-modal'));
    }

    function setActiveTab(tab) {
        activeTab = tab;
        const title = document.getElementById('auth-modal-title');
        const subtitle = document.getElementById('auth-modal-subtitle');
        const submitBtn = document.getElementById('auth-submit');
        const nameField = document.getElementById('auth-name-field');
        const lastNameField = document.getElementById('auth-last-name-field');
        const passwordInput = document.getElementById('auth-password');

        document.querySelectorAll('.auth-tab').forEach((btn) => {
            const isActive = btn.dataset.authTab === tab;
            btn.classList.toggle('border-black', isActive);
            btn.classList.toggle('text-black', isActive);
            btn.classList.toggle('border-transparent', !isActive);
            btn.classList.toggle('text-gray-400', !isActive);
        });

        const t = window.GymsharkI18n?.t.bind(window.GymsharkI18n) || ((key) => key);

        if (tab === 'register') {
            title.textContent = t('auth.createAccount');
            subtitle.textContent = t('auth.createSubtitle');
            submitBtn.textContent = t('auth.createAccount');
            nameField.classList.remove('hidden');
            lastNameField.classList.remove('hidden');
            passwordInput.autocomplete = 'new-password';
        } else {
            title.textContent = t('auth.welcome');
            subtitle.textContent = t('auth.signInSubtitle');
            submitBtn.textContent = t('auth.signIn');
            nameField.classList.add('hidden');
            lastNameField.classList.add('hidden');
            passwordInput.autocomplete = 'current-password';
        }

        document.querySelectorAll('.auth-tab').forEach((btn) => {
            const key = btn.dataset.authTab === 'register' ? 'auth.register' : 'auth.signIn';
            btn.textContent = t(key);
        });

        clearAuthError();
    }

    function clearAuthError() {
        const errorEl = document.getElementById('auth-error');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
        }
    }

    function showAuthError(message) {
        const errorEl = document.getElementById('auth-error');
        if (!errorEl) return;
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
    }

    function openAuthModal(tab = 'login') {
        injectAuthModal();
        setActiveTab(tab);
        const modal = document.getElementById('auth-modal');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('overflow-hidden');
        document.getElementById('auth-email')?.focus();
    }

    function closeAuthModal() {
        const modal = document.getElementById('auth-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('overflow-hidden');
        clearAuthError();
        document.getElementById('auth-form')?.reset();
    }

    async function login(email, password) {
        await loadUsers();
        const user = findUserByEmail(email);
        if (!user || user.password !== password) {
            throw new Error(window.GymsharkI18n?.t('error.invalidCredentials') || 'Invalid email or password.');
        }
        setSession(user);
        return user;
    }

    async function register(firstName, lastName, email, password) {
        await loadUsers();
        const normalizedEmail = email.trim().toLowerCase();

        if (!firstName.trim() || !lastName.trim()) {
            throw new Error(window.GymsharkI18n?.t('error.nameRequired') || 'Please enter your first and last name.');
        }
        if (password.length < 6) {
            throw new Error(window.GymsharkI18n?.t('error.passwordShort') || 'Password must be at least 6 characters.');
        }
        if (findUserByEmail(normalizedEmail)) {
            throw new Error(window.GymsharkI18n?.t('error.emailExists') || 'An account with this email already exists.');
        }

        const registered = getRegisteredUsers();
        const nextId = Math.max(1000, ...getAllUsers().map((u) => Number(u.id) || 0)) + 1;
        const newUser = {
            id: nextId,
            email: normalizedEmail,
            password,
            firstName: firstName.trim(),
            lastName: lastName.trim()
        };

        registered.push(newUser);
        saveRegisteredUsers(registered);
        setSession(newUser);
        return newUser;
    }

    function logout() {
        pendingAction = null;
        clearSession();
        closeAccountMenu();
    }

    function getInitials(user) {
        if (!user) return '?';
        const first = (user.firstName || '')[0] || '';
        const last = (user.lastName || '')[0] || '';
        return (first + last).toUpperCase() || user.email[0].toUpperCase();
    }

    function injectAccountMenu() {
        if (document.getElementById('account-menu')) return;

        let profileBtn = document.getElementById('header-profile');
        if (!profileBtn) return;

        if (profileBtn.tagName === 'A') {
            const button = document.createElement('button');
            button.type = 'button';
            button.id = 'header-profile';
            button.className = `${profileBtn.className} cursor-pointer`;
            button.innerHTML = profileBtn.innerHTML;
            button.setAttribute('aria-label', 'Account');
            profileBtn.replaceWith(button);
            profileBtn = button;
        }

        const wrapper = document.createElement('div');
        wrapper.id = 'header-profile-wrapper';
        wrapper.className = 'relative flex items-center';
        profileBtn.parentNode.insertBefore(wrapper, profileBtn);
        wrapper.appendChild(profileBtn);

        wrapper.insertAdjacentHTML(
            'beforeend',
            `
        <div id="account-menu" class="invisible absolute right-0 top-[calc(100%+12px)] z-[150] w-72 origin-top-right scale-95 opacity-0 transition-all duration-200 pointer-events-none [&.is-open]:visible [&.is-open]:scale-100 [&.is-open]:opacity-100 [&.is-open]:pointer-events-auto">
            <div class="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
                <div id="account-menu-header" class="bg-gradient-to-br from-neutral-900 to-neutral-700 px-5 py-5 text-white">
                    <div class="flex items-center gap-3">
                        <span id="account-menu-avatar" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-sm font-bold ring-2 ring-white/30"></span>
                        <div class="min-w-0">
                            <p id="account-menu-name" class="truncate text-sm font-bold"></p>
                            <p id="account-menu-email" class="truncate text-[11px] text-white/70"></p>
                        </div>
                    </div>
                </div>
                <nav class="py-2">
                    <a href="likes.html" class="account-menu-link flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-700 transition hover:bg-gray-50 hover:text-black">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z"/></svg>
                        <span data-i18n="account.wishlist">Wishlist</span>
                    </a>
                    <a href="orders.html" class="account-menu-link flex items-center gap-3 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-700 transition hover:bg-gray-50 hover:text-black">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/></svg>
                        <span data-i18n="account.orders">My orders</span>
                    </a>
                </nav>
                <div id="account-logout-section" class="border-t border-gray-100 px-5 py-4">
                    <button type="button" id="account-logout-btn" class="flex w-full items-center justify-center gap-2 rounded-full border border-gray-300 py-2.5 text-xs font-bold uppercase tracking-widest text-gray-700 transition hover:border-red-400 hover:bg-red-50 hover:text-red-600">
                        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>
                        <span data-i18n="account.signOut">Sign out</span>
                    </button>
                </div>
                <div id="account-logout-confirm" class="hidden border-t border-gray-100 px-5 py-4">
                    <p class="text-center text-xs text-gray-600" data-i18n="account.signOutConfirm">Are you sure you want to sign out?</p>
                    <div class="mt-3 flex gap-2">
                        <button type="button" id="account-logout-cancel" class="flex-1 rounded-full border border-gray-300 py-2.5 text-xs font-bold uppercase tracking-wide transition hover:border-black" data-i18n="account.cancel">Cancel</button>
                        <button type="button" id="account-logout-confirm-btn" class="flex-1 rounded-full bg-red-600 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-red-700" data-i18n="account.signOut">Sign out</button>
                    </div>
                </div>
            </div>
        </div>`
        );

        bindAccountMenuEvents();
        bindProfileButton();
        window.GymsharkI18n?.apply(document.getElementById('account-menu')?.parentElement);
    }

    function updateAccountMenuUI() {
        injectAccountMenu();
        const user = getCurrentUser();
        const profileBtn = document.getElementById('header-profile');

        if (user) {
            document.getElementById('account-menu-avatar')?.replaceChildren(document.createTextNode(getInitials(user)));
            const nameEl = document.getElementById('account-menu-name');
            const emailEl = document.getElementById('account-menu-email');
            if (nameEl) nameEl.textContent = `${user.firstName} ${user.lastName}`;
            if (emailEl) emailEl.textContent = user.email;
            profileBtn?.classList.add('text-black');
        } else {
            closeAccountMenu();
        }
    }

    function openAccountMenu() {
        injectAccountMenu();
        updateAccountMenuUI();
        document.getElementById('account-menu')?.classList.add('is-open');
    }

    function closeAccountMenu() {
        document.getElementById('account-menu')?.classList.remove('is-open');
        document.getElementById('account-logout-section')?.classList.remove('hidden');
        document.getElementById('account-logout-confirm')?.classList.add('hidden');
    }

    function bindAccountMenuEvents() {
        document.querySelectorAll('.account-menu-link').forEach((link) => {
            link.addEventListener('click', () => closeAccountMenu());
        });

        document.getElementById('account-logout-btn')?.addEventListener('click', () => {
            document.getElementById('account-logout-section')?.classList.add('hidden');
            document.getElementById('account-logout-confirm')?.classList.remove('hidden');
        });

        document.getElementById('account-logout-cancel')?.addEventListener('click', () => {
            document.getElementById('account-logout-section')?.classList.remove('hidden');
            document.getElementById('account-logout-confirm')?.classList.add('hidden');
        });

        document.getElementById('account-logout-confirm-btn')?.addEventListener('click', () => {
            logout();
            window.GymsharkStore?.showToast?.(window.GymsharkI18n?.t('toast.signedOut') || 'Signed out successfully');
        });

        document.addEventListener('click', (event) => {
            const menu = document.getElementById('account-menu');
            const wrapper = document.getElementById('header-profile-wrapper');
            if (!menu?.classList.contains('is-open')) return;
            if (menu.contains(event.target) || wrapper?.contains(event.target)) return;
            closeAccountMenu();
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeAccountMenu();
        });
    }

    function requireAuth(action) {
        if (isAuthenticated()) {
            action();
            return true;
        }
        pendingAction = action;
        openAuthModal('login');
        return false;
    }

    function runPendingAction() {
        if (typeof pendingAction === 'function') {
            const action = pendingAction;
            pendingAction = null;
            action();
        }
    }

    function bindAuthModalEvents() {
        document.getElementById('auth-modal-close')?.addEventListener('click', closeAuthModal);
        document.getElementById('auth-modal-backdrop')?.addEventListener('click', closeAuthModal);

        document.querySelectorAll('.auth-tab').forEach((btn) => {
            btn.addEventListener('click', () => setActiveTab(btn.dataset.authTab));
        });

        document.getElementById('auth-form')?.addEventListener('submit', async (event) => {
            event.preventDefault();
            clearAuthError();

            const email = document.getElementById('auth-email').value;
            const password = document.getElementById('auth-password').value;
            const submitBtn = document.getElementById('auth-submit');

            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-70');

            try {
                if (activeTab === 'register') {
                    const firstName = document.getElementById('auth-first-name').value;
                    const lastName = document.getElementById('auth-last-name').value;
                    await register(firstName, lastName, email, password);
                } else {
                    await login(email, password);
                }
                closeAuthModal();
                runPendingAction();
            } catch (error) {
                showAuthError(error.message || window.GymsharkI18n?.t('error.generic') || 'Something went wrong. Please try again.');
            } finally {
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-70');
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') closeAuthModal();
        });
    }

    function bindProfileButton() {
        const profileBtn = document.getElementById('header-profile');
        if (!profileBtn || profileBtn.dataset.authBound === 'true') return;
        profileBtn.dataset.authBound = 'true';

        profileBtn.addEventListener('click', (event) => {
            event.preventDefault();
            if (isAuthenticated()) {
                const menu = document.getElementById('account-menu');
                if (menu?.classList.contains('is-open')) {
                    closeAccountMenu();
                } else {
                    openAccountMenu();
                }
            } else {
                openAuthModal('login');
            }
        });
    }

    function bindGlobalAuthTriggers() {
        document.querySelectorAll('[data-auth-open]').forEach((el) => {
            el.addEventListener('click', (event) => {
                event.preventDefault();
                openAuthModal(el.dataset.authOpen || 'login');
            });
        });

        bindProfileButton();

        document.addEventListener('gymshark:auth-change', updateAccountMenuUI);
        document.addEventListener('gymshark:lang-change', () => {
            window.GymsharkI18n?.apply(document.getElementById('auth-modal'));
            window.GymsharkI18n?.apply(document.getElementById('account-menu')?.parentElement);
            setActiveTab(activeTab);
        });
        updateAccountMenuUI();
    }

    async function init() {
        injectAuthModal();
        await loadUsers();
        bindGlobalAuthTriggers();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    window.GymsharkAuth = {
        isAuthenticated,
        getCurrentUser,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        requireAuth,
        loadUsers,
        openAccountMenu,
        closeAccountMenu
    };
})();
