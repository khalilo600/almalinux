# 22 Introduction to Composer

Composer is a dependency manager for PHP. It allows you to declare the libraries your project depends on and it will manage (install/update) them for you.

## Why use a dependency manager?

In modern web development, projects often rely on third-party libraries (packages) to perform common tasks. For example, you might use a library for logging, another for handling HTTP requests, and another for database access.

Composer simplifies the process of:

*   **Finding packages:** Packagist is the main Composer repository. You can find thousands of reusable PHP packages at [packagist.org](https://packagist.org/).
*   **Installing packages:** Composer downloads the required packages into a `vendor` directory in your project.
*   **Managing versions:** You can specify the version of a package you want to use, and Composer will handle version constraints and updates.
*   **Autoloading:** Composer generates an autoloader file that makes it easy to use the classes from the packages you've installed without needing to write a bunch of `require` or `include` statements.

## `composer.json`

The `composer.json` file is the heart of a Composer-managed project. It describes your project and its dependencies.

Here is a basic example:

```json
{
    "name": "my-vendor/my-project",
    "description": "A brief description of my project.",
    "require": {
        "monolog/monolog": "2.0.*"
    }
}
```

*   `name`: The name of your package (vendor/project).
*   `description`: A short description of your package.
*   `require`: A list of packages required by your project.

## Common Composer Commands

*   `composer install`: Reads the `composer.json` file, resolves the dependencies, and installs them into the `vendor` directory. If a `composer.lock` file exists, it will install the exact versions from that file.
*   `composer update`: Updates your dependencies to their latest versions according to the version constraints in `composer.json`, and updates the `composer.lock` file.
*   `composer require <vendor>/<package>`: Adds a new package to the `require` section of your `composer.json` file and installs it.
*   `composer remove <vendor>/<package>`: Removes a package from your `composer.json` file and uninstalls it.

## Autoloading

After installing your dependencies, you need to include the autoloader file in your PHP script:

```php
require 'vendor/autoload.php';
```

Once you do this, you can use the classes from your installed packages without any more `include` or `require` calls.

```php
use Monolog\Logger;
use Monolog\Handler\StreamHandler;

// create a log channel
$log = new Logger('name');
$log->pushHandler(new StreamHandler('path/to/your.log', Logger::WARNING));

// add records to the log
$log->warning('Foo');
```