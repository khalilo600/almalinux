<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\ProfileController;
use App\Livewire\Settings\Appearance;
use App\Livewire\Settings\Password;
use App\Livewire\Settings\Profile;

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

// Static page routes
Route::get('/', function () {
    return view('welcome');
})->name('welcome');

Route::get('/about', function () {
    return view('about');
})->name('about');

Route::get('/contact', function () {
    return view('contact');
})->name('contact');

// Authenticated and verified user routes
Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard route
    Route::view('dashboard', 'dashboard')->name('dashboard');

    // Home route
    Route::get('/home', [HomeController::class, 'index'])->name('home');

    // Resourceful controller for Posts CRUD operations
    Route::resource('posts', PostController::class);

    // Grouped Profile routes using a Controller
    Route::controller(ProfileController::class)->prefix('profile')->name('profile.')->group(function () {
        Route::get('/', 'show')->name('show');
        Route::get('/edit', 'edit')->name('edit');
        Route::put('/', 'update')->name('update');
        Route::get('/password', 'editPassword')->name('password.edit');
        Route::put('/password', 'updatePassword')->name('password.update');
    });

    // Grouped Settings routes using Livewire components
    Route::prefix('settings')->name('settings.')->group(function () {
        // Redirect from /settings to the profile settings page
        Route::redirect('/', '/settings/profile')->name('index');

        Route::get('/profile', Profile::class)->name('profile');
        Route::get('/password', Password::class)->name('password');
        Route::get('/appearance', Appearance::class)->name('appearance');
    });
});

// Authentication routes (login, registration, etc.)
require __DIR__.'/auth.php';

