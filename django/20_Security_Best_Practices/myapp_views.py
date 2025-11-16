from django.shortcuts import render
from django.http import HttpResponse
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt # Use with extreme caution!
from django.conf import settings # Import settings to access DEBUG

def security_overview(request):
    context = {
        'debug_status': settings.DEBUG,
        'secret_key_snippet': settings.SECRET_KEY[:10],
    }
    return render(request, 'myapp/security_page.html', context)

def create_user_example(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        if username and password:
            try:
                User.objects.create_user(username=username, password=password)
                return HttpResponse(f"User '{username}' created successfully! Password hashed.")
            except Exception as e:
                return HttpResponse(f"Error creating user: {e}", status=400)
    return HttpResponse("Send POST request with 'username' and 'password' to create user.")

def login_example(request):
    if request.method == 'POST':
        username = request.POST.get('username')
        password = request.POST.get('password')
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return HttpResponse(f"Logged in as {username}!")
        else:
            return HttpResponse("Invalid credentials.", status=401)
    return HttpResponse("Send POST request with 'username' and 'password' to login.")

@login_required
def protected_data(request):
    return HttpResponse(f"Hello, {request.user.username}! This is protected data.")

@csrf_exempt # EXTREMELY DANGEROUS IN PRODUCTION - FOR DEMO ONLY
def xss_example(request):
    user_input = request.GET.get('input', '<b>Default Safe Text</b>')
    # This is a deliberately unsafe example to show XSS potential if not escaped
    # Django templates escape by default, but if you use |safe, be careful.
    return HttpResponse(f"<h1>XSS Example</h1><p>Your input: {user_input}</p>")
