<?php

use Illuminate\Support\Facades\Route;

// Catch-all: serve React SPA for any web route
Route::get('/{any}', function () {
    return view('app');
})->where('any', '.*');
