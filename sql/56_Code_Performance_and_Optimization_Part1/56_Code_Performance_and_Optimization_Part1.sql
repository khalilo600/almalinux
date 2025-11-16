-- This script demonstrates basic query optimization techniques.

-- Use appropriate indexes
-- CREATE INDEX IX_Employee_Salary ON Employees (Salary);

-- Avoid SELECT *
SELECT EmployeeID, FirstName FROM Employees WHERE Salary > 50000;