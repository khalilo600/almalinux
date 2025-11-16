# 03 Routing

Routing is a fundamental aspect of any web application, defining how HTTP requests are handled and directed to the appropriate application logic. Laravel's routing system is powerful, flexible, and easy to use, allowing you to define clean and expressive URLs.

## 1. Basic Routing

All Laravel routes are defined in your application's `routes` directory.

*   `routes/web.php`: For web interfaces (routes that expect a browser to access them).
*   `routes/api.php`: For stateless APIs (routes that are typically consumed by JavaScript applications or mobile apps).
*   `routes/console.php`: For console-based Artisan commands.
*   `routes/channels.php`: For broadcasting channels.

### Defining a Basic Route

You define routes using the `Route` facade, specifying an HTTP verb and a URI.

```php
// routes/web.php

use Illuminate\Support\Facades\Route;

Route::get('/greeting', function () {
    return 'Hello World';
});

Route::post('/submit-form', function () {
    // Handle form submission
    return 'Form submitted!';
});
```

## 2. Route Parameters

You can define route parameters to capture segments of the URI.

### Required Parameters

```php
Route::get('/user/{id}', function (string $id) {
    return 'User '.$id;
});
```

### Optional Parameters

You can make route parameters optional by adding a `?` to the parameter name and giving the corresponding variable a `null` default value.

```php
Route::get('/user/{name?}', function (string $name = null) {
    return $name ? 'Hello '.$name : 'Hello Guest';
});
```

### Regular Expression Constraints

You can constrain route parameters using the `where` method.

```php
Route::get('/post/{id}', function (string $id) {
    return 'Post '.$id;
})->where('id', '[0-9]+'); // Only matches if 'id' is numeric
```

## 3. Named Routes

Named routes allow you to refer to routes by their name, making your application more robust to URL changes.

```php
Route::get('/user/profile', function () {
    // ...
})->name('profile');
```

### Generating URLs to Named Routes

```php
// In a controller or other PHP code
$url = route('profile');

// In a Blade template
<a href="{{ route('profile') }}">Profile</a>
```

## 4. Route Groups

Route groups allow you to share route attributes, such as middleware, namespaces, and prefixes, across a large number of routes without needing to define those attributes on each individual route.

```php
Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        // Uses 'auth' middleware
    });

    Route::get('/settings', function () {
        // Uses 'auth' middleware
    });
});

Route::prefix('admin')->group(function () {
    Route::get('/users', function () {
        // Matches /admin/users
    });
});
```

## 5. View Routes

If your route only needs to return a view, you can use the `Route::view` method.

```php
Route::view('/welcome', 'welcome', ['name' => 'Taylor']);
```

*   `/welcome`: The URI.
*   `welcome`: The name of the view file (e.g., `resources/views/welcome.blade.php`).
*   `['name' => 'Taylor']`: Optional data to pass to the view.

## 6. Redirect Routes

You can define routes that simply redirect to another URI.

```php
Route::redirect('/here', '/there', 301); // 301 is the HTTP status code
```
