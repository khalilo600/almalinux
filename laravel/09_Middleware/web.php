<?php

use Illuminate\Support\Facades\Route;
use App\Http\Middleware\CheckAge;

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

Route::get('/', function () {
    return view('home');
})->name('home');

// Route protected by CheckAge middleware
Route::get('/adults-only', function () {
    return view('adults_only');
})->middleware('age');

// Route protected by CheckAge middleware with parameter
Route::get('/restricted/{minAge}', function ($minAge) {
    return "Welcome to the restricted page for {$minAge}+!";
})->middleware('age:21'); // Assuming CheckAge middleware can take a parameter
