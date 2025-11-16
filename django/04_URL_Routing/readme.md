# 04 URL Routing

URL routing is how Django maps URLs to views. It's a crucial part of defining the structure and navigation of your web application. Django uses a `urlpatterns` list in `urls.py` files to define these mappings.

## How Django Processes a Request

When a user requests a URL in a Django project:

1.  Django determines the root URLconf module (usually `myproject/urls.py` as specified in `settings.py`).
2.  Django loads that module and looks for a variable named `urlpatterns`.
3.  It then iterates through `urlpatterns`, trying to match the requested URL against each pattern.
4.  The first pattern that matches is used, and the associated view function is called with an `HttpRequest` object and any captured values from the URL.
5.  If no pattern matches, Django raises an `Http404` exception.

## `urlpatterns`

The `urlpatterns` variable is a Python list of `path()` and/or `re_path()` instances.

### `path()` Function

The `path()` function is the most common way to define URL patterns. It takes four arguments:

1.  **`route` (required):** A string that contains a URL pattern. This pattern is matched against the requested URL.
2.  **`view` (required):** The view function or class to call when the `route` matches.
3.  **`kwargs` (optional):** Arbitrary keyword arguments to pass to the view.
4.  **`name` (optional):** A name for the URL pattern. This allows you to refer to the URL dynamically from templates or other parts of your code without hardcoding the URL.

### Example `path()` usage

```python
# myapp/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('articles/2003/', views.special_case_2003),
    path('articles/<int:year>/', views.year_archive),
    path('articles/<int:year>/<int:month>/', views.month_archive),
    path('articles/<int:year>/<int:month>/<slug:slug>/', views.article_detail),
    path('hello/', views.hello_world, name='hello'), # Named URL pattern
]
```

### Path Converters

Django's `path()` function uses "path converters" to capture values from the URL and pass them as keyword arguments to the view function.

| Converter | Description                               |
| :-------- | :---------------------------------------- |
| `str`     | Matches any non-empty string, excluding `/` |
| `int`     | Matches zero or any positive integer      |
| `slug`    | Matches letters, numbers, hyphens, underscores |
| `uuid`    | Matches a universally unique identifier   |
| `path`    | Matches any non-empty string, including `/` |

## Including URLconfs

To keep your URL configurations organized, especially in projects with multiple apps, you can include URLconfs from other modules. This is done using the `include()` function.

```python
# myproject/urls.py (Project-level URLconf)
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('blog/', include('blog.urls')), # Include URLs from the 'blog' app
    path('users/', include('users.urls')), # Include URLs from the 'users' app
]
```

When Django encounters `include()`, it "chops off" the part of the URL that matched up to that point and sends the remaining string to the included URLconf for further processing.

## `re_path()` Function (Regular Expressions)

For more complex URL patterns that cannot be expressed with path converters, you can use the `re_path()` function, which uses regular expressions.

```python
from django.urls import re_path
from . import views

urlpatterns = [
    re_path(r'^articles/(?P<year>[0-9]{4})/$', views.year_archive),
]
```

*   `r'^articles/(?P<year>[0-9]{4})/$'`: A regular expression. `(?P<year>...)` captures the matched part into a named group `year`.

## Naming URL Patterns

Using the `name` argument in `path()` is highly recommended. It allows you to refer to URLs by name, which makes your code more flexible and less prone to errors if you change your URL structure.

### Example of using named URLs

```python
# In a template:
<a href="{% url 'hello' %}">Say Hello</a>

# In a view:
from django.urls import reverse
url = reverse('hello') # url will be '/hello/'
```
