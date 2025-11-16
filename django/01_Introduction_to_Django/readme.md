# 01 Introduction to Django

Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Built by experienced developers, it takes care of much of the hassle of web development, so you can focus on writing your app without needing to reinvent the wheel.

## Why Django?

*   **"Batteries-included":** Django comes with many features out of the box, including an ORM (Object-Relational Mapper), an admin panel, authentication, and more.
*   **Fast Development:** Designed to help developers take applications from concept to completion as quickly as possible.
*   **Secure:** Django helps developers avoid many common security mistakes, such as SQL injection, cross-site scripting, cross-site request forgery, and clickjacking.
*   **Scalable:** Used by many high-traffic sites like Instagram, Pinterest, and NASA.
*   **Versatile:** Can be used for almost any type of website, from content management systems and wikis to social networks and scientific computing platforms.
*   **DRY Principle:** "Don't Repeat Yourself" - Django aims to minimize repetition in code.

## The MVT Architecture

Django follows the Model-View-Template (MVT) architectural pattern, which is a variation of the Model-View-Controller (MVC) pattern.

*   **Model:** The data access layer. It describes your data structure and provides ways to manage, query, and update data. Django's ORM maps Python classes to database tables.
*   **View:** The business logic layer. It receives web requests, interacts with the Model to fetch or update data, and then passes the data to the Template. In Django, a "view" is a Python function or class that takes a web request and returns a web response.
*   **Template:** The presentation layer. It defines how the data is displayed to the user. Django's templating language allows you to embed Python-like logic within HTML.

## Key Components of a Django Project

*   **Project:** The entire web application. It contains settings, URLs, and one or more "apps".
*   **App:** A self-contained module within a project that handles a specific functionality (e.g., a blog app, a user management app). Apps are reusable and can be plugged into different Django projects.
*   **`settings.py`:** Configuration file for the Django project (database settings, installed apps, static files, etc.).
*   **`urls.py`:** Defines URL patterns that map URLs to views.
*   **`models.py`:** Defines the data models (database tables) using Python classes.
*   **`views.py`:** Contains the logic for handling web requests and returning responses.
*   **`templates/`:** Directory for HTML templates.

## Setting up a Django Project (Conceptual)

To start a Django project, you typically use the `django-admin` command-line utility.

1.  **Install Django:**
    ```bash
    pip install django
    ```
2.  **Create a new project:**
    ```bash
    django-admin startproject myproject
    ```
3.  **Create an app:**
    ```bash
    cd myproject
    python manage.py startapp myapp
    ```
4.  **Run the development server:**
    ```bash
    python manage.py runserver
    ```

## Example: A Simple "Hello, World!" View

This is a conceptual example. To run this, you would need a full Django project setup.

### `myproject/myapp/views.py`

```python
from django.http import HttpResponse

def hello_world(request):
    return HttpResponse("Hello, Django World!")
```

### `myproject/myapp/urls.py`

```python
from django.urls import path
from . import views

urlpatterns = [
    path('hello/', views.hello_world, name='hello_world'),
]
```

### `myproject/myproject/urls.py` (Project-level URL configuration)

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('myapp/', include('myapp.urls')),
]
```

After setting this up and running `python manage.py runserver`, you could visit `http://127.0.0.1:8000/myapp/hello/` in your browser to see "Hello, Django World!".
