# This script demonstrates further database operations with sqlite3.
import sqlite3

conn = sqlite3.connect("my_database.db")
c = conn.cursor()

# Update data
c.execute("UPDATE stocks SET qty = 150 WHERE symbol = 'RHAT'")
conn.commit()

# Delete data
c.execute("DELETE FROM stocks WHERE symbol = 'MSFT'")
conn.commit()

# Fetch all records to see the changes
c.execute("SELECT * FROM stocks")
for row in c.fetchall():
    print(row)

conn.close()
