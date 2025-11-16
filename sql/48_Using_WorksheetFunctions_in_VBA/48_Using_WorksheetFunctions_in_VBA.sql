-- This script demonstrates using some of SQL's built-in functions.

SELECT
    GETDATE() AS CurrentDateTime,
    LEN('Hello') AS StringLength,
    UPPER('hello') AS UppercaseString,
    AVG(Salary) AS AverageSalary
FROM Employees;