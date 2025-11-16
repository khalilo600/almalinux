<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\AuthServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Gate;
use App\Models\User;
use App\Models\Post;
use App\Policies\PostPolicy;

class AuthServiceProvider extends ServiceProvider
{
    /**
     * The model to policy mappings for the application.
     *
     * @var array<class-string, class-string>
     */
    protected $policies = [
        Post::class => PostPolicy::class,
    ];

    /**
     * Register any authentication / authorization services.
     */
    public function boot(): void
    {
        // Define a Gate for admin dashboard access
        Gate::define('view-admin-dashboard', function (User $user) {
            return $user->is_admin;
        });

        // Define a Gate for editing settings
        Gate::define('edit-settings', function (User $user) {
            return $user->hasRole('editor'); // Assuming hasRole method on User
        });
    }
}
