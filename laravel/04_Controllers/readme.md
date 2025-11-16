# 04 Controllers

Controllers are a fundamental part of the Model-View-Controller (MVC) architectural pattern that Laravel follows. They act as an intermediary between incoming HTTP requests and the application's business logic and views. Controllers group related request handling logic into a single class, making your code more organized and maintainable.

## 1. Creating a Controller

You can create a new controller using the Artisan command-line tool:

```bash
php artisan make:controller PostController
```

This will create a new file at `app/Http/Controllers/PostController.php` with a basic class structure:

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PostController extends Controller
{
    //
}
```

## 2. Defining Controller Actions

Controller actions are methods within your controller class that handle specific HTTP requests.

```php
<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return view('posts.index', ['posts' => []]); // Example: return a view
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return view('posts.create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // Validate and store the new post
        return redirect('/posts');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        return view('posts.show', ['id' => $id]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        return view('posts.edit', ['id' => $id]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // Validate and update the post
        return redirect('/posts/'.$id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        // Delete the post
        return redirect('/posts');
    }
}
```

## 3. Connecting Routes to Controllers

You connect routes to controller actions in your `routes/web.php` (or `api.php`) file.

```php
// routes/web.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;

Route::get('/posts', [PostController::class, 'index']);
Route::get('/posts/create', [PostController::class, 'create']);
Route::post('/posts', [PostController::class, 'store']);
Route::get('/posts/{id}', [PostController::class, 'show']);
Route::get('/posts/{id}/edit', [PostController::class, 'edit']);
Route::put('/posts/{id}', [PostController::class, 'update']);
Route::delete('/posts/{id}', [PostController::class, 'destroy']);
```

## 4. Resource Controllers

Laravel's resource routing assigns the typical "CRUD" routes to a controller with a single line of code.

```php
// routes/web.php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PostController;

Route::resource('posts', PostController::class);
```

This single line registers multiple routes to various actions in `PostController`:

| Verb     | URI                  | Action   | Route Name       |
| :------- | :------------------- | :------- | :--------------- |
| `GET`    | `/posts`             | `index`  | `posts.index`    |
| `GET`    | `/posts/create`      | `create` | `posts.create`   |
| `POST`   | `/posts`             | `store`  | `posts.store`    |
| `GET`    | `/posts/{post}`      | `show`   | `posts.show`     |
| `GET`    | `/posts/{post}/edit` | `edit`   | `posts.edit`     |
| `PUT/PATCH`| `/posts/{post}`    | `update` | `posts.update`   |
| `DELETE` | `/posts/{post}`      | `destroy`| `posts.destroy`  |

## 5. The `Request` Object

The `Illuminate\Http\Request` object provides an object-oriented way to interact with the current HTTP request. It gives you access to input, files, headers, and more.

```php
public function store(Request $request)
{
    $name = $request->input('name'); // Get input field 'name'
    $email = $request->email;       // Access as a dynamic property
    $all_input = $request->all();   // Get all input as an array
    $has_file = $request->hasFile('avatar'); // Check if a file was uploaded
    // ...
}
```

## 6. Controller Best Practices

*   **Keep Controllers Thin:** Controllers should primarily coordinate between models and views. Avoid putting complex business logic directly in controllers.
*   **Use Form Requests:** For complex validation, use Form Request classes.
*   **Use Service Classes:** Extract complex business logic into dedicated service classes.
*   **Dependency Injection:** Laravel's service container automatically injects dependencies into your controller constructors and methods.
