# myproject/settings.py

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DEBUG = False # IMPORTANT: Set to False in production!

ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com', 'your_server_ip'] # Replace with your actual domain/IP

SECRET_KEY = 'your-very-long-and-secret-key-for-production' # Generate a new one!

# Database configuration for PostgreSQL (example)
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

# Static files (CSS, JavaScript, Images)
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / "staticfiles"

# Media files (user-uploaded)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / "media"

# Logging configuration
LOGGING = {
    'version': 1,
    'disable_existing_loggers': False,
    'handlers': {
        'file': {
            'level': 'INFO',
            'class': 'logging.FileHandler',
            'filename': BASE_DIR / 'django_production.log',
        },
        'console': {
            'class': 'logging.StreamHandler',
        },
    },
    'loggers': {
        'django': {
            'handlers': ['file', 'console'],
            'level': 'INFO',
            'propagate': True,
        },
    },
}
