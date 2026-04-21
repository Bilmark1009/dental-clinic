<?php

use App\Http\Controllers\Dentist\DashboardController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Dentist Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth', 'verified', 'role:dentist'])->prefix('dentist')->name('dentist.')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
});
