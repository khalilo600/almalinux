from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('greet/<str:name>/', views.greeting, name='greeting'),
    path('template/', views.show_template, name='show_template'),
]
