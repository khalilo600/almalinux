
# SQL Queries for company.db

Here are the queries you provided, which you can run on the `company.db` database.

```sql
SELECT *
FROM employees
WHERE department = 'Sales';

SELECT *
FROM employees
WHERE hire_date > '2020-01-01';

SELECT name, position
FROM employees
WHERE salary > 60000;

SELECT COUNT(*) AS total_employees
FROM employees
WHERE active = TRUE;

SELECT name, email
FROM employees
WHERE last_login IS NOT NULL;

SELECT department, AVG(salary) AS average_salary
FROM employees
GROUP BY department;

SELECT *
FROM employees
WHERE position = 'Manager';

SELECT name, hire_date
FROM employees
WHERE department = 'HR';

SELECT *
FROM employees
WHERE salary BETWEEN 50000 AND 80000;

SELECT name, department
FROM employees
WHERE active = FALSE;

SELECT *
FROM employees
WHERE email LIKE '%@example.com';

SELECT *
FROM employees
WHERE hire_date < '2015-01-01';

SELECT name, salary
FROM employees
WHERE position = 'Developer';

SELECT *
FROM employees
WHERE last_login IS NULL;

SELECT department, COUNT(*) AS employee_count
FROM employees
GROUP BY department;
```
