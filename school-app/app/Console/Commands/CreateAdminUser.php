<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Spatie\Permission\Models\Role;
use App\Models\User;

class CreateAdminUser extends Command
{
    protected $signature = 'make:admin {email=admin@example.com} {--password=password} {--name=Admin}';
    protected $description = 'Create an admin user and assign the admin role';

    public function handle()
    {
        $email = $this->argument('email');
        $password = $this->option('password');
        $name = $this->option('name');

        $user = User::updateOrCreate(
            ['email' => $email],
            ['name' => $name, 'password' => $password]
        );

        if (method_exists($user, 'assignRole')) {
            Role::firstOrCreate(['name' => 'admin']);
            $user->assignRole('admin');
        }

        $this->info("Admin user created/updated: {$email} (password: {$password})");

        return 0;
    }
}
