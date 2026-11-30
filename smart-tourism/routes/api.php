<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\DestinationController;
use App\Http\Controllers\API\TravelPackageController;
use App\Http\Controllers\API\HotelController;
use App\Http\Controllers\API\TransportController;
use App\Http\Controllers\API\TripController;
use App\Http\Controllers\API\BookingController;
use App\Http\Controllers\API\ReviewController;
use App\Http\Controllers\API\WishlistController;
use App\Http\Controllers\API\DashboardController;
use App\Http\Controllers\API\ContactController;
use App\Http\Controllers\API\TourGroupController;
use App\Http\Controllers\API\LocalShopController;
use App\Http\Controllers\API\ExpenseController;
use App\Http\Controllers\API\AITripPlannerController;

// ── Public Routes ─────────────────────────────────────────────────────────────
Route::prefix('v1')->group(function () {

    // Auth
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);

    // Public browse
    Route::get('/destinations',          [DestinationController::class, 'index']);
    Route::get('/destinations/{id}',     [DestinationController::class, 'show']);
    Route::get('/packages',              [TravelPackageController::class, 'index']);
    Route::get('/packages/{id}',         [TravelPackageController::class, 'show']);
    Route::get('/hotels',                [HotelController::class, 'index']);
    Route::get('/hotels/{id}',           [HotelController::class, 'show']);
    Route::get('/transports',            [TransportController::class, 'index']);
    Route::get('/transports/{id}',       [TransportController::class, 'show']);
    Route::get('/tour-groups',           [TourGroupController::class, 'index']);
    Route::get('/tour-groups/{id}',      [TourGroupController::class, 'show']);
    Route::get('/local-shops',           [LocalShopController::class, 'index']);
    Route::get('/local-shops/{id}',      [LocalShopController::class, 'show']);
    Route::get('/destinations/{id}/reviews', [ReviewController::class, 'index']);

    // Contact (public submission)
    Route::post('/contact', [ContactController::class, 'store']);

    // AI Trip Planner
    Route::post('/ai-planner/generate', [AITripPlannerController::class, 'generate']);

    // ── Authenticated Routes ──────────────────────────────────────────
    Route::middleware('auth:sanctum')->group(function () {

        // Auth
        Route::post('/logout',           [AuthController::class, 'logout']);
        Route::get('/user',              [AuthController::class, 'profile']);
        Route::put('/user',              [AuthController::class, 'updateProfile']);

        // Dashboard
        Route::get('/dashboard/tourist', [DashboardController::class, 'touristStats']);

        // Trips
        Route::apiResource('trips', TripController::class);

        // Bookings
        Route::get('/bookings',          [BookingController::class, 'index']);
        Route::post('/bookings',         [BookingController::class, 'store']);
        Route::get('/bookings/{id}',     [BookingController::class, 'show']);
        Route::delete('/bookings/{id}',  [BookingController::class, 'destroy']);

        // Expenses
        Route::get('/expenses',          [ExpenseController::class, 'index']);
        Route::post('/expenses',         [ExpenseController::class, 'store']);
        Route::delete('/expenses/{id}',  [ExpenseController::class, 'destroy']);

        // Reviews
        Route::post('/destinations/{id}/reviews',              [ReviewController::class, 'store']);
        Route::put('/destinations/{destId}/reviews/{id}',      [ReviewController::class, 'update']);
        Route::delete('/destinations/{destId}/reviews/{id}',   [ReviewController::class, 'destroy']);

        // Wishlist
        Route::get('/wishlist',                  [WishlistController::class, 'index']);
        Route::post('/wishlist/toggle',          [WishlistController::class, 'toggle']);
        Route::get('/wishlist/check/{id}',       [WishlistController::class, 'check']);

        // Tour Groups
        Route::get('/my-groups',                 [TourGroupController::class, 'myGroups']);
        Route::post('/tour-groups',              [TourGroupController::class, 'store']);
        Route::post('/tour-groups/{id}/join',    [TourGroupController::class, 'join']);
        Route::post('/tour-groups/{id}/leave',   [TourGroupController::class, 'leave']);
        Route::delete('/tour-groups/{id}',       [TourGroupController::class, 'destroy']);

        // ── Admin Routes ──────────────────────────────────────────────
        Route::middleware('admin')->prefix('admin')->group(function () {

            Route::get('/stats',                 [DashboardController::class, 'adminStats']);
            Route::get('/users',                 [DashboardController::class, 'allUsers']);
            Route::get('/contacts',              [DashboardController::class, 'allContacts']);
            Route::post('/contacts/{id}/reply',  [DashboardController::class, 'replyContact']);

            // Booking status management
            Route::patch('/bookings/{id}/status', [BookingController::class, 'updateStatus']);

            // Destinations CRUD
            Route::post('/destinations',         [DestinationController::class, 'store']);
            Route::put('/destinations/{id}',     [DestinationController::class, 'update']);
            Route::delete('/destinations/{id}',  [DestinationController::class, 'destroy']);

            // Packages CRUD
            Route::post('/packages',             [TravelPackageController::class, 'store']);
            Route::put('/packages/{id}',         [TravelPackageController::class, 'update']);
            Route::delete('/packages/{id}',      [TravelPackageController::class, 'destroy']);

            // Hotels CRUD
            Route::post('/hotels',               [HotelController::class, 'store']);
            Route::put('/hotels/{id}',           [HotelController::class, 'update']);
            Route::delete('/hotels/{id}',        [HotelController::class, 'destroy']);

            // Transports CRUD
            Route::post('/transports',           [TransportController::class, 'store']);
            Route::put('/transports/{id}',       [TransportController::class, 'update']);
            Route::delete('/transports/{id}',    [TransportController::class, 'destroy']);

            // Local Shops CRUD
            Route::post('/local-shops',          [LocalShopController::class, 'store']);
            Route::put('/local-shops/{id}',      [LocalShopController::class, 'update']);
            Route::delete('/local-shops/{id}',   [LocalShopController::class, 'destroy']);
        });
    });
});
