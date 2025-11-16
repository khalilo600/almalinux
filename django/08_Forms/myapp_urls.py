from django.urls import path
from . import views

urlpatterns = [
    path('contact/', views.contact_view, name='contact'),
    path('books/add/', views.book_create_view, name='book_add'),
]
