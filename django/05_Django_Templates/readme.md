# 05 Django Templates

Django's template language is a powerful and flexible way to generate dynamic HTML. It allows you to embed Python-like logic within HTML files to display data passed from your views.

## 1. Template Loading

Django needs to know where to find your template files. This is configured in your project's `settings.py` file within the `TEMPLATES` setting.

```python
# myproject/settings.py

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [], # Add project-level template directories here
        'APP_DIRS': True, # Look for 'templates' directory inside each app
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]
```

*   `APP_DIRS: True`: This tells Django to look for a `templates` subdirectory inside each installed app. This is the most common and recommended way to organize templates.
*   `DIRS`: You can specify additional directories where Django should look for templates. This is useful for project-wide templates (e.g., base templates, 404 pages).

## 2. Template Syntax

Django's template language uses a few key constructs:

*   **Variables:** `{{ variable }}`
    *   Variables are replaced with values from the context when the template is rendered.
    *   You can access attributes of objects or items of dictionaries using a dot (`.`) lookup.
    *   Example: `{{ user.username }}`, `{{ product.price }}`, `{{ my_dict.key }}`.

*   **Tags:** `{% tag %}`
    *   Tags provide control flow (loops, conditionals) and other logic.
    *   Example: `{% for item in list %}`, `{% if user.is_authenticated %}`, `{% extends "base.html" %}`.

*   **Filters:** `{{ variable|filter }}`
    *   Filters transform the display of variables.
    *   Example: `{{ name|lower }}`, `{{ bio|truncatewords:30 }}`, `{{ pub_date|date:"F j, Y" }}`.

*   **Comments:** `{# comment #}` or `{% comment %} ... {% endcomment %}`

## 3. Template Inheritance

Template inheritance is a powerful feature that allows you to build a base "skeleton" template that contains all the common parts of your site and then define "blocks" that child templates can override.

### `base.html` (Parent Template)

```html
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Site{% endblock %}</title>
</head>
<body>
    <div id="sidebar">
        {% block sidebar %}
        <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/blog/">Blog</a></li>
        </ul>
        {% endblock %}
    </div>

    <div id="content">
        {% block content %}
        {% endblock %}
    </div>
</body>
</html>
```

### `child.html` (Child Template)

```html
{% extends "base.html" %}

{% block title %}My Blog Post{% endblock %}

{% block content %}
    <h1>Welcome to my blog!</h1>
    <p>This is my first blog post.</p>
{% endblock %}
```

## 4. Rendering Templates in Views

You use the `render()` shortcut function in your views to render templates.

```python
# myapp/views.py
from django.shortcuts import render

def my_view(request):
    context = {
        'name': 'Alice',
        'age': 30,
        'items': ['apple', 'banana', 'cherry']
    }
    return render(request, 'myapp/my_template.html', context)
```

## 5. Static Files in Templates

To use static files (CSS, JavaScript, images) in your templates, you need to:

1.  Load the `staticfiles` tag: `{% load static %}`
2.  Refer to static files using the `static` tag: `<img src="{% static 'myapp/image.png' %}" alt="My Image">`

This will be covered in more detail in a later lesson.
