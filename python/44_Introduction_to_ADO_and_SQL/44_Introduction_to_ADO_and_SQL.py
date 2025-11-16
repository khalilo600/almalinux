# This script provides an introduction to databases with Python's built-in sqlite3 module.
import sqlite3

# Connect to a database (or create one if it doesn't exist)
conn = sqlite3.connect("my_database.db")

# Create a cursor
c = conn.cursor()

# Create a table
c.execute("""CREATE TABLE IF NOT EXISTS stocks
             (date text, trans text, symbol text, qty real, price real)""")

# Insert a row of data
c.execute("INSERT INTO stocks VALUES ('2025-09-26','BUY','RHAT',100,35.14)")

# Save (commit) the changes
conn.commit()

# Close the connection
conn.close()

print("Database created and table populated.")
