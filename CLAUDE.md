# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Laravel 12 CRM application with Vue.js 3 frontend, featuring internationalization (i18n) with language-prefixed routing. The application uses Docker for development and includes PostgreSQL database, with PrimeVue components and Tailwind CSS for styling.

## Development Environment

### Docker Setup
The project runs entirely in Docker containers:
- **app**: Laravel PHP-FPM container
- **nginx**: Web server (port 8000)
- **db**: PostgreSQL 15 (port 5432)
- **node**: Vite dev server (port 5173)

### Key Commands

**Development**:
```bash
# Start all services
docker compose up -d

# Build containers
docker compose build

# Frontend development (Vite)
docker compose run --rm -p 5173:5173 node npm run dev -- --host 0.0.0.0

# Laravel commands
docker compose exec app php artisan [command]

# Install dependencies
docker compose exec app composer install
docker compose run --rm node npm install --legacy-peer-deps
```

**Testing**:
```bash
# Run Laravel tests
docker compose exec app php artisan test

# Laravel Pint (code formatting)
docker compose exec app ./vendor/bin/pint
```

**Build**:
```bash
# Production build
docker compose run --rm node npm run build
```

## Architecture

### Frontend Architecture
- **Vue.js 3** with Composition API (`<script setup>` syntax preferred)
- **Vue Router** with language-prefixed routes (`/en/login`, `/ru/login`)
- **Vue i18n** for internationalization with locale files in `resources/js/locales/`
- **PrimeVue 4** UI components with unstyled mode
- **Tailwind CSS 4** for styling

### Route Structure
Routes use language prefixes with automatic redirection:
- `/` → `/en` (default)
- `/:locale(en|ru)/login` - Login page
- `/:locale(en|ru)/` - Dashboard

Navigation guards automatically:
- Extract locale from URL parameters
- Update i18n locale
- Sync with Laravel session via API
- Handle authentication redirects with preserved locale

### Internationalization System
- **Locale detection priority**: URL param → localStorage → Laravel session → browser → fallback to 'en'
- **Laravel middleware**: `SetLocale` handles backend locale detection (session → Accept-Language → default)
- **API endpoints**: `/api/locale` (GET/POST) for frontend-backend sync
- **Locale files**: `resources/js/locales/en.js`, `ru.js`, `index.js`
- **Laravel integration**: Meta tags and `window.Laravel.locale` provide initial locale

### Backend Architecture
- **Laravel 12** with new `bootstrap/app.php` middleware configuration
- **PostgreSQL** database
- **Middleware**: Custom `SetLocale` middleware registered globally
- **API routes**: Located in `routes/api.php`

## File Structure

### Frontend
```
resources/js/
├── app.js                 # Main Vue app with router and i18n setup
├── components/
│   ├── App.vue           # Root component (Composition API)
│   ├── LoginForm.vue     # Login component (Composition API)
│   ├── CrmDashboard.vue  # Dashboard (Options API)
│   └── LanguageSwitcher.vue # Language switcher component
├── locales/
│   ├── index.js          # Locale management functions
│   ├── en.js             # English translations
│   └── ru.js             # Russian translations
└── bootstrap.js          # Laravel/Axios setup
```

### Backend
```
app/Http/
├── Middleware/
│   └── SetLocale.php     # Locale detection middleware
└── Controllers/          # Standard Laravel controllers

routes/
├── api.php               # API routes (locale management)
└── web.php               # Web routes (serves SPA)
```

## Development Guidelines

### Vue Components
- Use **Composition API** with `<script setup>` for new components
- Import composables: `useRouter()`, `useRoute()`, `useI18n()`, `useToast()`
- Use `ref()` for reactive data
- Access reactive values with `.value`

### Internationalization
- All user-facing text must use `$t()` function: `{{ $t('login.email') }}`
- Add translations to both `en.js` and `ru.js`
- Component navigation should preserve current locale
- Use `setLocale(locale, router)` function for programmatic locale changes

### Styling
- Use **Tailwind CSS 4** classes
- PrimeVue components are in unstyled mode
- LESS files in `resources/less/` for custom styles
- Vite handles CSS/LESS processing with Tailwind integration

### API Integration
- Backend locale sync via `/api/locale` endpoints
- CSRF token handling via `window.Laravel.csrfToken`
- Authentication simulation uses localStorage `isAuthenticated`

## Known Issues
- Some Tailwind CSS classes may not generate in v4 - check `tailwind.config.js` for custom color definitions
- LESS variables may need explicit definition for Tailwind integration
- Use `--legacy-peer-deps` flag for npm installations due to Vue 3 compatibility

## Deployment Notes
- Build assets with `npm run build`
- Ensure proper environment variables in `.env`
- Laravel serves SPA from single route in `routes/web.php`
- Frontend routing handled by Vue Router with history mode