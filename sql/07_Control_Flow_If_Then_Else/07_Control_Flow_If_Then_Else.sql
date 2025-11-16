-- This script demonstrates control flow statements in SQL.

-- IF statement (SQL Server example)
DECLARE @Value INT = 10;
IF @Value > 5
BEGIN
    PRINT 'Value is greater than 5';
END
ELSE
BEGIN
    PRINT 'Value is not greater than 5';
END;

-- CASE statement
SELECT
    EmployeeID,
    FirstName,
    Salary,
    CASE
        WHEN Salary > 60000 THEN 'High'
        WHEN Salary > 40000 THEN 'Medium'
        ELSE 'Low'
    END AS SalaryCategory
FROM Employees;