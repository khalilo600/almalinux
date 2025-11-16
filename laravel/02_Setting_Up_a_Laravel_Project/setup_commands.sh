#!/bin/bash

echo "--- Setting up Laravel Project ---"

# 1. Install Composer (conceptual - assume it's installed)
# echo "Please ensure Composer is installed on your system."
# composer --version

# 2. Create a new Laravel Project
echo "Creating new Laravel project 'example-app'..."
composer create-project laravel/laravel example-app
echo "Laravel project created."

# 3. Navigate into the project directory
echo "Navigating into 'example-app'..."
cd example-app
echo "Current directory: $(pwd)"

# 4. Environment Configuration
echo "Copying .env.example to .env..."
cp .env.example .env
echo "Generating application key..."
php artisan key:generate
echo "Application key generated."

# 5. Configure Database (conceptual - modify .env manually)
echo "--- Next Steps: ---"
echo "1. (Optional) Configure your database in the '.env' file."
echo "2. (Optional) Run migrations: 'php artisan migrate'"
echo "3. Run the development server: 'php artisan serve'"
echo "4. Visit 'http://127.0.0.1:8000' in your browser."
