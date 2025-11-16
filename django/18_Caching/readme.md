# 18 Caching

Caching is a technique used to store frequently accessed data in a temporary storage area so that future requests for that data can be served faster. In web applications, caching can significantly improve performance by reducing the load on your database and speeding up response times.

Django provides a robust caching framework that allows you to cache dynamic content, database queries, and even entire pages.

## 1. Cache Backends

Django supports various cache backends. You configure them in your `settings.py`.

### a. Local-memory caching (default)

This is the simplest cache. It's fast but not scalable across multiple processes or servers.

```python
# myproject/settings.py

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.locmem.LocMemCache',
        'LOCATION': 'unique-snowflake', # A unique string for this cache instance
    }
}
```

### b. Memcached

A high-performance, distributed memory object caching system. Good for production.

```python
# myproject/settings.py

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.memcached.PyMemcacheCache', # or 'django.core.cache.backends.memcached.MemcachedCache'
        'LOCATION': '127.0.0.1:11211', # Or a list of servers
    }
}
```

### c. Database caching

Caches data in your database. Slower than memory-based caches but persistent.

```python
# myproject/settings.py

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.db.DatabaseCache',
        'LOCATION': 'my_cache_table', # Name of the database table to use
    }
}
```
You need to create the cache table: `python manage.py createcachetable`

### d. File-system caching

Caches data to individual files on the file system.

```python
# myproject/settings.py

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.filebased.FileBasedCache',
        'LOCATION': '/var/tmp/django_cache', # Absolute path to cache directory
    }
}
```

## 2. Per-Site Cache

The simplest way to use caching is to cache an entire page. Django provides a `cache_page` decorator for this.

```python
# myapp/views.py

from django.views.decorators.cache import cache_page
from django.http import HttpResponse
import datetime

@cache_page(60 * 15) # Cache for 15 minutes
def my_cached_view(request):
    now = datetime.datetime.now()
    return HttpResponse(f"This page was generated at {now}. It's cached for 15 minutes.")
```

## 3. Per-View Cache

You can also cache the output of individual views.

```python
# myapp/views.py

from django.views.decorators.cache import cache_page
from django.http import HttpResponse

@cache_page(60 * 5) # Cache for 5 minutes
def my_view(request):
    # ... complex logic ...
    return HttpResponse("This view is cached.")
```

## 4. Template Fragment Caching

You can cache specific parts of a template using the `cache` template tag.

```html
{% load cache %}

{% cache 500 sidebar %}
    <!-- expensive sidebar content -->
    <div class="sidebar">
        <h3>Latest Posts</h3>
        <ul>
            {% for post in latest_posts %}
                <li>{{ post.title }}</li>
            {% endfor %}
        </ul>
    </div>
{% endcache %}
```

*   `500`: Cache timeout in seconds.
*   `sidebar`: A unique name for this cache fragment.

## 5. Low-Level Cache API

For more fine-grained control, you can use Django's low-level cache API directly in your code.

```python
from django.core.cache import cache

# Set a value in the cache
cache.set('my_key', 'hello world', 300) # Cache for 300 seconds

# Get a value from the cache
value = cache.get('my_key')
if value is not None:
    print(value)

# Delete a value from the cache
cache.delete('my_key')

# Increment/Decrement
cache.incr('my_counter')
cache.decr('my_counter')
```

## 6. Cache Clearing

*   `cache.clear()`: Clears the entire cache.
*   `cache.delete(key)`: Deletes a specific key.
*   `python manage.py clear_cache`: A management command to clear the cache.

## 7. Important Considerations

*   **Invalidation:** Decide when and how cached data becomes stale and needs to be refreshed.
*   **Cache Keys:** Choose descriptive and unique cache keys.
*   **Security:** Don't cache sensitive user-specific data without proper precautions.
*   **Deployment:** Ensure your chosen cache backend is properly installed and configured on your production server.
