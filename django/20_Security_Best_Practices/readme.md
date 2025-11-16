# 20 Security Best Practices

Security is paramount in web development. Django is designed to help developers avoid many common security pitfalls, but it's crucial to understand and implement best practices to protect your application and users.

## 1. Keep Django and Dependencies Updated

Always use the latest stable release of Django and keep all your project dependencies (Python packages, operating system, web server) up to date. Security vulnerabilities are often patched in new releases.

## 2. `SECRET_KEY` Management

Your `SECRET_KEY` in `settings.py` is used for cryptographic signing. It must be kept secret and should not be hardcoded in production.

*   **Never commit `SECRET_KEY` to version control.**
*   **Use environment variables:** Store it in an environment variable and read it in `settings.py`.

    ```python
    # myproject/settings.py
    import os

    SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', 'a-very-insecure-default-key-for-dev')
    ```

## 3. `DEBUG = False` in Production

As mentioned in the deployment lesson, `DEBUG = True` exposes sensitive information (stack traces, environment variables) to users. Always set `DEBUG = False` in production.

## 4. `ALLOWED_HOSTS` Configuration

When `DEBUG = False`, Django requires you to specify `ALLOWED_HOSTS` in `settings.py`. This protects against HTTP Host header attacks.

```python
# myproject/settings.py
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
```

## 5. Cross-Site Request Forgery (CSRF) Protection

Django has built-in CSRF protection.

*   **`CsrfViewMiddleware`:** Enabled by default in `MIDDLEWARE`.
*   **`{% csrf_token %}`:** Always use this template tag inside all your `<form method="post">` tags.

    ```html
    <form method="post">
        {% csrf_token %}
        <!-- form fields -->
    </form>
    ```

## 6. Cross-Site Scripting (XSS) Protection

Django's template engine automatically escapes HTML output, preventing most XSS attacks.

*   **Automatic HTML Escaping:** By default, Django templates escape any HTML special characters in variables.
*   **`|safe` filter:** Only use the `|safe` filter when you are absolutely sure the content is safe and comes from a trusted source.

    ```html
    <!-- Potentially unsafe, use with caution -->
    <p>{{ user_generated_html|safe }}</p>
    ```

## 7. SQL Injection Protection

Django's ORM automatically escapes SQL queries, making it highly resistant to SQL injection attacks.

*   **Use the ORM:** Always use Django's ORM for database queries.
*   **Avoid raw SQL:** If you must use raw SQL, use `cursor.execute()` with parameter substitution, not string formatting.

    ```python
    # Safe (ORM)
    Product.objects.filter(name=user_input)

    # Safe (raw SQL with parameters)
    from django.db import connection
    with connection.cursor() as cursor:
        cursor.execute("SELECT * FROM myapp_product WHERE name = %s", [user_input])

    # UNSAFE (DO NOT USE)
    # cursor.execute(f"SELECT * FROM myapp_product WHERE name = '{user_input}'")
    ```

## 8. Session Security

*   **`SESSION_COOKIE_SECURE = True`:** Ensures the session cookie is only sent over HTTPS.
*   **`SESSION_COOKIE_HTTPONLY = True`:** Prevents client-side JavaScript from accessing the session cookie.
*   **`SESSION_EXPIRE_AT_BROWSER_CLOSE = True`:** (Optional) Expires the session when the user closes their browser.

## 9. Password Hashing

Django stores user passwords as hashes, not plaintext.

*   **`User.set_password()`:** Always use this method to set or change user passwords.
*   **`User.check_password()`:** Always use this method to verify passwords.

    ```python
    from django.contrib.auth.models import User

    user = User.objects.create_user('john', 'john@example.com', 'mysecretpassword')
    user.set_password('newsecretpassword')
    user.save()

    if user.check_password('newsecretpassword'):
        print("Password is correct!")
    ```

## 10. HTTPS Everywhere

Always deploy your application with HTTPS. Use tools like Let's Encrypt for free SSL certificates.

## 11. Content Security Policy (CSP)

CSP is an added layer of security that helps to detect and mitigate certain types of attacks, including XSS and data injection. It allows you to specify which domains the browser should consider to be valid sources of executable scripts, stylesheets, images, etc.

You can implement CSP using a middleware like `django-csp`.

## 12. Regular Security Audits

Regularly audit your code, dependencies, and server configurations for potential vulnerabilities.
