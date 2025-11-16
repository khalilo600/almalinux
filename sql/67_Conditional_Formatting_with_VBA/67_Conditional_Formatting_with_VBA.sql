-- This script demonstrates conditional logic using the CASE statement.

SELECT
    EmployeeID,
    FirstName,
    Salary,
    CASE
        WHEN Salary > 60000 THEN 'High Earner'
        ELSE 'Standard Earner'
    END AS SalaryStatus
FROM Employees;