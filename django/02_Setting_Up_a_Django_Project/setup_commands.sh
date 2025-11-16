#!/bin/bash

echo "--- Setting up Django Project ---"

# 1. Create a virtual environment
echo "Creating virtual environment..."
python3 -m venv venv
source venv/bin/activate
echo "Virtual environment activated."

# 2. Install Django
echo "Installing Django..."
pip install django
echo "Django installed."

# 3. Create a Django Project
echo "Creating Django project 'myproject'..."
django-admin startproject myproject .
echo "Django project created."

# 4. Create a Django App
echo "Creating Django app 'myapp'..."
python manage.py startapp myapp
echo "Django app created."

echo "--- Next Steps: ---"
echo "1. Open 'myproject/settings.py' and add 'myapp' to INSTALLED_APPS."
echo "2. Run migrations: 'python manage.py migrate'"
echo "3. Run development server: 'python manage.py runserver'"
echo "4. (Optional) Create superuser: 'python manage.py createsuperuser'"
