from django.contrib import admin
from .models import Publisher, Author, Book # Assuming these models from previous lesson

# Register your models here.

# Basic registration
admin.site.register(Publisher)

# Customizing Author model in admin
class AuthorAdmin(admin.ModelAdmin):
    list_display = ('first_name', 'last_name', 'email')
    search_fields = ('first_name', 'last_name', 'email')
    list_filter = ('last_name',)
    ordering = ('last_name', 'first_name')

admin.site.register(Author, AuthorAdmin)

# Customizing Book model in admin
class BookAdmin(admin.ModelAdmin):
    list_display = ('title', 'publisher', 'publication_date')
    list_filter = ('publication_date', 'publisher')
    search_fields = ('title', 'publisher__name') # Search by book title or publisher name
    date_hierarchy = 'publication_date' # Adds a date-based drilldown navigation

    # Organize fields on the add/change form
    fieldsets = (
        (None, {
            'fields': ('title', 'authors', 'publisher')
        }),
        ('Advanced options', {
            'classes': ('collapse',), # Makes this section collapsible
            'fields': ('publication_date',)
        }),
    )

    # Add authors as an inline on the Book change page (Many-to-Many)
    # Note: Many-to-many inlines are a bit more complex and often handled via custom forms
    # For simplicity, we'll just show the basic fields here.
    # You might use a custom form for ManyToManyField inlines.

admin.site.register(Book, BookAdmin)
