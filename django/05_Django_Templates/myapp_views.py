from django.shortcuts import render

def homepage(request):
    context = {
        'user_name': 'Django User',
        'is_premium': True,
        'products': [
            {'name': 'Laptop', 'price': 1200},
            {'name': 'Mouse', 'price': 25},
            {'name': 'Keyboard', 'price': 75},
        ],
        'greeting_message': 'Welcome to our store!'
    }
    return render(request, 'myapp/homepage.html', context)

def about_page(request):
    return render(request, 'myapp/about.html')
