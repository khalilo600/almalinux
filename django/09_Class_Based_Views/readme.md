# 09 Class-Based Views

While function-based views (FBVs) are simple and effective for many use cases, Django also provides class-based views (CBVs). CBVs allow you to structure your views as Python classes, offering advantages like code reusability, extensibility through mixins, and better organization for complex logic.

## 1. Why Use Class-Based Views?

*   **Code Reusability:** CBVs allow you to reuse common view logic through inheritance and mixins.
*   **Extensibility:** Easier to extend and modify behavior compared to FBVs.
*   **Readability:** For complex views, CBVs can make the code more organized and easier to read.
*   **Generic Views:** Django provides a set of powerful generic class-based views that handle common web development patterns (e.g., displaying lists of objects, displaying detail pages, handling forms).

## 2. Basic Class-Based View

A basic CBV inherits from `django.views.View`. You define methods corresponding to HTTP verbs (e.g., `get()`, `post()`, `put()`, `delete()`).

```python
# myapp/views.py

from django.views import View
from django.http import HttpResponse

class MyView(View):
    def get(self, request, *args, **kwargs):
        return HttpResponse("Hello from a Class-Based View!")

    def post(self, request, *args, **kwargs):
        return HttpResponse("This was a POST request to a CBV!")
```

### Connecting to URLs

You use the `.as_view()` method to convert a CBV into a callable function that can be used in `urlpatterns`.

```python
# myapp/urls.py

from django.urls import path
from .views import MyView

urlpatterns = [
    path('my-cbv/', MyView.as_view(), name='my_cbv'),
]
```

## 3. Generic Class-Based Views

Django provides a set of generic class-based views that abstract common patterns. These are highly recommended as they save a lot of boilerplate code.

### a. `TemplateView`

Renders a given template.

```python
# myapp/views.py
from django.views.generic import TemplateView

class AboutPageView(TemplateView):
    template_name = "myapp/about_cbv.html"

# myapp/urls.py
from django.urls import path
from .views import AboutPageView

urlpatterns = [
    path('about-cbv/', AboutPageView.as_view(), name='about_cbv'),
]
```

### b. `ListView`

Displays a list of objects.

```python
# myapp/views.py
from django.views.generic import ListView
from .models import Book # Assuming a Book model

class BookListView(ListView):
    model = Book
    template_name = "myapp/book_list.html" # Default: <app_name>/<model_name>_list.html
    context_object_name = "books" # Default: object_list
    paginate_by = 10 # Optional: for pagination
```

### c. `DetailView`

Displays a detail page for a single object.

```python
# myapp/views.py
from django.views.generic import DetailView
from .models import Book

class BookDetailView(DetailView):
    model = Book
    template_name = "myapp/book_detail.html" # Default: <app_name>/<model_name>_detail.html
    context_object_name = "book" # Default: object
```

### d. `CreateView`, `UpdateView`, `DeleteView` (for Forms)

These generic views simplify handling forms for creating, updating, and deleting model instances.

```python
# myapp/views.py
from django.views.generic.edit import CreateView, UpdateView, DeleteView
from django.urls import reverse_lazy
from .models import Book

class BookCreateView(CreateView):
    model = Book
    fields = ['title', 'authors', 'publisher', 'publication_date']
    template_name = "myapp/book_form_cbv.html" # Reuses form template
    success_url = reverse_lazy('book_list_cbv') # Redirect after success

class BookUpdateView(UpdateView):
    model = Book
    fields = ['title', 'authors', 'publisher', 'publication_date']
    template_name = "myapp/book_form_cbv.html"
    success_url = reverse_lazy('book_list_cbv')

class BookDeleteView(DeleteView):
    model = Book
    template_name = "myapp/book_confirm_delete.html"
    success_url = reverse_lazy('book_list_cbv')
```

## 4. Mixins

Mixins are classes that provide specific functionality to other classes through multiple inheritance. They are commonly used with CBVs to add features like authentication, permission checks, or form handling.

```python
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic import ListView
from .models import Book

class ProtectedBookListView(LoginRequiredMixin, ListView):
    model = Book
    template_name = "myapp/protected_book_list.html"
    login_url = '/login/' # Redirect to login if not authenticated
```
