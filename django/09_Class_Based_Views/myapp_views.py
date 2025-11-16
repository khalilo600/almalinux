from django.views import View
from django.http import HttpResponse
from django.shortcuts import render
from django.views.generic import TemplateView, ListView, DetailView
from django.views.generic.edit import CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from .models import Book, Author, Publisher # Assuming these models

# Basic Class-Based View
class MyBasicView(View):
    def get(self, request, *args, **kwargs):
        return HttpResponse("Hello from a Basic Class-Based View!")

    def post(self, request, *args, **kwargs):
        return HttpResponse("This was a POST request to a Basic CBV!")

# Generic TemplateView
class AboutPageView(TemplateView):
    template_name = "myapp/about_cbv.html"

# Generic ListView
class BookListView(ListView):
    model = Book
    template_name = "myapp/book_list.html"
    context_object_name = "books" # The variable name to use in the template

# Generic DetailView
class BookDetailView(DetailView):
    model = Book
    template_name = "myapp/book_detail.html"
    context_object_name = "book" # The variable name to use in the template

# Generic CreateView
class BookCreateView(CreateView):
    model = Book
    fields = ['title', 'authors', 'publisher', 'publication_date']
    template_name = "myapp/book_form_cbv.html"
    success_url = reverse_lazy('book_list_cbv') # Redirect to book list after creation

# Generic UpdateView
class BookUpdateView(UpdateView):
    model = Book
    fields = ['title', 'authors', 'publisher', 'publication_date']
    template_name = "myapp/book_form_cbv.html"
    success_url = reverse_lazy('book_list_cbv')

# Generic DeleteView
class BookDeleteView(DeleteView):
    model = Book
    template_name = "myapp/book_confirm_delete.html"
    success_url = reverse_lazy('book_list_cbv')
