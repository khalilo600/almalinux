# 08 Forms

Forms are a fundamental part of almost any web application, allowing users to submit data to the server. Django provides a powerful and flexible forms library that simplifies the process of creating, validating, and processing forms.

## 1. The Problem with Manual Form Handling

Without Django's forms, you would have to:

*   Render form fields as HTML.
*   Validate submitted data (e.g., check if fields are empty, if email is valid).
*   Display error messages if validation fails.
*   Clean and convert data to Python types.
*   Save data to a database.

This is repetitive and error-prone.

## 2. Django's Form Class

Django's `Form` class handles all three parts of the form process:

*   **Rendering:** It can render itself as HTML.
*   **Validation:** It can validate submitted data.
*   **Processing:** It can clean and convert data into Python types.

### Defining a Form

You define a form by creating a class that inherits from `django.forms.Form`. Each field in the form is an instance of a `Field` class (e.g., `CharField`, `EmailField`, `IntegerField`).

```python
# myapp/forms.py

from django import forms

class ContactForm(forms.Form):
    name = forms.CharField(max_length=100, label="Your Name")
    email = forms.EmailField(label="Your Email")
    message = forms.CharField(widget=forms.Textarea, label="Your Message")
    newsletter = forms.BooleanField(required=False, label="Subscribe to Newsletter")
```

### Common Field Types

*   `CharField`: For text input.
*   `IntegerField`: For integer input.
*   `EmailField`: For email addresses.
*   `BooleanField`: For checkboxes.
*   `DateField`, `DateTimeField`: For dates and times.
*   `ChoiceField`: For select boxes (dropdowns).

### Widgets

Widgets are Django's representation of an HTML input element. You can customize the HTML widget used for a field using the `widget` argument.

```python
message = forms.CharField(widget=forms.Textarea)
```

## 3. Processing a Form in a View

To process a form, you typically:

1.  **Instantiate the form:**
    *   If the request is `GET`, create an unbound form (no data).
    *   If the request is `POST`, create a bound form with the submitted data (`request.POST`).
2.  **Validate the form:** Call `form.is_valid()`.
3.  **Process valid data:** If `is_valid()` returns `True`, access the cleaned data via `form.cleaned_data`.
4.  **Render the form:** Pass the form instance to the template.

```python
# myapp/views.py

from django.shortcuts import render
from .forms import ContactForm

def contact_view(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)
        if form.is_valid():
            # Process the data in form.cleaned_data
            name = form.cleaned_data['name']
            email = form.cleaned_data['email']
            message = form.cleaned_data['message']
            newsletter = form.cleaned_data['newsletter']

            # Here you would typically save to DB, send email, etc.
            print(f"Form submitted: Name={name}, Email={email}, Message={message}, Newsletter={newsletter}")
            return render(request, 'myapp/success.html', {'name': name})
    else:
        form = ContactForm() # An unbound form

    return render(request, 'myapp/contact.html', {'form': form})
```

## 4. Rendering a Form in a Template

Django forms can render themselves in various ways:

*   `{{ form.as_p }}`: Renders each field as a paragraph (`<p>`).
*   `{{ form.as_ul }}`: Renders each field as a list item (`<li>`).
*   `{{ form.as_table }}`: Renders each field as a table row (`<tr>`).
*   **Manual rendering:** Provides full control over the HTML.

```html
<!-- myapp/templates/myapp/contact.html -->

<form action="" method="post">
    {% csrf_token %} <!-- Important for security -->
    {{ form.as_p }}
    <input type="submit" value="Submit">
</form>
```

## 5. `ModelForm`

`ModelForm` is a special subclass of `Form` that automatically builds a form from a Django model. This is incredibly useful for creating forms that directly interact with your database models.

```python
# myapp/forms.py

from django import forms
from .models import Book # Assuming a Book model

class BookForm(forms.ModelForm):
    class Meta:
        model = Book
        fields = ['title', 'authors', 'publisher', 'publication_date']
        # Or exclude = ['field_to_exclude']
```

`ModelForm` automatically generates form fields based on your model's fields, handles validation, and can save the data to the database.
