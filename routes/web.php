<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// SPA Routes - Vue Router handles client-side routing
// All routes that should be handled by Vue Router should fall back to the main SPA view
Route::get('/{any}', function () {
    return view('web');
})->where('any', '.*');
