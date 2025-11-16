# This script demonstrates working with a JSON API using requests.
import requests
import json

try:
    response = requests.get("https://jsonplaceholder.typicode.com/todos/1")
    todo = response.json()

    print(f"Todo Title: {todo['title']}")
    print(f"Completed: {todo['completed']}")
except requests.exceptions.RequestException as e:
    print(f"An error occurred: {e}")
