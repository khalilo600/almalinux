-- This script demonstrates creating and querying a VIEW.

CREATE VIEW EmployeeDetails AS
SELECT
    EmployeeID,
    FirstName,
    LastName,
    Salary
FROM Employees
WHERE Salary > 50000;

SELECT * FROM EmployeeDetails;