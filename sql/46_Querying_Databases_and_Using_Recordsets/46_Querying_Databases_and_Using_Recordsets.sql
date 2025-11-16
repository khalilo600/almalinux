-- This script demonstrates basic SELECT statements to query data.

SELECT EmployeeID, FirstName, LastName
FROM Employees
WHERE Salary > 50000
ORDER BY LastName;