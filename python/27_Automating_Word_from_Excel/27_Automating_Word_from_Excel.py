# This script demonstrates using a library to perform a task.
# For example, the 'requests' library can be used to make HTTP requests.

import requests

try:
    response = requests.get("https://www.google.com")
    print("Successfully fetched Google's homepage.")
    print(f"Status code: {response.status_code}")
except ImportError:
    print("The 'requests' library is not installed.")
except requests.exceptions.RequestException as e:
    print(f"An error occurred: {e}")
