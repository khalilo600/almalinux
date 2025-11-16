from django.shortcuts import render, redirect
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.contrib.auth.mixins import LoginRequiredMixin
from django.views.generic import TemplateView

def homepage(request):
    return render(request, 'myapp/homepage.html')

def register(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('home') # Redirect to a named URL 'home'
    else:
        form = UserCreationForm()
    return render(request, 'registration/register.html', {'form': form})

@login_required
def protected_function_view(request):
    return render(request, 'myapp/protected.html', {'message': 'This is a protected function view!'})

class ProtectedClassView(LoginRequiredMixin, TemplateView):
    template_name = 'myapp/protected.html'
    # login_url = '/accounts/login/' # Can be set here or in settings.py

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['message'] = 'This is a protected class-based view!'
        return context
