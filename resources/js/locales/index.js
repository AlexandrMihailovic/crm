import en from './en.js';
import ru from './ru.js';

// Available locales
export const availableLocales = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' }
];

// Messages object
export const messages = {
    en,
    ru
};

// Get Laravel locale from meta tag or fallback to browser locale
export function getLaravelLocale() {
    // Try to get locale from Laravel meta tag
    const metaLocale = document.querySelector('meta[name="locale"]')?.getAttribute('content');
    if (metaLocale && messages[metaLocale]) {
        return metaLocale;
    }

    // Try to get from Laravel global variable (if exists)
    if (window.Laravel && window.Laravel.locale && messages[window.Laravel.locale]) {
        return window.Laravel.locale;
    }

    // Fallback to browser locale
    const browserLocale = navigator.language.split('-')[0];
    if (messages[browserLocale]) {
        return browserLocale;
    }

    // Final fallback to English
    return 'en';
}

// Get initial locale (Laravel > localStorage > browser > fallback)
export function getInitialLocale() {
    const laravelLocale = getLaravelLocale();
    const savedLocale = localStorage.getItem('locale');

    // Priority: Laravel locale > saved locale > browser locale > fallback
    if (laravelLocale && messages[laravelLocale]) {
        return laravelLocale;
    }

    if (savedLocale && messages[savedLocale]) {
        return savedLocale;
    }

    return getLaravelLocale();
}

// Set locale and sync with Laravel
export function setLocale(locale, router = null) {
    if (!messages[locale]) {
        console.warn(`Locale "${locale}" is not available`);
        return false;
    }

    // Save to localStorage
    localStorage.setItem('locale', locale);

    // Update document lang attribute
    document.documentElement.lang = locale;

    // Update route to include new locale
    if (router && router.currentRoute.value.params.locale !== locale) {
        const currentPath = router.currentRoute.value.path;
        const newPath = currentPath.replace(/^\/(en|ru)/, `/${locale}`);
        router.push(newPath);
    }

    // Try to sync with Laravel session (optional)
    if (window.Laravel && window.Laravel.csrfToken) {
        fetch('/api/locale', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': window.Laravel.csrfToken,
                'Accept': 'application/json'
            },
            body: JSON.stringify({ locale })
        }).catch(err => {
            console.warn('Failed to sync locale with Laravel:', err);
        });
    }

    return true;
}