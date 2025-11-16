# This script demonstrates connecting to and querying a database with sqlite3.
import sqlite3

conn = sqlite3.connect("my_database.db")
c = conn.cursor()

# Query the database
c.execute("SELECT * FROM stocks WHERE symbol = 'RHAT'")
print(c.fetchone())

conn.close()
