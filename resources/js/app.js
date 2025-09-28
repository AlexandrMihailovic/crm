/**
 * First we will load all of this project's JavaScript dependencies which
 * includes Vue and other libraries. It is a great starting point when
 * building robust, powerful web applications using Vue and Laravel.
 */

import './bootstrap';
import {createApp} from 'vue';
import {createRouter, createWebHistory} from 'vue-router';
import {createI18n} from 'vue-i18n';

// PrimeVue imports
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';

// Import main App component
import App from './components/App.vue';

// Import page components
import CrmDashboard from './components/CrmDashboard.vue';
import { LoginForm } from './components/auth';
import { DashboardHome, MonitoringList } from './components/pages';

// Import locales
import {messages, getInitialLocale} from './locales/index.js';

// Define routes with language prefix
const routes = [
    // Redirect root to default language
    {
        path: '/',
        redirect: '/en'
    },
    // Language-prefixed routes
    {
        path: '/:locale(en|ru)',
        children: [
            {
                path: '',
                name: 'dashboard',
                component: DashboardHome,
                meta: {
                    title: 'Dashboard',
                    requiresAuth: true
                }
            },
            {
                path: 'monitoring',
                name: 'monitoring',
                component: MonitoringList,
                meta: {
                    title: 'Monitoring List',
                    requiresAuth: true
                }
            },
            {
                path: 'login',
                name: 'login',
                component: LoginForm,
                meta: {
                    title: 'Login',
                    requiresAuth: false
                }
            }
        ]
    },
    // Fallback for routes without language prefix - redirect to /en
    {
        path: '/login',
        redirect: '/en/login'
    },
    {
        path: '/dashboard',
        redirect: '/en'
    }
];

// Create router instance
const router = createRouter({
    history: createWebHistory(),
    routes
});

// Create i18n instance
const initialLocale = getInitialLocale();
const i18n = createI18n({
    locale: initialLocale, // Laravel locale > localStorage > browser > fallback
    fallbackLocale: 'en',
    messages,
    legacy: false // use Composition API mode
});

// Set initial route based on current path and locale
const currentPath = window.location.pathname;
if (currentPath === '/' || (!currentPath.match(/^\/(en|ru)/))) {
    // If we're at root or path doesn't have locale, redirect to proper locale
    const targetPath = currentPath === '/' ? `/${initialLocale}` : `/${initialLocale}${currentPath}`;
    window.history.replaceState(null, '', targetPath);
}

// Navigation guards
router.beforeEach((to, from, next) => {
    // Extract locale from route params
    const locale = to.params.locale;

    // If route has locale parameter, update the current locale
    if (locale && ['en', 'ru'].includes(locale)) {
        // Update i18n locale immediately
        i18n.global.locale.value = locale;

        // Save to localStorage
        localStorage.setItem('locale', locale);

        // Update document lang attribute
        document.documentElement.lang = locale;

        // Update Laravel session via API
        fetch('/api/locale', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]').getAttribute('content')
            },
            body: JSON.stringify({locale})
        }).catch(console.error);
    }

    // Set page title
    const title = to.meta?.title;
    document.title = title ? `${title} - CRM System` : 'CRM System';

    // Check authentication (simplified for demo)
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const requiresAuth = to.meta?.requiresAuth;

    if (requiresAuth && !isAuthenticated) {
        // Redirect to login with current locale
        const currentLocale = locale || 'en';
        next(`/${currentLocale}/login`);
    } else if (to.name === 'login' && isAuthenticated) {
        // Redirect to dashboard with current locale
        const currentLocale = locale || 'en';
        next(`/${currentLocale}`);
    } else {
        next();
    }
});

// Create Vue application
const app = createApp(App);

// Configure PrimeVue
app.use(PrimeVue, {
    unstyled: true
});

// Add Toast service
app.use(ToastService);

// Use Vue Router
app.use(router);

// Use i18n
app.use(i18n);

// Mount the application
app.mount('#app');
