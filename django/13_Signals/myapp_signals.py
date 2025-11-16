from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver, Signal
from .models import Product

# --- Built-in Model Signals ---

@receiver(post_save, sender=Product)
def product_post_save(sender, instance, created, **kwargs):
    if created:
        print(f"SIGNAL: New product '{instance.name}' (ID: {instance.pk}) created!")
    else:
        print(f"SIGNAL: Product '{instance.name}' (ID: {instance.pk}) updated!")

@receiver(post_delete, sender=Product)
def product_post_delete(sender, instance, **kwargs):
    print(f"SIGNAL: Product '{instance.name}' (ID: {instance.pk}) deleted!")

# --- Custom Signal ---

# Define a custom signal
order_placed = Signal()

# Example receiver for the custom signal
@receiver(order_placed)
def my_order_receiver(sender, order_id, **kwargs):
    print(f"CUSTOM SIGNAL: Order {order_id} placed by {sender}!")
    if 'customer_email' in kwargs:
        print(f"CUSTOM SIGNAL: Sending email to {kwargs['customer_email']}")
