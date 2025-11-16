from django.urls import path
from .views import (
    MyBasicView, AboutPageView, BookListView, BookDetailView,
    BookCreateView, BookUpdateView, BookDeleteView
)

urlpatterns = [
    path('basic-cbv/', MyBasicView.as_view(), name='basic_cbv'),
    path('about-cbv/', AboutPageView.as_view(), name='about_cbv'),
    path('books-cbv/', BookListView.as_view(), name='book_list_cbv'),
    path('books-cbv/<int:pk>/', BookDetailView.as_view(), name='book_detail_cbv'),
    path('books-cbv/add/', BookCreateView.as_view(), name='book_create_cbv'),
    path('books-cbv/<int:pk>/edit/', BookUpdateView.as_view(), name='book_update_cbv'),
    path('books-cbv/<int:pk>/delete/', BookDeleteView.as_view(), name='book_delete_cbv'),
]
