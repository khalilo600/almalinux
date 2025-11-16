<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// 1. Basic Routes
Route::get('/', function () {
    return view('welcome');
});

Route::get('/hello', function () {
    return 'Hello, Laravel World!';
});

Route::post('/contact-form', function () {
    return 'Contact form submitted!';
});

// 2. Route Parameters
Route::get('/user/{id}', function (string $id) {
    return 'User ID: '.$id;
});

Route::get('/post/{slug}', function (string $slug) {
    return 'Post Slug: '.$slug;
});

// Optional Parameter
Route::get('/greet/{name?}', function (string $name = 'Guest') {
    return 'Hello, '.$name.'!';
});

// Parameter with Regular Expression Constraint
Route::get('/product/{id}', function (string $id) {
    return 'Product ID: '.$id;
})->where('id', '[0-9]+');

// 3. Named Routes
Route::get('/dashboard', function () {
    return 'Welcome to your Dashboard!';
})->name('dashboard');

Route::get('/profile/{id}', function (string $id) {
    return 'Profile for user '.$id;
})->name('user.profile');

// Example of generating URL to a named route
// In a view: <a href="{{ route('dashboard') }}">Dashboard</a>
// In a controller: redirect()->route('dashboard')

// 4. Route Groups
Route::prefix('admin')->group(function () {
    Route::get('/users', function () {
        return 'Admin Users Page';
    });
    Route::get('/products', function () {
        return 'Admin Products Page';
    });
});

// 5. View Routes
Route::view('/about', 'about', ['companyName' => 'Laravel Inc.']);

// 6. Redirect Routes
Route::redirect('/old-path', '/new-path', 301); // Permanent redirect
Route::get('/new-path', function () {
    return 'You have been redirected to the new path!';
});

?>
