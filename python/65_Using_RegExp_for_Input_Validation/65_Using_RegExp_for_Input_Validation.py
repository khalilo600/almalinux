# This script demonstrates using regular expressions for email validation.
import re

def is_valid_email(email):
    regex = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(regex, email) is not None

email1 = "test@example.com"
email2 = "invalid-email"

print(f"'{email1}' is valid: {is_valid_email(email1)}")
print(f"'{email2}' is valid: {is_valid_email(email2)}")
