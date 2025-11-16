<?php

// ----------------------------------------------------------------
// 01_Introduction_to_Laravel/code_example.php
// ----------------------------------------------------------------

// This file contains conceptual code snippets for a Laravel "Hello, World!" example.
// To run a full Laravel application, you need a complete project structure
// and the Laravel framework installed via Composer.

// --- 1. Example of a Laravel Route (routes/web.php) ---
// This defines how URLs are mapped to closures or controller actions.

use Illuminate\Support\Facades\Route;

// Route that returns a simple string
Route::get('/hello', function () {
    return "Hello, Laravel World!";
});

// Route that renders a Blade view
Route::get('/welcome', function () {
    // This would typically render resources/views/welcome.blade.php
    return view('welcome');
});

// --- 2. Example of a Blade View (resources/views/welcome.blade.php) ---
// This is a simple HTML file that can contain Blade directives.

/*
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome</title>
</head>
<body>
    <h1>Welcome to Laravel!</h1>
    <p>This is rendered from a Blade template.</p>
</body>
</html>
*/

// --- How to run (Conceptual Steps): ---
// 1. Install Composer: https://getcomposer.org/download/
// 2. Create a new Laravel project: `composer create-project laravel/laravel example-app`
// 3. Navigate into the project: `cd example-app`
// 4. Copy `.env.example` to `.env` and generate key: `cp .env.example .env && php artisan key:generate`
// 5. Modify `routes/web.php` with the routes above.
// 6. (Optional) Create `resources/views/welcome.blade.php` with the HTML above.
// 7. Run the development server: `php artisan serve`
// 8. Visit `http://127.0.0.1:8000/hello` or `http://127.0.0.1:8000/welcome` in your browser.

echo "This file contains conceptual Laravel code snippets.\n";
echo "Please refer to the 'readme.md' for detailed setup and execution instructions.\n";

?>