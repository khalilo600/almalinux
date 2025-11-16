from django.urls import path
from . import views

urlpatterns = [
    path('create-product/', views.create_product_view, name='create_product'),
    path('place-order/', views.place_order_view, name='place_order'),
]
