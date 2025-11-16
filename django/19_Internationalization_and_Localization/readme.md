# 19 Internationalization and Localization (i18n and l10n)

Internationalization (i18n) is the process of designing and developing an application in a way that makes it adaptable to various languages and regions without engineering changes. Localization (l10n) is the process of adapting an internationalized application for a specific locale (language and region) by adding locale-specific components and translating text.

Django has robust, built-in support for both i18n and l10n.

## 1. Setup

### a. `settings.py` Configuration

Ensure the following settings are configured in `myproject/settings.py`:

```python
# myproject/settings.py

LANGUAGE_CODE = 'en-us' # Default language for your project

TIME_ZONE = 'UTC' # Your project's time zone

USE_I18N = True # Enable Django's internationalization system
USE_L10N = True # Enable Django's localization system (formats dates, numbers, etc.)
USE_TZ = True # Enable timezone support

# List of languages your project supports
LANGUAGES = [
    ('en', 'English'),
    ('es', 'Spanish'),
    ('fr', 'French'),
]

# Where Django should look for translation files
LOCALE_PATHS = [
    BASE_DIR / 'locale',
]

# Add LocaleMiddleware to your MIDDLEWARE list
MIDDLEWARE = [
    # ...
    'django.middleware.locale.LocaleMiddleware', # Must come after SessionMiddleware and before CommonMiddleware
    # ...
]
```

### b. Create `locale` Directory

Create a `locale` directory at your project root (or wherever `LOCALE_PATHS` points).

```bash
mkdir locale
```

## 2. Marking Strings for Translation

Django uses the `gettext` system for translation. You mark strings in your Python code and templates that need to be translated.

### a. In Python Code (`views.py`, `models.py`, etc.)

Use `gettext_lazy` (aliased as `_`) for strings that might be evaluated before the request context is available (e.g., model field verbose names).

```python
# myapp/models.py
from django.db import models
from django.utils.translation import gettext_lazy as _

class Product(models.Model):
    name = models.CharField(_("product name"), max_length=100)
    description = models.TextField(_("description"))
    price = models.DecimalField(_("price"), max_digits=10, decimal_places=2)

    def __str__(self):
        return self.name
```

```python
# myapp/views.py
from django.http import HttpResponse
from django.utils.translation import gettext as _

def my_view(request):
    message = _("Hello, world!")
    return HttpResponse(message)
```

### b. In Templates

Use the `{% trans %}` template tag or `{% blocktrans %}` for blocks of text.

```html
{% load i18n %} {# Load the i18n template tags #}

<h1>{% trans "Welcome to our site!" %}</h1>

<p>{% blocktrans %}
    You have {{ count }} unread messages.
{% endblocktrans %}</p>
```

## 3. Creating Translation Files

1.  **Generate `.po` files:** This command extracts all marked strings and creates `.po` (Portable Object) files for each language.

    ```bash
    python manage.py makemessages -l es -l fr
    ```
    This will create `locale/es/LC_MESSAGES/django.po` and `locale/fr/LC_MESSAGES/django.po`.

2.  **Translate strings:** Open the `.po` files with a text editor or a translation tool (like Poedit) and add the translations.

    ```po
    # locale/es/LC_MESSAGES/django.po
    msgid "Hello, world!"
    msgstr "¡Hola, mundo!"
    ```

3.  **Compile `.mo` files:** After translating, compile the `.po` files into `.mo` (Machine Object) files. Django uses these compiled files.

    ```bash
    python manage.py compilemessages
    ```

## 4. Activating Translations

Django's `LocaleMiddleware` handles language activation based on various factors (session, cookie, browser preferences).

### a. In Views (Manual Activation)

You can manually set the language for the current session:

```python
from django.utils import translation

def set_language(request):
    user_language = 'es'
    translation.activate(user_language)
    request.session[translation.LANGUAGE_SESSION_KEY] = user_language
    return HttpResponse("Language set to Spanish")
```

### b. Language Chooser in Templates

You can provide a language chooser in your templates:

```html
{% load i18n %}

<form action="{% url 'set_language' %}" method="post">
    {% csrf_token %}
    <input name="next" type="hidden" value="{{ request.get_full_path }}">
    <select name="language">
        {% get_current_language as LANGUAGE_CODE %}
        {% get_available_languages as LANGUAGES %}
        {% get_language_info_list for LANGUAGES as languages %}
        {% for language in languages %}
            <option value="{{ language.code }}"{% if language.code == LANGUAGE_CODE %} selected{% endif %}>
                {{ language.name_local }} ({{ language.code }})
            </option>
        {% endfor %}
    </select>
    <input type="submit" value="Go">
</form>
```

## 5. Localization (l10n)

Django's localization system formats dates, times, and numbers according to the current locale.

*   **`USE_L10N = True`** in `settings.py` enables this.
*   **`{% load l10n %}`** in templates.
*   **`{{ value|localize }}`** filter.

```html
{% load l10n %}

<p>Today's date: {{ today|date:"DATE_FORMAT" }}</p> {# Uses locale-specific date format #}
<p>Price: {{ price|localize }}</p> {# Formats number with locale-specific decimal/thousand separators #}
```
