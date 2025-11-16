# 09 Middleware

Middleware provides a convenient mechanism for inspecting and filtering HTTP requests entering your application. For example, Laravel includes a middleware that verifies the user of your application is authenticated. If the user is not authenticated, the middleware will redirect the user to the login screen.

## 1. How Middleware Works

Middleware acts as a bridge between a request and a response. It can perform tasks before the request reaches your application's core logic (e.g., authentication, logging) and after the response is generated (e.g., adding headers).

```
Request -> Middleware 1 -> Middleware 2 -> ... -> Controller -> ... -> Middleware 2 -> Middleware 1 -> Response
```

## 2. Creating Middleware

You can create a new middleware using the Artisan command-line tool:

```bash
php artisan make:middleware CheckAge
```

This will create a new file at `app/Http/Middleware/CheckAge.php`:

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckAge
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->age < 18) {
            return redirect('home'); // Redirect if age is less than 18
        }

        return $next($request); // Continue processing the request
    }
}
```

*   The `handle` method receives the incoming `$request` and a `$next` closure.
*   You can perform logic before calling `$next($request)`.
*   You can modify the `$request` before passing it to the next middleware or controller.
*   You can return a response directly, preventing the request from proceeding further.
*   After `$next($request)` is called, you can perform logic on the `$response` before it's sent back.

## 3. Registering Middleware

After creating middleware, you need to register it.

### a. Global Middleware

To run middleware on every HTTP request, list it in the `$middleware` property of your `app/Http/Kernel.php` class.

```php
// app/Http/Kernel.php

protected $middleware = [
    // ...
    \App\Http\Middleware\CheckAge::class,
];
```

### b. Assigning Middleware to Routes

To assign middleware to specific routes or groups of routes, you first register it with a key in the `$middlewareAliases` property of your `app/Http/Kernel.php` class.

```php
// app/Http/Kernel.php

protected $middlewareAliases = [
    // ...
    'age' => \App\Http\Middleware\CheckAge::class,
];
```

Then, you can use it in your routes:

```php
// routes/web.php

Route::get('/adults-only', function () {
    return 'Welcome to the adults-only page!';
})->middleware('age');

Route::middleware(['age'])->group(function () {
    Route::get('/dashboard', function () {
        // ...
    });
});
```

## 4. Middleware Parameters

Middleware can also receive additional parameters.

```php
// app/Http/Middleware/CheckRole.php
public function handle(Request $request, Closure $next, string $role): Response
{
    if (! $request->user()->hasRole($role)) {
        return redirect('home');
    }
    return $next($request);
}

// routes/web.php
Route::put('/post/{id}', function () {
    //
})->middleware('role:editor');
```

## 5. Built-in Middleware

Laravel ships with several built-in middleware, many of which are already configured in your `app/Http/Kernel.php`:

*   `Authenticate`: Verifies if the user is authenticated.
*   `RedirectIfAuthenticated`: Redirects authenticated users to a specific path.
*   `ThrottleRequests`: Limits the number of requests a user can make in a given time.
*   `ValidateCsrfToken`: Verifies the CSRF token.
*   `TrimStrings`, `ConvertEmptyStringsToNull`: Cleans up string input.
*   `EncryptCookies`: Encrypts cookies.

Middleware is a powerful tool for adding cross-cutting concerns to your application without cluttering your controllers.
