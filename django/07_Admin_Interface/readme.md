# 07 Admin Interface

Django's automatic admin interface is one of its most powerful and time-saving features. It allows you to quickly create a fully functional administrative area for your application, where you can manage your data (models) without writing any code.

## 1. How it Works

The Django admin interface reads metadata from your models to provide a quick, model-centric interface where trusted users can manage content on your site. It's not intended for your public-facing website but for internal data management.

## 2. Setting Up the Admin Interface

The admin interface is enabled by default in new Django projects.

### a. Create a Superuser

To access the admin interface, you need a superuser account. If you haven't already, create one:

```bash
python manage.py createsuperuser
```

Follow the prompts to set a username, email, and password.

### b. Start the Development Server

```bash
python manage.py runserver
```

Then, navigate to `http://127.0.0.1:8000/admin/` in your browser and log in with your superuser credentials. You will see a page where you can manage Users and Groups (from Django's built-in authentication system).

## 3. Registering Models with the Admin Interface

To make your custom models (e.g., `Question` and `Choice` from the previous lesson) visible and editable in the admin interface, you need to register them in your app's `admin.py` file.

### `myapp/admin.py`

```python
from django.contrib import admin
from .models import Question, Choice

# Register your models here.
admin.site.register(Question)
admin.site.register(Choice)
```

After saving `admin.py` and refreshing the admin page, you should now see "Questions" and "Choices" listed under your `myapp` application.

## 4. Customizing the Admin Interface

Django's admin interface is highly customizable. You can control how models are displayed, what fields are editable, add search functionality, filters, and more.

### a. `ModelAdmin` Options

Instead of just `admin.site.register(Model)`, you can pass a `ModelAdmin` class as the second argument to `register()`. This class allows you to customize the admin's behavior for that model.

```python
# myapp/admin.py

from django.contrib import admin
from .models import Question, Choice

class QuestionAdmin(admin.ModelAdmin):
    # Fields to display in the change list page
    list_display = ('question_text', 'pub_date', 'was_published_recently')
    # Fields to make clickable links to the change page
    list_display_links = ('question_text',)
    # Add a filter sidebar
    list_filter = ['pub_date']
    # Add a search box
    search_fields = ['question_text']
    # Order by publication date by default
    ordering = ['-pub_date']

    # Fieldsets to organize fields on the add/change form
    fieldsets = [
        (None,               {'fields': ['question_text']}),
        ('Date information', {'fields': ['pub_date'], 'classes': ['collapse']}),
    ]

    # Add related Choice objects directly on the Question change page
    inlines = [admin.TabularInline(Choice, extra=3)] # Or admin.StackedInline

admin.site.register(Question, QuestionAdmin)
admin.site.register(Choice)
```

### b. `inlines` for Related Objects

`inlines` allow you to edit related objects on the same page as the parent object. `admin.TabularInline` displays related objects in a table, while `admin.StackedInline` stacks them vertically.

## 5. Important Considerations

*   **Security:** The admin interface is for trusted users only. Ensure strong passwords for superusers.
*   **Customization vs. Public Interface:** Do not try to build your public-facing website using the admin interface. It's designed for administrators, not end-users.
*   **Read-only fields:** You can specify `readonly_fields` in `ModelAdmin` to prevent certain fields from being edited.
