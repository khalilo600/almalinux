# myproject/settings.py

import os
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

DEBUG = False # Must be False in production!

ALLOWED_HOSTS = ['127.0.0.1', 'localhost', 'yourdomain.com'] # Replace with your actual domain/IP

SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', 'a-very-insecure-default-key-for-dev-only-change-this-in-prod')

# Session Security
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_HTTPONLY = True
CSRF_COOKIE_SECURE = True
