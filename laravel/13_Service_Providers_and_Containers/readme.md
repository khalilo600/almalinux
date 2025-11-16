# 13 Service Providers and Containers

Laravel's Service Container and Service Providers are fundamental to the framework's architecture. They are powerful tools for managing class dependencies and performing application bootstrapping.

## 1. The Service Container (IoC Container)

The Laravel service container is a powerful tool for managing class dependencies and performing dependency injection. Dependency injection is a fancy phrase that essentially means: class dependencies are "injected" into the class via the constructor or, in some cases, "setter" methods.

### a. Binding to the Container

You can bind things into the container in various ways:

*   **Simple Bindings:** Bind an interface to a concrete implementation.

    ```php
    // app/Providers/AppServiceProvider.php (in the register method)
    $this->app->bind(
        'App\Contracts\BillingInterface',
        'App\Services\StripeBillingService'
    );
    ```

*   **Singleton Bindings:** Bind a class or interface into the container such that it is only resolved once. Subsequent resolutions will return the same object instance.

    ```php
    $this->app->singleton(
        'App\Contracts\BillingInterface',
        'App\Services\StripeBillingService'
    );
    ```

*   **Instance Bindings:** Bind an existing object instance into the container.

    ```php
    $apiService = new ApiService(new HttpClient());
    $this->app->instance('ApiService', $apiService);
    ```

*   **Contextual Bindings:** Sometimes you may have two classes that utilize the same interface, but you wish to inject different implementations into each class.

    ```php
    $this->app->when('App\Http\Controllers\PhotoController')
              ->needs('App\Contracts\Filesystem')
              ->give('App\Services\LocalFilesystem');
    ```

### b. Resolving from the Container

You can resolve instances from the container in several ways:

*   **Type-Hinting:** Laravel automatically resolves dependencies when you type-hint them in constructors, methods, or route closures.

    ```php
    // In a controller constructor
    public function __construct(BillingInterface $billingService)
    {
        $this->billingService = $billingService;
    }

    // In a route closure
    Route::get('/billing', function (BillingInterface $billingService) {
        // ...
    });
    ```

*   **`app()` Helper:**
    ```php
    $billingService = app(App\Contracts\BillingInterface::class);
    ```

*   **`App` Facade:**
    ```php
    use Illuminate\Support\Facades\App;
    $billingService = App::make(App\Contracts\BillingInterface::class);
    ```

## 2. Service Providers

Service providers are the central place of all Laravel application bootstrapping. Your own application, as well as all of Laravel's core services, are bootstrapped via service providers.

Essentially, service providers are where you configure and register your application's services (bindings, event listeners, middleware, routes, etc.) with the service container.

### a. Creating a Service Provider

```bash
php artisan make:provider CustomServiceProvider
```

This creates `app/Providers/CustomServiceProvider.php`.

### b. Structure of a Service Provider

```php
// app/Providers/CustomServiceProvider.php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class CustomServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        // Bindings go here
        $this->app->bind('custom_service', function ($app) {
            return new \App\Services\MyCustomService();
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        // Bootstrapping services (e.g., registering view composers, event listeners)
    }
}
```

*   **`register()` method:** Used to bind things into the service container. You should *only* bind things here, not attempt to resolve them.
*   **`boot()` method:** Used to "bootstrap" services. This method is called *after* all other service providers have been registered, meaning you have access to all other services that have been registered by the framework. This is a good place to register view composers, event listeners, or define routes.

### c. Registering a Service Provider

After creating a service provider, you need to register it in your `config/app.php` file.

```php
// config/app.php

'providers' => [
    // ...
    App\Providers\CustomServiceProvider::class,
],
```

## 3. Example: Custom Service Binding

Let's create a simple service and bind it to the container.

### `app/Contracts/PaymentGateway.php`

```php
<?php

namespace App\Contracts;

interface PaymentGateway
{
    public function charge(float $amount): string;
}
```

### `app/Services/StripePaymentGateway.php`

```php
<?php

namespace App\Services;

use App\Contracts\PaymentGateway;

class StripePaymentGateway implements PaymentGateway
{
    public function charge(float $amount): string
    {
        return "Charging {$amount} using Stripe.";
    }
}
```

### `app/Providers/PaymentServiceProvider.php`

```php
<?php

namespace App\Providers;

use App\Contracts\PaymentGateway;
use App\Services\StripePaymentGateway;
use Illuminate\Support\ServiceProvider;

class PaymentServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->bind(PaymentGateway::class, StripePaymentGateway::class);
    }

    public function boot(): void
    {
        //
    }
}
```

### `config/app.php` (add `PaymentServiceProvider::class`)

### `app/Http/Controllers/PaymentController.php`

```php
<?php

namespace App\Http\Controllers;

use App\Contracts\PaymentGateway;

class PaymentController extends Controller
{
    protected $paymentGateway;

    public function __construct(PaymentGateway $paymentGateway)
    {
        $this->paymentGateway = $paymentGateway;
    }

    public function processPayment()
    {
        $result = $this->paymentGateway->charge(100.00);
        return $result;
    }
}
```
