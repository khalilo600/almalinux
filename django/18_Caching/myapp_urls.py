from django.urls import path
from . import views

urlpatterns = [
    path('cached-page/', views.cached_page_view, name='cached_page'),
    path('low-level-cache/', views.low_level_cache_view, name='low_level_cache'),
    path('template-fragment/', views.template_fragment_view, name='template_fragment'),
]
