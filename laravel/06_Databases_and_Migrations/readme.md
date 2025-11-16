# 06 Databases and Migrations

Laravel provides powerful tools for interacting with databases, primarily through its Eloquent ORM and database migrations. This lesson covers how to configure your database, create database tables using migrations, and seed your database with initial data.

## 1. Database Configuration

Database connection settings are defined in your `.env` file and configured in `config/database.php`.

### `.env`

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_db
DB_USERNAME=root
DB_PASSWORD=
```

### `config/database.php`

This file defines all of your database connections. The values from `.env` are loaded here.

```php
// config/database.php

'connections' => [
    'mysql' => [
        'driver' => 'mysql',
        'url' => env('DATABASE_URL'),
        'host' => env('DB_HOST', '127.0.0.1'),
        'port' => env('DB_PORT', '3306'),
        'database' => env('DB_DATABASE', 'forge'),
        'username' => env('DB_USERNAME', 'forge'),
        'password' => env('DB_PASSWORD', ''),
        // ... other settings
    ],
    // ... other connections
],
```

## 2. Database Migrations

Migrations are like version control for your database, allowing your team to define and share the application's database schema definition. They make it easy to modify and share the database schema across different development environments.

### a. Creating a Migration

You can create a new migration using the Artisan command-line tool:

```bash
php artisan make:migration create_products_table
```

This will create a new migration file in the `database/migrations` directory. The filename will include a timestamp, ensuring migrations are applied in the correct order.

```php
// database/migrations/YYYY_MM_DD_HHMMSS_create_products_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description')->nullable();
            $table->decimal('price', 8, 2);
            $table->timestamps(); // Adds created_at and updated_at columns
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
```

*   `up()` method: Defines the changes to be made to the database (e.g., creating a table).
*   `down()` method: Defines how to reverse the changes made by the `up()` method (e.g., dropping a table).

### b. Running Migrations

To execute your migrations and create the database tables:

```bash
php artisan migrate
```

### c. Rolling Back Migrations

*   `php artisan migrate:rollback`: Rolls back the last batch of migrations.
*   `php artisan migrate:reset`: Rolls back all migrations.
*   `php artisan migrate:refresh`: Rolls back all migrations and then re-runs them.
*   `php artisan migrate:fresh`: Drops all tables from the database and then re-runs all migrations.

## 3. Database Seeding

Database seeding allows you to populate your database with dummy data for testing or initial setup.

### a. Creating a Seeder

```bash
php artisan make:seeder ProductSeeder
```

This creates a new file in `database/seeders/ProductSeeder.php`.

```php
// database/seeders/ProductSeeder.php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Product; // Assuming a Product model

class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::create([
            'name' => 'Laptop',
            'description' => 'Powerful laptop for work and gaming.',
            'price' => 1200.00,
        ]);

        Product::create([
            'name' => 'Mouse',
            'description' => 'Ergonomic wireless mouse.',
            'price' => 25.50,
        ]);
    }
}
```

### b. Running Seeders

To run a specific seeder:

```bash
php artisan db:seed --class=ProductSeeder
```

To run all seeders (defined in `database/seeders/DatabaseSeeder.php`):

```bash
php artisan db:seed
```

You can also combine refreshing migrations and seeding:

```bash
php artisan migrate:fresh --seed
```
