# ----------------------------------------------------------------
# 01_Introduction_to_Django/code_example.py
# ----------------------------------------------------------------

# This file contains conceptual code snippets for a Django "Hello, World!" example.
# To run a full Django application, you need a complete project structure
# with settings, models, templates, and URL configurations.

# --- 1. Example of a Django View (myapp/views.py) ---
# This function would handle an incoming web request and return a response.

from django.http import HttpResponse

def hello_world(request):
    """
    A simple Django view that returns an HTTP response with "Hello, Django World!".
    """
    return HttpResponse("Hello, Django World!")

# --- 2. Example of URL Configuration (myapp/urls.py) ---
# This defines how URLs are mapped to views within a Django app.

from django.urls import path
# from . import views # Assuming 'views' is in the same directory

# urlpatterns = [
#     path('hello/', views.hello_world, name='hello_world'),
# ]

# --- 3. Example of Project-level URL Configuration (myproject/myproject/urls.py) ---
# This includes the URL patterns from individual apps into the main project.

# from django.contrib import admin
# from django.urls import path, include

# urlpatterns = [
#     path('admin/', admin.site.urls),
#     path('myapp/', include('myapp.urls')), # Include app's URLs
# ]

# --- How to run (Conceptual Steps): ---
# 1. Install Django: `pip install django`
# 2. Create a project: `django-admin startproject myproject`
# 3. Navigate into the project: `cd myproject`
# 4. Create an app: `python manage.py startapp myapp`
# 5. Add 'myapp' to INSTALLED_APPS in `myproject/settings.py`.
# 6. Create `myapp/urls.py` and add the 'hello/' path.
# 7. Modify `myproject/myproject/urls.py` to include `myapp.urls`.
# 8. Run the development server: `python manage.py runserver`
# 9. Visit `http://127.0.0.1:8000/myapp/hello/` in your browser.

print("This file contains conceptual Django code snippets.")
print("Please refer to the 'readme.md' for detailed setup and execution instructions.")
