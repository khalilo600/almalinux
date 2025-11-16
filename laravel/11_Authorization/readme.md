# 11 Authorization

While authentication verifies *who* a user is, authorization determines *what* an authenticated user can do. Laravel provides several ways to organize your authorization logic, including gates and policies.

## 1. Gates

Gates are simple, closure-based authorization checks. They are useful for authorization that doesn't directly relate to a specific model or resource.

### a. Defining Gates

Gates are typically defined in the `AuthServiceProvider`'s `boot` method.

```php
// app/Providers/AuthServiceProvider.php

use Illuminate\Support\Facades\Gate;
use App\Models\User;

public function boot(): void
{
    Gate::define('view-admin-dashboard', function (User $user) {
        return $user->is_admin; // Assuming User model has an 'is_admin' attribute
    });

    Gate::define('edit-settings', function (User $user) {
        return $user->hasRole('editor'); // Assuming User model has a 'hasRole' method
    });
}
```

### b. Authorizing Actions Using Gates

*   **In Controllers:**
    ```php
    use Illuminate\Support\Facades\Gate;

    public function showAdminDashboard()
    {
        if (Gate::allows('view-admin-dashboard')) {
            // The user can view the admin dashboard
        } else {
            abort(403); // Forbidden
        }
    }
    ```
*   **In Blade Templates:**
    ```html
    @can('view-admin-dashboard')
        <a href="/admin/dashboard">Admin Dashboard</a>
    @endcan

    @cannot('view-admin-dashboard')
        <p>You do not have access to the admin dashboard.</p>
    @endcannot
    ```
*   **In Routes:**
    ```php
    Route::get('/admin/dashboard', function () {
        // ...
    })->middleware('can:view-admin-dashboard');
    ```

## 2. Policies

Policies are classes that organize authorization logic around a particular model or resource. For example, if your application builds a blog, you might have a `PostPolicy` to authorize users to create, view, update, or delete posts.

### a. Creating a Policy

You can create a new policy using the Artisan command-line tool:

```bash
php artisan make:policy PostPolicy --model=Post
```

This will create `app/Policies/PostPolicy.php` and automatically register it in `AuthServiceProvider`.

```php
// app/Policies/PostPolicy.php

namespace App\Policies;

use App\Models\User;
use App\Models\Post; // Assuming a Post model
use Illuminate\Auth\Access\Response;

class PostPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(User $user): bool
    {
        //
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(User $user, Post $post): bool
    {
        return true; // Anyone can view posts
    }

    /**
     * Determine whether the user can create models.
     */
    public function create(User $user): bool
    {
        return $user->is_admin; // Only admins can create posts
    }

    /**
     * Determine whether the user can update the model.
     */
    public function update(User $user, Post $post): bool
    {
        return $user->id === $post->user_id; // Only the post owner can update
    }

    /**
     * Determine whether the user can delete the model.
     */
    public function delete(User $user, Post $post): bool
    {
        return $user->id === $post->user_id || $user->is_admin; // Owner or admin can delete
    }

    // ... other methods like restore, forceDelete
}
```

### b. Registering Policies

Policies are registered in the `$policies` array of your `AuthServiceProvider`. This is often done automatically when you use `make:policy --model`.

```php
// app/Providers/AuthServiceProvider.php

protected $policies = [
    Post::class => PostPolicy::class,
];
```

### c. Authorizing Actions Using Policies

*   **In Controllers:**
    ```php
    use App\Models\Post;
    use Illuminate\Http\Request;

    public function update(Request $request, Post $post)
    {
        $this->authorize('update', $post); // Authorize the 'update' action on the $post

        // The current user can update the post
        // ... update logic ...
    }
    ```
*   **In Blade Templates:**
    ```html
    @can('update', $post)
        <a href="/posts/{{ $post->id }}/edit">Edit Post</a>
    @endcan

    @cannot('update', $post)
        <p>You cannot edit this post.</p>
    @endcannot
    ```

## 3. Middleware for Authorization

Laravel's `can` middleware can be used to authorize actions in your routes.

```php
Route::get('/posts/{post}/edit', function (Post $post) {
    // The current user can edit the post
})->middleware('can:update,post'); // 'update' is the policy method, 'post' is the route parameter
```
