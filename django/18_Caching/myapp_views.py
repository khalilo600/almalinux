from django.shortcuts import render
from django.http import HttpResponse
from django.views.decorators.cache import cache_page
import datetime
from django.core.cache import cache
import time # For simulating delay

@cache_page(60 * 1) # Cache for 1 minute
def cached_page_view(request):
    now = datetime.datetime.now()
    return HttpResponse(f"This page was generated at {now}. It's cached for 1 minute.")

def low_level_cache_view(request):
    # Try to get data from cache
    data = cache.get('my_dynamic_data')

    if data is None:
        # Data not in cache, fetch it (simulate expensive operation)
        time.sleep(2) # Simulate delay
        data = f"Data fetched from source at {datetime.datetime.now()}"
        cache.set('my_dynamic_data', data, 60) # Cache for 1 minute
        source = "Database/API"
    else:
        source = "Cache"

    return HttpResponse(f"Data: {data} (Source: {source})")

def template_fragment_view(request):
    latest_posts = [
        {'title': 'Post 1', 'id': 1},
        {'title': 'Post 2', 'id': 2},
        {'title': 'Post 3', 'id': 3},
    ]
    return render(request, 'myapp/cached_page.html', {'latest_posts': latest_posts})
