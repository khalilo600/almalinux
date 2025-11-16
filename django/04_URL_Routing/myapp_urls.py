from django.urls import path, re_path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('articles/<int:article_id>/', views.detail, name='article_detail'),
    path('articles/<int:year>/', views.year_archive, name='year_archive'),
    path('articles/<int:year>/<int:month>/', views.month_archive, name='month_archive'),
    path('articles/<int:year>/<int:month>/<slug:slug>/', views.article_detail_slug, name='article_detail_slug'),
    path('hello/', views.hello_world, name='hello_world'),
    re_path(r'^old-articles/(?P<year>[0-9]{4})/$', views.year_archive, name='old_year_archive'),
]
