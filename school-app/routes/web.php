<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

Route::get('/', function () {
    return view('welcome');
});

// Ensure there is a named 'login' route so Laravel's auth middleware can redirect unauthenticated users.
Route::get('/login', function () {
    return redirect()->route('filament.adminPanel.auth.login');
})->name('login');

Route::middleware(['auth'])->get('/dashboard', function () {
    /** @var \App\Models\User $user */
    $user = Auth::user();
    // Filament routes are registered with the panel id (adminPanel) prefix.
    if ($user->hasRole('admin')) return redirect()->route('filament.adminPanel.pages.admin-dashboard');
    if ($user->hasRole('teacher')) return redirect()->route('filament.adminPanel.pages.teacher-dashboard');
    if ($user->hasRole('student')) return redirect()->route('filament.adminPanel.pages.student-dashboard');
    return redirect()->route('filament.adminPanel.pages.dashboard');
});
