-- This script demonstrates using aliases for tables and columns.

SELECT
    e.FirstName AS EmployeeFirstName,
    e.LastName AS EmployeeLastName
FROM Employees AS e;