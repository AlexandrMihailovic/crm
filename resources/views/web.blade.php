<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <meta name="locale" content="{{ app()->getLocale() }}">
    <title>{{ config('app.name', 'CRM System') }}</title>
    <link rel="icon" type="image/x-icon" href="/favicon.ico">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
    <meta name="theme-color" content="#3B82F6">
    <meta name="description" content="CRM System - Customer Relationship Management">
</head>
<body>
<!-- Vue.js SPA Root -->
<div id="app">
    <!-- Loading spinner while Vue loads -->
    <div class="flex align-items-center justify-content-center min-h-screen">
        <div class="text-center">
            <i class="pi pi-spin pi-spinner text-4xl text-primary mb-3"></i>
            <p class="text-lg text-gray-600">Loading CRM System...</p>
        </div>
    </div>
</div>
<script>
    window.Laravel = {
        csrfToken: '{{ csrf_token() }}',
        apiUrl: '{{ config('app.url') }}/api',
        appUrl: '{{ config('app.url') }}',
        appName: '{{ config('app.name') }}',
        locale: '{{ app()->getLocale() }}'
    };
</script>
</body>
</html>
