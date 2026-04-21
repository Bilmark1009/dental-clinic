<?php

use App\Http\Controllers\ProfileController;
use App\Http\Middleware\RedirectBasedOnRole;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Welcome / Landing Page
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('home');

/*
|--------------------------------------------------------------------------
| Dashboard Redirect (role-based)
|--------------------------------------------------------------------------
*/
Route::get('/dashboard', function () {
    return app(RedirectBasedOnRole::class)->handle(request(), function () {
        return redirect('/');
    });
})->middleware(['auth', 'verified'])->name('dashboard');

/*
|--------------------------------------------------------------------------
| Profile Routes (all authenticated users)
|--------------------------------------------------------------------------
*/
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| Role-Specific Dashboard Routes
|--------------------------------------------------------------------------
*/

// Patient Routes
require __DIR__.'/patient.php';

// Staff/Receptionist Routes
require __DIR__.'/staff.php';

// Dentist Routes
require __DIR__.'/dentist.php';

// Admin Routes
require __DIR__.'/admin.php';

// Auth Routes (Breeze)
require __DIR__.'/auth.php';
