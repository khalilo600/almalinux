from django.shortcuts import render, redirect
from django.http import HttpResponse
from django.utils import translation
from django.utils.translation import gettext as _
import datetime
from django.conf import settings # Import settings to access LANGUAGE_COOKIE_NAME

def i18n_view(request):
    today = datetime.date.today()
    price = 12345.67
    context = {
        'greeting': _("Hello, world!"),
        'message': _("Welcome to our internationalized site!"),
        'today': today,
        'price': price,
    }
    return render(request, 'myapp/i18n_page.html', context)

def set_language(request):
    if request.method == 'POST':
        lang_code = request.POST.get('language')
        next_url = request.POST.get('next', '/')
        if lang_code and translation.check_for_language(lang_code):
            request.session[translation.LANGUAGE_SESSION_KEY] = lang_code
            translation.activate(lang_code)
            response = redirect(next_url)
            response.set_cookie(settings.LANGUAGE_COOKIE_NAME, lang_code)
            return response
    return redirect('/')
