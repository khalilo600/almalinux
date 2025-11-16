# 03 Django Apps and Views

This lesson delves into the core concepts of Django applications and how to create simple views to handle web requests and return responses.

## Django Apps

In Django, a "project" is a collection of configurations and apps. An "app" is a web application that does something specific — for example, a blog system, a public record database, or a small poll app.

*   **Self-contained:** Apps are designed to be self-contained and reusable. You can take an app from one project and plug it into another.
*   **Modularity:** Breaking down functionality into apps helps keep your code organized and manageable.

### Creating an App

You create an app using the `startapp` command:

```bash
python manage.py startapp myapp
```

This creates a directory structure for your app, including `models.py`, `views.py`, `admin.py`, etc.

### Registering an App

For Django to recognize your app, you must add its name to the `INSTALLED_APPS` setting in your project's `settings.py` file.

```python
# myproject/settings.py
INSTALLED_APPS = [
    # ... other apps
    'myapp', # Your new app
]
```

## Django Views

A view in Django is a Python function or class that takes a web request and returns a web response. The response can be the HTML contents of a Web page, a redirect, an HTTP error, or an XML document, or an image, etc.

### Function-Based Views

These are Python functions that accept an `HttpRequest` object as their first argument and return an `HttpResponse` object.

```python
# myapp/views.py

from django.http import HttpResponse
from django.shortcuts import render # Used for rendering templates

def index(request):
    """
    A simple view that returns an HTTP response.
    """
    return HttpResponse("Hello, this is the index view of myapp!")

def greeting(request, name):
    """
    A view that takes a parameter from the URL.
    """
    return HttpResponse(f"Hello, {name}!")

def show_template(request):
    """
    A view that renders an HTML template.
    """
    context = {'message': 'Welcome to my template!'}
    return render(request, 'myapp/template.html', context)
```

### Class-Based Views (CBVs)

Django also supports class-based views, which allow you to structure your views as Python classes. We will cover these in more detail in a later lesson.

## Returning Responses

Views typically return one of the following:

*   **`HttpResponse`:** The simplest response, returning plain text or HTML.
*   **`render(request, template_name, context)`:** A shortcut function that loads a template, fills a context, and returns an `HttpResponse` object with the rendered template. This is the most common way to return HTML pages.
*   **`redirect(to)`:** Redirects the user to a different URL.
*   **`JsonResponse`:** Returns an HTTP response with JSON data (useful for APIs).

## Connecting Views to URLs

For a view to be accessible, you need to map it to a URL pattern in an `urls.py` file. This is covered in the next lesson.
