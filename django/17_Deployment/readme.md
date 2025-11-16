# 17 Deployment

Deploying a Django application involves taking your development code and making it accessible to users on a production server. This is a multi-step process that typically includes preparing your project, choosing a hosting environment, and configuring a web server and database.

## 1. Production Checklist

Before deploying, review Django's deployment checklist (`settings.py`):

*   **`DEBUG = False`:** Crucial for security and performance. Never deploy with `DEBUG = True`.
*   **`ALLOWED_HOSTS`:** A list of strings representing the host/domain names that this Django site can serve.
    ```python
    ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com', 'your_server_ip']
    ```
*   **`SECRET_KEY`:** Keep this secret and generate a new, long, random value for production.
*   **Database:** Use a robust database like PostgreSQL or MySQL instead of SQLite for production.
*   **Static Files:** Configure `STATIC_ROOT` and use `collectstatic`.
*   **Media Files:** Configure `MEDIA_ROOT` and `MEDIA_URL`.
*   **HTTPS:** Enforce HTTPS for all traffic.
*   **Logging:** Set up proper logging for production.

## 2. Static and Media Files

In production, Django's development server should *not* serve static or media files. A dedicated web server (like Nginx or Apache) or a CDN should handle this.

### a. `collectstatic`

This command gathers all static files from your apps and `STATICFILES_DIRS` into the `STATIC_ROOT` directory.

```bash
python manage.py collectstatic
```

### b. Web Server Configuration (e.g., Nginx)

You would configure Nginx to serve files from `STATIC_ROOT` and `MEDIA_ROOT` directly.

```nginx
# /etc/nginx/sites-available/your_project

server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location = /favicon.ico { access_log off; log_not_found off; }
    location /static/ {
        alias /path/to/your/project/staticfiles/; # STATIC_ROOT
    }

    location /media/ {
        alias /path/to/your/project/media/; # MEDIA_ROOT
    }

    location / {
        include proxy_params;
        proxy_pass http://unix:/path/to/your/project/your_project.sock; # Gunicorn socket
    }
}
```

## 3. WSGI Server

Django needs a Web Server Gateway Interface (WSGI) server to communicate with the web server. Gunicorn is a popular choice.

### a. Installation

```bash
pip install gunicorn
```

### b. Running Gunicorn

```bash
gunicorn myproject.wsgi:application --bind 0.0.0.0:8000
# Or, for a production setup, bind to a Unix socket
gunicorn myproject.wsgi:application --bind unix:/path/to/your/project/your_project.sock
```

You would typically run Gunicorn as a service (e.g., using Systemd) to ensure it starts automatically and restarts if it crashes.

## 4. Database

For production, switch from SQLite to a more robust database like PostgreSQL or MySQL.

### a. Install Database Driver

```bash
pip install psycopg2-binary # For PostgreSQL
pip install mysqlclient # For MySQL
```

### b. Update `settings.py`

```python
# myproject/settings.py

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql', # or mysql
        'NAME': 'your_db_name',
        'USER': 'your_db_user',
        'PASSWORD': 'your_db_password',
        'HOST': 'localhost', # or your database host
        'PORT': '',
    }
}
```

### c. Apply Migrations

```bash
python manage.py migrate
```

## 5. Hosting Environments

*   **VPS (Virtual Private Server):** (e.g., DigitalOcean, Linode, AWS EC2) Gives you full control but requires more manual setup.
*   **PaaS (Platform as a Service):** (e.g., Heroku, PythonAnywhere, Google App Engine) Simplifies deployment but offers less control.
*   **Docker/Kubernetes:** For containerized deployments, offering scalability and portability.

## 6. HTTPS

Always use HTTPS in production. You can obtain SSL certificates from Let's Encrypt (free) and configure your web server (Nginx/Apache) to use them.

## 7. Logging

Configure Django's logging to capture errors and important events in production.

```python
# myproject/settings.py

LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': BASE_DIR / 'debug.log',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file'],
            'level': 'INFO',
            'propagate': True,
        },
    },
}
```
