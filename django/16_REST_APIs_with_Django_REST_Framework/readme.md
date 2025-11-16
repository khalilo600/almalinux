# 16 REST APIs with Django REST Framework

Building RESTful APIs (Representational State Transfer Application Programming Interfaces) is a common requirement for modern web applications, especially when you need to serve data to single-page applications, mobile apps, or other services. Django REST Framework (DRF) is a powerful and flexible toolkit for building Web APIs with Django.

## 1. What is Django REST Framework?

DRF is a set of tools that makes it easy to build Web APIs on top of Django. It provides:

*   **Serializers:** A way to convert complex data types (like Django models) into native Python datatypes that can then be easily rendered into JSON, XML, or other content types.
*   **Views:** Generic class-based views that handle common API patterns (e.g., list, detail, create, update, delete).
*   **Routers:** Automatically generate URL configurations for your API views.
*   **Authentication & Permissions:** Flexible authentication and permission policies.
*   **Web Browsable API:** A beautiful, usable API that makes it easy to test and develop your APIs.

## 2. Installation

```bash
pip install djangorestframework
```

## 3. Setup

Add `rest_framework` to your `INSTALLED_APPS` in `settings.py`:

```python
# myproject/settings.py

INSTALLED_APPS = [
    # ...
    'rest_framework',
    'myapp', # Your app
]
```

## 4. Serializers

Serializers are a core component of DRF. They allow you to define how your model data should be represented (serialized) into formats like JSON, and how incoming data should be validated and converted back into model instances (deserialized).

### `myapp/serializers.py`

```python
from rest_framework import serializers
from .models import Product # Assuming Product model from previous lessons

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ['id', 'name', 'description', 'price']
```

## 5. API Views

DRF provides generic class-based views that simplify common API patterns.

### `myapp/views.py`

```python
from rest_framework import generics
from .models import Product
from .serializers import ProductSerializer

class ProductListCreateAPIView(generics.ListCreateAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class ProductRetrieveUpdateDestroyAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer
```

## 6. URL Routing for APIs

DRF provides `routers` to automatically generate URL configurations for your API views.

### `myapp/urls.py`

```python
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductListCreateAPIView, ProductRetrieveUpdateDestroyAPIView

# Create a router and register our viewsets with it.
router = DefaultRouter()
# router.register(r'products', ProductViewSet) # If using ViewSets

urlpatterns = [
    path('products/', ProductListCreateAPIView.as_view(), name='product-list-create'),
    path('products/<int:pk>/', ProductRetrieveUpdateDestroyAPIView.as_view(), name='product-detail'),
    # path('', include(router.urls)), # If using ViewSets
]
```

### `myproject/urls.py`

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('myapp.urls')),
    path('api-auth/', include('rest_framework.urls')), # Optional: for browsable API login/logout
]
```

## 7. Testing the API

After setting up, run the development server (`python manage.py runserver`) and navigate to `http://127.0.0.1:8000/api/products/`. You should see the browsable API, allowing you to interact with your API directly from the browser.

## 8. Authentication and Permissions

DRF provides flexible ways to secure your API.

### `settings.py`

```python
# myproject/settings.py

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework.authentication.SessionAuthentication',
        'rest_framework.authentication.BasicAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ]
}
```

*   `DEFAULT_AUTHENTICATION_CLASSES`: Specifies how users are authenticated (e.g., session, token, basic).
*   `DEFAULT_PERMISSION_CLASSES`: Specifies who has access to the API (e.g., `IsAuthenticated`, `IsAdminUser`, `AllowAny`).

You can also set authentication and permission classes on individual views.
