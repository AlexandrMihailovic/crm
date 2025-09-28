<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;

class SetLocale
{
    /**
     * Handle an incoming request.
     *
     * @param  \Illuminate\Http\Request  $request
     * @param  \Closure  $next
     * @return mixed
     */
    public function handle(Request $request, Closure $next)
    {
        // Available locales
        $availableLocales = ['en', 'ru'];

        // Priority: session > accept header > default
        $locale = $this->getLocaleFromSession($request)
               ?? $this->getLocaleFromHeader($request)
               ?? config('app.locale', 'en');

        // Validate locale
        if (in_array($locale, $availableLocales)) {
            App::setLocale($locale);

            // Store in session for next request
            if (session()->has('locale') === false) {
                session(['locale' => $locale]);
            }
        }

        return $next($request);
    }

    /**
     * Get locale from session
     */
    private function getLocaleFromSession(Request $request): ?string
    {
        return session('locale');
    }

    /**
     * Get locale from Accept-Language header
     */
    private function getLocaleFromHeader(Request $request): ?string
    {
        $acceptLanguage = $request->header('Accept-Language');

        if (!$acceptLanguage) {
            return null;
        }

        // Parse Accept-Language header (simple version)
        $languages = array_map('trim', explode(',', $acceptLanguage));

        foreach ($languages as $language) {
            $locale = strtolower(substr($language, 0, 2));
            if (in_array($locale, ['en', 'ru'])) {
                return $locale;
            }
        }

        return null;
    }
}