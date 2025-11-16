# myproject/settings.py

INSTALLED_APPS = [
    # ...
    'myapp.apps.MyappConfig', # Use the AppConfig to ensure signals are loaded
]
