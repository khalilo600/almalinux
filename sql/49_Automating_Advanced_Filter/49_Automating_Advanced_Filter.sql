-- This script demonstrates advanced filtering using the WHERE clause.

SELECT *
FROM Employees
WHERE Salary > 60000
  AND (FirstName LIKE 'J%' OR LastName LIKE '%s')
  AND EmployeeID NOT IN (SELECT EmployeeID FROM EmployeeAudit WHERE ChangeType = 'DELETE');