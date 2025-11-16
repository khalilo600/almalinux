import time
from django.http import HttpResponse

# Simple Logging Middleware
class SimpleLoggingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response
        # One-time configuration and initialization.
        print("SimpleLoggingMiddleware initialized.")

    def __call__(self, request):
        # Code to be executed for each request before the view (and other middleware) is called.
        start_time = time.time()
        print(f"Middleware: Request started for: {request.path}")

        response = self.get_response(request) # Call the next middleware or the view

        # Code to be executed for each request/response after the view is called.
        end_time = time.time()
        duration = end_time - start_time
        print(f"Middleware: Request for {request.path} finished in {duration:.4f} seconds.")

        return response

# Request Counter Middleware
class RequestCounterMiddleware:
    request_count = 0

    def __init__(self, get_response):
        self.get_response = get_response
        print("RequestCounterMiddleware initialized.")

    def __call__(self, request):
        RequestCounterMiddleware.request_count += 1
        print(f"Middleware: Total requests processed: {RequestCounterMiddleware.request_count}")

        # Example: Block requests after a certain count (for demonstration)
        # if RequestCounterMiddleware.request_count > 5:
        #     return HttpResponse("Too many requests!", status=429)

        response = self.get_response(request)
        return response

    def process_view(self, request, view_func, view_args, view_kwargs):
        # This method is called just before Django calls the view.
        print(f"Middleware: About to call view: {view_func.__name__}")
        return None # Return None to let Django continue processing

    def process_exception(self, request, exception):
        # This method is called when a view raises an exception.
        print(f"Middleware: Exception caught: {exception}")
        # You could log the exception, send an email, or return a custom error response.
        # return HttpResponse("Custom error page", status=500)
        return None # Return None to let Django's default exception handling proceed
