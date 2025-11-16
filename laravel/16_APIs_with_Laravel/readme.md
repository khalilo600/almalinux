# 16 APIs with Laravel

Laravel makes building RESTful APIs straightforward and enjoyable. It provides features like API routing, resource controllers, API authentication (with Laravel Sanctum), and API resources for transforming models into JSON responses.

## 1. API Routing

API routes are typically defined in the `routes/api.php` file. These routes are stateless and are automatically prefixed with `/api` and assigned the `api` middleware group by Laravel's `RouteServiceProvider`.

```php
// routes/api.php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController; // Assuming an API controller

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

Route::apiResource('products', ProductController::class);
```

*   `Route::middleware('auth:sanctum')`: Protects the route using Laravel Sanctum authentication.
*   `Route::apiResource('products', ProductController::class)`: A convenient way to define a full set of RESTful routes for a resource, similar to `Route::resource` but without `create` and `edit` routes (as APIs typically don't serve HTML forms).

## 2. API Controllers

API controllers are similar to web controllers but typically return JSON responses instead of views.

### a. Creating an API Controller

```bash
php artisan make:controller Api/ProductController --api --model=Product
```

*   `--api`: Generates a controller with methods for `index`, `store`, `show`, `update`, `destroy` (without `create` and `edit`).
*   `--model=Product`: Generates a controller that is aware of the `Product` model.

### b. Example API Controller

```php
// app/Http/Controllers/Api/ProductController.php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use App\Http\Resources\ProductResource; // Assuming a ProductResource

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return ProductResource::collection(Product::all());
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
        ]);

        $product = Product::create($validated);
        return new ProductResource($product);
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        return new ProductResource($product);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric|min:0',
        ]);

        $product->update($validated);
        return new ProductResource($product);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
        $product->delete();
        return response()->noContent(); // 204 No Content
    }
}
```

## 3. API Resources

API resources allow you to transform your Eloquent models and model collections into JSON that is sent back to your users. This provides a layer between your models and your API responses, allowing you to customize the JSON structure.

### a. Creating an API Resource

```bash
php artisan make:resource ProductResource
```

This creates `app/Http/Resources/ProductResource.php`.

### b. Example API Resource

```php
// app/Http/Resources/ProductResource.php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'product_name' => $this->name,
            'details' => $this->description,
            'price_usd' => number_format($this->price, 2),
            'created_at' => $this->created_at->format('Y-m-d H:i:s'),
            'category' => $this->whenLoaded('category', function () {
                return [
                    'id' => $this->category->id,
                    'name' => $this->category->name,
                ];
            }),
        ];
    }
}
```

*   `$this->whenLoaded('category', ...)`: Conditionally includes the category data only if the category relationship has been loaded.

## 4. API Authentication (Laravel Sanctum)

Laravel Sanctum provides a simple authentication system for SPAs, mobile applications, and simple, token-based APIs.

### a. Installation

```bash
composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
```

### b. Add `HasApiTokens` Trait

Add the `Laravel\Sanctum\HasApiTokens` trait to your `App\Models\User` model.

```php
// app/Models/User.php

use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;
    // ...
}
```

### c. Protecting Routes

Use the `auth:sanctum` middleware in your `routes/api.php`.

```php
// routes/api.php
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
```

### d. Generating API Tokens

Users can generate API tokens for themselves.

```php
// In a controller or route
use Illuminate\Http\Request;

Route::post('/tokens/create', function (Request $request) {
    $token = $request->user()->createToken($request->token_name);
    return ['token' => $token->plainTextToken];
});
```

The client then sends this token in the `Authorization` header as a Bearer token.

```
Authorization: Bearer YOUR_API_TOKEN
```
