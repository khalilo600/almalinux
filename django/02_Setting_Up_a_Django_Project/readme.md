# 02 Setting Up a Django Project

This lesson covers the essential steps to set up a new Django project and application, including virtual environment creation, project initialization, and basic configuration.

## 1. Create a Virtual Environment

It's a best practice to use a virtual environment for every Python project. This isolates your project's dependencies from other Python projects and your system's global Python installation.

```bash
# Create a virtual environment named 'venv'
python -m venv venv

# Activate the virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate
```

Once activated, your terminal prompt will usually show `(venv)` indicating that you are in the virtual environment.

## 2. Install Django

With your virtual environment activated, install Django using pip:

```bash
pip install django
```

## 3. Create a Django Project

A Django project is a collection of settings and apps that make up a web application. Use the `django-admin startproject` command to create a new project.

```bash
django-admin startproject myproject .
```

*   `myproject`: The name of your project.
*   `.`: The dot at the end is important. It tells Django to create the project in the current directory, rather than creating a nested `myproject/myproject` directory.

This command creates the following structure:

```
myproject/
├── manage.py
└── myproject/
    ├── __init__.py
    ├── settings.py
    ├── urls.py
    └── wsgi.py
```

*   `manage.py`: A command-line utility that lets you interact with this Django project in various ways (e.g., run the development server, create apps, run migrations).
*   `myproject/`: The actual Python package for your project.
    *   `settings.py`: Project settings/configuration.
    *   `urls.py`: The root URL configuration for your project.
    *   `wsgi.py`: Entry-point for WSGI-compatible web servers.

## 4. Create a Django App

A Django project can contain multiple apps. An app is a self-contained module that handles a specific functionality (e.g., a blog, a user management system, a poll app).

```bash
python manage.py startapp myapp
```

This creates a `myapp` directory with the following structure:

```
myapp/
├── migrations/
│   └── __init__.py
├── __init__.py
├── admin.py
├── apps.py
├── models.py
├── tests.py
└── views.py
```

## 5. Register the App

For Django to recognize and use your new app, you need to register it in your project's `settings.py` file.

Open `myproject/settings.py` and add `'myapp'` to the `INSTALLED_APPS` list:

```python
# myproject/settings.py

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',
    'myapp', # Add your app here
]
```

## 6. Run Migrations

Django uses migrations to manage database schema changes. Before running the development server for the first time, you should apply the initial migrations for the built-in Django apps.

```bash
python manage.py migrate
```

This command creates the necessary database tables for Django's authentication system, admin interface, and other built-in features.

## 7. Run the Development Server

You can now start Django's lightweight development server to see your project in action:

```bash
python manage.py runserver
```

Open your web browser and navigate to `http://127.0.0.1:8000/`. You should see a "The install worked successfully! Congratulations!" page.

## 8. Create a Superuser (Optional but Recommended)

To access the Django admin interface, you'll need a superuser account:

```bash
python manage.py createsuperuser
```

Follow the prompts to create a username, email, and password. After creating the superuser, you can access the admin interface at `http://127.0.0.1:8000/admin/`.
