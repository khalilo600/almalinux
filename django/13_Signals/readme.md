# 13 Signals

Django's signals are a powerful feature that allows decoupled applications to get notifications when certain actions occur elsewhere in the framework. In essence, signals allow certain senders to notify a set of receivers that some action has taken place.

This is useful for performing side effects (e.g., logging, sending emails, updating caches) without tightly coupling the code that triggers the action with the code that responds to it.

## 1. How Signals Work

Signals work on a publisher-subscriber model:

*   **Sender:** The component that "sends" the signal when an action occurs.
*   **Signal:** The notification itself.
*   **Receiver (or Slot):** The function that "receives" the signal and performs some action in response.

## 2. Built-in Signals

Django provides a set of built-in signals for common events:

### a. Model Signals

These signals are sent by Django's ORM when changes occur to model instances.

*   `pre_save`, `post_save`: Sent before/after a model's `save()` method is called.
*   `pre_delete`, `post_delete`: Sent before/after a model's `delete()` method is called.
*   `pre_init`, `post_init`: Sent before/after a model's `__init__()` method is called.
*   `m2m_changed`: Sent when a `ManyToManyField` on an instance is changed.

### b. Request/Response Signals

*   `request_started`, `request_finished`: Sent when Django starts/finishes processing an HTTP request.
*   `got_request_exception`: Sent when Django encounters an exception during request processing.

### c. Management Signals

*   `pre_migrate`, `post_migrate`: Sent before/after `migrate` command.

## 3. Connecting to Signals

To connect a receiver function to a signal, you use the `connect()` method of the signal.

### Syntax

```python
signal.connect(receiver, sender=None, weak=True, dispatch_uid=None)
```

*   `receiver`: The function that will be called when the signal is sent.
*   `sender`: The specific sender from which to receive signals. If `None`, the receiver will get signals from all senders.
*   `weak`: Boolean. If `True` (default), the receiver is stored as a weak reference.
*   `dispatch_uid`: A unique identifier for the receiver to prevent duplicate signals.

### Where to Put Signal Handlers

It's recommended to put your signal handling logic in a `signals.py` submodule inside your app, and then import this submodule in your app's `AppConfig.ready()` method. This ensures that the signal handlers are connected when Django starts up.

**`myapp/signals.py`**

```python
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import Product # Assuming a Product model

@receiver(post_save, sender=Product)
def product_post_save(sender, instance, created, **kwargs):
    if created:
        print(f"Signal: New product '{instance.name}' created!")
    else:
        print(f"Signal: Product '{instance.name}' updated!")

@receiver(post_delete, sender=Product)
def product_post_delete(sender, instance, **kwargs):
    print(f"Signal: Product '{instance.name}' deleted!")
```

**`myapp/apps.py`**

```python
from django.apps import AppConfig

class MyappConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'myapp'

    def ready(self):
        import myapp.signals # Import signals here
```

## 4. Defining and Sending Custom Signals

You can also define and send your own custom signals.

### `myapp/signals.py`

```python
from django.dispatch import Signal

# Define a custom signal
order_placed = Signal()

# Example receiver for the custom signal
def my_order_receiver(sender, order_id, **kwargs):
    print(f"Custom Signal: Order {order_id} placed by {sender}!")

order_placed.connect(my_order_receiver)
```

### Sending a Custom Signal

```python
# In a view or other logic
from myapp.signals import order_placed

def place_order_view(request):
    # ... order processing logic ...
    order_id = 123
    order_placed.send(sender='OrderProcessor', order_id=order_id)
    # ...
```

## 5. Important Considerations

*   **Decoupling:** Use signals when you need to perform actions that are not directly related to the main logic of the sender, promoting loose coupling.
*   **Debugging:** Signals can sometimes make debugging harder because the flow of execution is less explicit.
*   **Performance:** Overuse of signals or complex signal handlers can impact performance.
*   **Avoid Business Logic:** Signals should generally be used for side effects, not for core business logic.
