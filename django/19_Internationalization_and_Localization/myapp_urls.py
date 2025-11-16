from django.urls import path
from . import views

urlpatterns = [
    path('i18n/', views.i18n_view, name='i18n_page'),
    path('i18n/setlang/', views.set_language, name='set_language'),
]
