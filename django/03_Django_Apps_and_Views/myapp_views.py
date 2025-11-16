from django.http import HttpResponse
from django.shortcuts import render

def index(request):
    """
    A simple function-based view that returns an HTTP response.
    """
    return HttpResponse("Hello, this is the index view of myapp!")

def greeting(request, name):
    """
    A view that takes a parameter from the URL.
    """
    return HttpResponse(f"Hello, {name}!")

def show_template(request):
    """
    A view that renders an HTML template.
    (Requires a 'templates/myapp/template.html' file)
    """
    context = {'message': 'Welcome to my template!'}
    return render(request, 'myapp/template.html', context)
