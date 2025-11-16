# 10 Static Files and Media

In web development, "static files" are files that are served directly to the user (e.g., CSS, JavaScript, images) and don't change dynamically. "Media files" are user-uploaded files (e.g., profile pictures, document uploads). Django provides robust mechanisms for managing both.

## 1. Static Files Configuration

Django's `staticfiles` app (which is in `INSTALLED_APPS` by default) helps manage static files.

### `settings.py` Configuration

```python
# myproject/settings.py

import os

# Build paths inside the project like this: BASE_DIR / 'subdir'.
BASE_DIR = Path(__file__).resolve().parent.parent

# Static files (CSS, JavaScript, Images)
# https://docs.djangoproject.com/en/stable/howto/static-files/

STATIC_URL = '/static/' # The URL prefix for static files

# Additional locations of static files
STATICFILES_DIRS = [
    BASE_DIR / "static", # Project-wide static files
]

# The directory where `collectstatic` will gather all static files for deployment
STATIC_ROOT = BASE_DIR / "staticfiles"
```

*   `STATIC_URL`: The URL that will be used to access static files.
*   `STATICFILES_DIRS`: A list of directories where Django will look for static files, in addition to the `static/` subdirectory of each app. This is typically used for project-wide static assets.
*   `STATIC_ROOT`: The absolute path to the directory where `collectstatic` will gather all static files for deployment. This directory should not contain any other files and should not be under version control.

### Organizing Static Files

*   **App-specific static files:** Place them in `myapp/static/myapp/` (e.g., `myapp/static/myapp/style.css`). This prevents naming conflicts if multiple apps have files with the same name.
*   **Project-wide static files:** Place them in the directory specified by `STATICFILES_DIRS` (e.g., `myproject/static/`).

## 2. Serving Static Files in Development

During development, Django's development server can serve static files.

1.  Ensure `django.contrib.staticfiles` is in `INSTALLED_APPS`.
2.  Ensure `STATIC_URL` is defined in `settings.py`.
3.  In your project's `urls.py`, add the following at the end (only for development):

    ```python
    # myproject/urls.py
    from django.contrib import admin
    from django.urls import path, include
    from django.conf import settings
    from django.conf.urls.static import static

    urlpatterns = [
        path('admin/', admin.site.urls),
        # ... other URL patterns
    ]

    if settings.DEBUG:
        urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
        urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT) # For media files
    ```

## 3. Using Static Files in Templates

To use static files in your templates:

1.  Load the `staticfiles` template tags at the top of your template: `{% load static %}`
2.  Use the `static` template tag to refer to your static files:

    ```html
    <link rel="stylesheet" href="{% static 'myapp/style.css' %}">
    <img src="{% static 'myapp/logo.png' %}" alt="Logo">
    <script src="{% static 'myapp/main.js' %}"></script>
    ```

## 4. Media Files Configuration

Media files are user-uploaded files. They require separate configuration.

### `settings.py` Configuration

```python
# myproject/settings.py

MEDIA_URL = '/media/' # The URL prefix for media files
MEDIA_ROOT = BASE_DIR / "media" # The absolute path to the directory where user-uploaded files will be stored
```

*   `MEDIA_URL`: The URL that will be used to access media files.
*   `MEDIA_ROOT`: The absolute path to the directory where user-uploaded files will be stored.

## 5. Serving Media Files in Development

Similar to static files, you need to configure Django to serve media files during development. Add the `static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)` line to your project's `urls.py` within the `if settings.DEBUG:` block.

## 6. Handling Media Files in Models and Forms

### Model Field

Use `ImageField` or `FileField` in your models.

```python
# myapp/models.py
from django.db import models

class Product(models.Model):
    name = models.CharField(max_length=100)
    image = models.ImageField(upload_to='products/') # Files will be stored in MEDIA_ROOT/products/
    description = models.TextField()

    def __str__(self):
        return self.name
```

### Form

When using `ModelForm` for a model with `FileField` or `ImageField`, ensure your HTML form has `enctype="multipart/form-data"`.

```html
<form method="post" enctype="multipart/form-data">
    {% csrf_token %}
    {{ form.as_p }}
    <button type="submit">Upload</button>
</form>
```

### Accessing Media Files in Templates

```html
{% if product.image %}
    <img src="{{ product.image.url }}" alt="{{ product.name }}">
{% endif %}
```

## 7. Deployment Considerations

For production, Django's development server should *not* be used to serve static or media files. You should configure your web server (e.g., Nginx, Apache) to serve these files directly, or use a CDN (Content Delivery Network). The `collectstatic` command gathers all static files into `STATIC_ROOT` for this purpose.
