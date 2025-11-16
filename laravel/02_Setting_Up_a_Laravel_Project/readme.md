# 02 Setting Up a Laravel Project

This lesson covers the essential steps to set up a new Laravel project, including Composer installation, project creation, environment configuration, and running the development server.

## 1. Install Composer

Composer is a dependency manager for PHP. Laravel uses Composer to manage its dependencies. If you don't have Composer installed, follow the instructions on the [official Composer website](https://getcomposer.org/download/).

To verify Composer installation, run:

```bash
composer --version
```

## 2. Create a New Laravel Project

You can create a new Laravel project using Composer's `create-project` command. This command will download the Laravel framework and all its dependencies.

```bash
composer create-project laravel/laravel example-app
```

*   `laravel/laravel`: The Composer package for the Laravel framework.
*   `example-app`: The name of the directory where your new project will be created.

Alternatively, if you have the Laravel Installer installed globally:

```bash
laravel new example-app
```

## 3. Navigate into the Project Directory

```bash
cd example-app
```

## 4. Environment Configuration

Laravel uses environment variables to manage application configuration (e.g., database credentials, API keys). These are stored in a `.env` file at the root of your project.

### a. Copy `.env.example`

Laravel ships with a `.env.example` file. You need to copy this to `.env`:

```bash
cp .env.example .env
```

### b. Generate Application Key

The application key is a random string that Laravel uses for encryption and hashing. It's crucial for security.

```bash
php artisan key:generate
```

This command will automatically update your `.env` file with a new `APP_KEY`.

## 5. Configure Database (Optional for initial setup)

By default, Laravel uses SQLite for its database, which is file-based and requires no additional setup. For more robust applications, you'll configure a database like MySQL or PostgreSQL in your `.env` file.

```dotenv
# .env

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_db
DB_USERNAME=root
DB_PASSWORD=
```

## 6. Run Migrations (Optional for initial setup)

If you configure a database, you can run migrations to create the necessary tables.

```bash
php artisan migrate
```

## 7. Run the Development Server

Laravel comes with a built-in development server that you can use to test your application locally.

```bash
php artisan serve
```

This will start a server, usually at `http://127.0.0.1:8000`. You can then open this URL in your web browser to see your new Laravel application.

## 8. Project Structure Overview

After setup, your project directory will look something like this:

```
example-app/
├── app/                  # Core application code (Models, Controllers, Providers)
├── bootstrap/            # Framework bootstrap files
├── config/               # Configuration files
├── database/             # Migrations, seeders, factories
├── public/               # Web server's document root (index.php, assets)
├── resources/            # Views (Blade templates), language files, assets
├── routes/               # Web, API, Console, Channel routes
├── storage/              # Compiled templates, sessions, cache, logs
├── tests/                # Automated tests
├── vendor/               # Composer dependencies
├── .env                  # Environment variables
├── .env.example          # Example environment variables
├── artisan               # Artisan console script
├── composer.json         # Composer dependencies definition
├── composer.lock         # Composer lock file
└── package.json          # Node.js dependencies (for frontend assets)
```
