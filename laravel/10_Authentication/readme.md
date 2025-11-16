# 10 Authentication

Authentication is the process of verifying who a user is. Laravel provides a robust and easy-to-use authentication system out of the box, making it simple to implement user registration, login, and logout functionality.

## 1. Configuration

Laravel's authentication configuration is located in `config/auth.php`. This file contains several options for configuring authentication "guards" and "providers".

*   **Guards:** Define how users are authenticated for each request. The default `web` guard uses session storage and cookies. The `api` guard uses tokens.
*   **Providers:** Define how users are retrieved from your persistent storage (e.g., database or other services). The default `users` provider uses the Eloquent `App\Models\User` model.

## 2. Database Preparation

Laravel's authentication system works with a `users` table in your database.

### a. Migration

Ensure you have the `create_users_table` migration in your `database/migrations` directory. This migration is included by default in new Laravel projects.

```php
// database/migrations/YYYY_MM_DD_HHMMSS_create_users_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('users');
    }
};
```

### b. Run Migrations

```bash
php artisan migrate
```

## 3. User Model

The `App\Models\User` model is configured to use Laravel's authentication features. It implements the `Illuminate\Contracts\Auth\Authenticatable` contract.

```php
// app/Models/User.php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens; // If using Sanctum for API authentication

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
    ];
}
```

## 4. Authentication Scaffolding (Laravel Breeze/Jetstream)

Laravel provides official "starter kits" like Breeze and Jetstream that quickly scaffold your application with all the necessary authentication views, routes, and controllers. This is the recommended way to get started with authentication.

### a. Install Breeze

```bash
composer require laravel/breeze --dev
php artisan breeze:install
npm install
npm run dev
php artisan migrate
```

This will install login, registration, password reset, email verification, and password confirmation features.

## 5. Manual Authentication (Conceptual)

If you don't use a starter kit, you can manually implement authentication.

### a. Login

```php
// app/Http/Controllers/AuthController.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    if (Auth::attempt($credentials)) {
        $request->session()->regenerate();
        return redirect()->intended('dashboard');
    }

    return back()->withErrors([
        'email' => 'The provided credentials do not match our records.',
    ])->onlyInput('email');
}
```

### b. Logout

```php
// app/Http/Controllers/AuthController.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/');
}
```

### c. Register

```php
// app/Http/Controllers/AuthController.php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

public function register(Request $request)
{
    $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'email' => ['required', 'string', 'email', 'max:255', 'unique:users'],
        'password' => ['required', 'confirmed', 'min:8'],
    ]);

    $user = User::create([
        'name' => $request->name,
        'email' => $request->email,
        'password' => Hash::make($request->password),
    ]);

    Auth::login($user);
    return redirect('dashboard');
}
```

## 6. Protecting Routes

You can protect routes using the `auth` middleware.

```php
// routes/web.php
Route::middleware('auth')->group(function () {
    Route::get('/dashboard', function () {
        return view('dashboard');
    })->name('dashboard');
});
```

## 7. Accessing Authenticated User

You can access the currently authenticated user via the `Auth` facade or the `Request` object.

```php
// In a controller
use Illuminate\Support\Facades\Auth;
$user = Auth::user();

// In a view
<p>Welcome, {{ Auth::user()->name }}!</p>
```
