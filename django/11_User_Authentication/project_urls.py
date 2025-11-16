from django.contrib import admin
from django.urls import path, include
from myapp.views import homepage # Assuming homepage view from previous lesson

urlpatterns = [
    path('admin/', admin.site.urls),
    path('accounts/', include('django.contrib.auth.urls')), # Django's auth URLs
    path('', homepage, name='home'), # Example home page
    path('myapp/', include('myapp.urls')), # Your app's URLs
]
