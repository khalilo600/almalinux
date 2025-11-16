# This script demonstrates sending an email using Python's smtplib.
# This is a simplified example and would require a running SMTP server.

import smtplib

sender = "sender@example.com"
receiver = "receiver@example.com"
message = """
Subject: Hi there

This is a test email from Python.
"""

try:
    with smtplib.SMTP("localhost") as smtp:
        smtp.sendmail(sender, receiver, message)
    print("Email sent successfully!")
except Exception as e:
    print(f"Failed to send email: {e}")
