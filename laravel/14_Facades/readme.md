# 14 Facades

Laravel Facades provide a "static" interface to classes that are available in the application's service container. Laravel ships with many facades, which provide convenient access to almost all of Laravel's features.

## 1. What are Facades?

A facade is a class that provides a static-like interface to classes that are available in the service container. When you interact with a facade, Laravel resolves the underlying class from the service container and calls the requested method on that object.

For example, the following Laravel code:

```php
use Illuminate\Support\Facades\Cache;

Cache::get('key');
```

is functionally equivalent to:

```php
$cache = app('cache');
$cache->get('key');
```

The `Cache` facade provides a convenient, memorable way to interact with Laravel's caching services without manually resolving the `cache` binding from the service container.

## 2. How Facades Work

Laravel's facades work through a process called "static proxying." When you call a static method on a facade, Laravel intercepts the call and resolves the underlying class from the service container. It then calls the requested method on that resolved object.

This magic is handled by the `Illuminate\Support\Facades\Facade` base class and Laravel's `__callStatic()` method.

## 3. Common Laravel Facades

Laravel provides many facades for its core features:

*   `Auth`: For authentication.
*   `Cache`: For caching.
*   `Config`: For configuration values.
*   `DB`: For database interaction (raw SQL).
*   `Event`: For dispatching events.
*   `File`: For file system operations.
*   `Log`: For logging.
*   `Mail`: For sending emails.
*   `Route`: For defining routes.
*   `Session`: For session management.
*   `Storage`: For file storage.
*   `View`: For rendering views.

## 4. Creating Custom Facades

You can create your own custom facades to provide a static interface to your own classes.

### a. Create a Service Class

First, create the underlying class that your facade will provide a static interface to.

```php
// app/Services/MyService.php

namespace App\Services;

class MyService
{
    public function doSomething()
    {
        return "MyService is doing something!";
    }

    public function doSomethingElse(string $param)
    {
        return "MyService is doing something else with: {$param}";
    }
}
```

### b. Register the Service in a Service Provider

Bind your service class into the service container.

```php
// app/Providers/AppServiceProvider.php (in the register method)

use App\Services\MyService;

public function register(): void
{
    $this->app->bind('my_service', function ($app) {
        return new MyService();
    });
}
```

### c. Create the Facade Class

Create a class that extends `Illuminate\Support\Facades\Facade` and implements the `getFacadeAccessor()` method.

```php
// app/Facades/MyServiceFacade.php

namespace App\Facades;

use Illuminate\Support\Facades\Facade;

class MyServiceFacade extends Facade
{
    protected static function getFacadeAccessor()
    {
        return 'my_service'; // This should match the binding name in the service container
    }
}
```

### d. Register the Facade Alias (Optional)

Add an alias for your facade in `config/app.php` for easier use.

```php
// config/app.php

'aliases' => [
    // ...
    'MyService' => App\Facades\MyServiceFacade::class,
],
```

### e. Using the Custom Facade

```php
use MyService; // Use the alias

// In a controller or other PHP code
public function testCustomFacade()
{
    $result1 = MyService::doSomething();
    $result2 = MyService::doSomethingElse('test_param');
    return "Result 1: {$result1}, Result 2: {$result2}";
}
```

## 5. When to Use Facades

Facades can be useful for providing a concise and memorable syntax for accessing services. However, they can also obscure the underlying dependencies, making testing more difficult.

*   **Use for convenience:** When you need quick access to a service without injecting it everywhere.
*   **Avoid for core logic:** For classes that have complex dependencies or are central to your application's business logic, prefer dependency injection.
*   **Testability:** When testing, you can easily mock facades using Laravel's testing utilities.
