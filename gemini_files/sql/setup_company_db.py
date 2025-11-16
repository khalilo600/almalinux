
import sqlite3
import random
from datetime import datetime, timedelta

# Create a connection to the database
conn = sqlite3.connect("company.db")
cursor = conn.cursor()

# Create the employees table
cursor.execute("""
    CREATE TABLE employees (
        id INTEGER PRIMARY KEY,
        name TEXT NOT NULL,
        department TEXT NOT NULL,
        salary INTEGER NOT NULL,
        hire_date DATE NOT NULL,
        position TEXT NOT NULL,
        active BOOLEAN NOT NULL,
        email TEXT NOT NULL,
        last_login DATETIME
    );
""")

# Generate and insert sample data
departments = ["Sales", "Engineering", "Marketing", "HR", "Finance"]
positions = ["Manager", "Developer", "Analyst", "Associate"]

for i in range(1, 101):
    name = f"Employee {i}"
    department = random.choice(departments)
    salary = random.randint(40000, 120000)
    hire_date = (datetime.now() - timedelta(days=random.randint(0, 365*10))).strftime("%Y-%m-%d")
    position = random.choice(positions)
    active = random.choice([True, False])
    email = f"employee{i}@example.com"
    last_login = (datetime.now() - timedelta(days=random.randint(0, 30))) if random.choice([True, False]) else None

    cursor.execute("""
        INSERT INTO employees (name, department, salary, hire_date, position, active, email, last_login)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    """, (name, department, salary, hire_date, position, active, email, last_login))

# Commit the changes and close the connection
conn.commit()
conn.close()

print("company.db database created and populated successfully!")
