# This script demonstrates fetching multiple records from a database with sqlite3.
import sqlite3

conn = sqlite3.connect("my_database.db")
c = conn.cursor()

# Insert more data
c.execute("INSERT INTO stocks VALUES ('2025-09-27','SELL','MSFT',50,75.00)")
c.execute("INSERT INTO stocks VALUES ('2025-09-28','BUY','GOOG',30,1200.50)")
conn.commit()

# Fetch all records
c.execute("SELECT * FROM stocks")
for row in c.fetchall():
    print(row)

conn.close()
