from django.urls import path
from . import views

urlpatterns = [
    path('register/', views.register, name='register'),
    path('protected-func/', views.protected_function_view, name='protected_func'),
    path('protected-class/', views.ProtectedClassView.as_view(), name='protected_class'),
]
