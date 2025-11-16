from django.shortcuts import render, redirect
from django.http import HttpResponse
from .models import Product
from .signals import order_placed # Import your custom signal

def create_product_view(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        description = request.POST.get('description')
        price = request.POST.get('price')
        if name and description and price:
            Product.objects.create(name=name, description=description, price=price)
            return HttpResponse("Product created! Check console for signal output.")
    return render(request, 'myapp/create_product.html')

def place_order_view(request):
    # Simulate placing an order
    order_id = 456
    customer_email = "customer@example.com"
    # Send the custom signal
    order_placed.send(sender='OrderProcessor', order_id=order_id, customer_email=customer_email)
    return HttpResponse(f"Order {order_id} placed! Check console for custom signal output.")
