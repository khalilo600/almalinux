# 12 Artisan Console

Artisan is the command-line interface included with Laravel. It provides a number of helpful commands that can assist you while you build your application. It's a powerful tool for automating repetitive tasks, generating boilerplate code, and interacting with your application from the terminal.

## 1. Basic Usage

You can view a list of all available Artisan commands by running the `list` command:

```bash
php artisan list
```

To get help for a specific command, you can use the `help` command:

```bash
php artisan help make:controller
```

## 2. Common Artisan Commands

*   **`serve`:** Starts a local development server.
    ```bash
    php artisan serve
    ```
*   **`make:controller`:** Creates a new controller class.
    ```bash
    php artisan make:controller PhotoController
    php artisan make:controller PhotoController --resource # Creates a resource controller
    ```
*   **`make:model`:** Creates a new Eloquent model class.
    ```bash
    php artisan make:model Flight
    php artisan make:model Post -m # Creates model and migration
    ```
*   **`make:migration`:** Creates a new database migration file.
    ```bash
    php artisan make:migration create_users_table
    ```
*   **`migrate`:** Runs all pending database migrations.
    ```bash
    php artisan migrate
    ```
*   **`migrate:rollback`:** Rolls back the last batch of database migrations.
    ```bash
    php artisan migrate:rollback
    ```
*   **`db:seed`:** Seeds the database with records.
    ```bash
    php artisan db:seed
    php artisan db:seed --class=UserSeeder
    ```
*   **`tinker`:** Provides a powerful REPL (Read-Eval-Print Loop) for interacting with your application from the command line.
    ```bash
    php artisan tinker
    >>> App\Models\User::all();
    ```
*   **`key:generate`:** Sets the application key in your `.env` file.
    ```bash
    php artisan key:generate
    ```
*   **`cache:clear`:** Clears the application cache.
    ```bash
    php artisan cache:clear
    ```
*   **`config:clear`:** Clears the configuration cache.
    ```bash
    php artisan config:clear
    ```
*   **`route:list`:** Displays a list of all registered routes in your application.
    ```bash
    php artisan route:list
    ```
*   **`make:middleware`:** Creates a new middleware class.
    ```bash
    php artisan make:middleware OldMiddleware
    ```
*   **`make:request`:** Creates a new form request class.
    ```bash
    php artisan make:request StoreBlogPost
    ```
*   **`make:policy`:** Creates a new policy class.
    ```bash
    php artisan make:policy PostPolicy --model=Post
    ```

## 3. Writing Custom Artisan Commands

You can create your own custom Artisan commands to encapsulate application-specific tasks.

### a. Creating a Command

```bash
php artisan make:command SendEmails
```

This creates `app/Console/Commands/SendEmails.php`.

### b. Defining the Command

```php
// app/Console/Commands/SendEmails.php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class SendEmails extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'email:send {user} {--queue}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Send a marketing email to a user';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $user = $this->argument('user');
        $queue = $this->option('queue');

        if ($queue) {
            $this->info("Sending email to {$user} via queue...");
        } else {
            $this->info("Sending email to {$user} directly...");
        }

        // Logic to send email
        // ...

        $this->comment('Email sent successfully!');
    }
}
```

*   `$signature`: Defines the command's name, arguments, and options.
    *   `{user}`: A required argument.
    *   `{--queue}`: An optional flag (boolean option).
*   `$description`: A short description of the command.
*   `handle()`: Contains the command's logic.
    *   `$this->argument('name')`: Retrieves an argument.
    *   `$this->option('name')`: Retrieves an option.
    *   `$this->info()`, `$this->comment()`, `$this->error()`, `$this->warn()`: For colored output.

### c. Registering the Command

Custom commands are automatically registered by Laravel if they are placed in the `app/Console/Commands` directory.

### d. Running a Custom Command

```bash
php artisan email:send JohnDoe
php artisan email:send JaneDoe --queue
```
