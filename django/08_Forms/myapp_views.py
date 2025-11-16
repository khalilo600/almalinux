from django.shortcuts import render, redirect
from .forms import ContactForm, BookForm
from .models import Book # Assuming Book model

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Process the data in form.cleaned_data
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            message = form.cleaned_data['message']
            newsletter = form.cleaned_data['newsletter']

            # In a real app, you'd save to DB, send email, etc.
            print(f"Contact Form submitted: Name={name}, Email={email}, Message={message}, Newsletter={newsletter}")
            return render(request, 'myapp/success.html', {'name': name, 'form_type': 'Contact'})
    else:
        form = ContactForm() # An unbound form

    return render(request, 'myapp/contact.html', {'form': form})

def book_create_view(request):
    if request.method == 'POST':
        form = BookForm(request.POST)
        if form.is_valid():
            form.save() # Saves the new book instance to the database
            return render(request, 'myapp/success.html', {'form_type': 'Book', 'title': form.cleaned_data['title']})
    else:
        form = BookForm()

    return render(request, 'myapp/book_form.html', {'form': form})
