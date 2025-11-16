# 11 User Authentication

Django comes with a robust, built-in authentication system that handles user accounts, groups, permissions, and session management. This lesson covers how to use Django's authentication system to manage user login, logout, and registration.

## 1. Enabling the Authentication System

The authentication system is enabled by default in new Django projects. Ensure the following are in your `INSTALLED_APPS` in `settings.py`:

```python
# myproject/settings.py

INSTALLED_APPS = [
    # ...
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    # ...
]
```

Also, ensure you have run migrations to create the necessary database tables:

```bash
python manage.py migrate
```

## 2. User Model

Django's authentication system uses a `User` model. You can access it via `django.contrib.auth.models.User`. This model includes fields like `username`, `password`, `email`, `first_name`, `last_name`, `is_active`, `is_staff`, and `is_superuser`.

## 3. Login and Logout

Django provides built-in views and URL patterns for login and logout.

### a. URL Configuration

Add Django's authentication URLs to your project's `urls.py`:

```python
# myproject/urls.py

from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('django.contrib.auth.urls')), # Includes login, logout, password reset, etc.
    # ... your app URLs
]
```

### b. Login View

Django's `django.contrib.auth.views.LoginView` handles the login logic. You just need to provide a template.

**`myproject/settings.py` (add these settings):**

```python
# myproject/settings.py

LOGIN_REDIRECT_URL = '/' # URL to redirect to after successful login
LOGOUT_REDIRECT_URL = '/' # URL to redirect to after successful logout
LOGIN_URL = '/accounts/login/' # URL to redirect to for login if required
```

**`registration/login.html` (template for login):**

```html
<!-- myapp/templates/registration/login.html -->
{% extends "myapp/base.html" %}

{% block title %}Login{% endblock %}

{% block content %}
    <h2>Login</h2>
    <form method="post">
        {% csrf_token %}
        {{ form.as_p }}
        <button type="submit">Login</button>
    </form>
{% endblock %}
```

### c. Logout View

Django's `django.contrib.auth.views.LogoutView` handles logout.

## 4. User Registration

Django does not provide a built-in view for user registration out of the box, but it's straightforward to implement using Django's `UserCreationForm`.

### `myapp/views.py`

```python
from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login

def register(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user) # Log the user in after registration
            return redirect('home') # Redirect to a home page
    else:
        form = UserCreationForm()
    return render(request, 'registration/register.html', {'form': form})
```

### `myapp/urls.py`

```python
from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    # ... other app URLs
]
```

### `registration/register.html`

```html
<!-- myapp/templates/registration/register.html -->
{% extends "myapp/base.html" %}

{% block title %}Register{% endblock %}

{% block content %}
    <h2>Register</h2>
    <form method="post">
        {% csrf_token %}
        {{ form.as_p }}
        <button type="submit">Register</button>
    </form>
{% endblock %}
```

## 5. Protecting Views

You can restrict access to views based on whether a user is logged in or has specific permissions.

### a. `login_required` Decorator (for Function-Based Views)

```python
from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def protected_view(request):
    return render(request, 'myapp/protected.html')
```

### b. `LoginRequiredMixin` (for Class-Based Views)

```python
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic import TemplateView

class ProtectedView(LoginRequiredMixin, TemplateView):
    template_name = 'myapp/protected.html'
    # login_url = '/accounts/login/' # Can be set here or in settings.py
```

## 6. Accessing User Information in Templates

The `request.user` object is available in templates (thanks to `django.contrib.auth.context_processors.auth` in `settings.py`) and contains information about the current user.

```html
{% if user.is_authenticated %}
    <p>Welcome, {{ user.username }}!</p>
    <a href="{% url 'logout' %}">Logout</a>
{% else %}
    <p>You are not logged in.</p>
    <a href="{% url 'login' %}">Login</a> | <a href="{% url 'register' %}">Register</a>
{% endif %}
```
