-- This script demonstrates basic DML operations on a table.

-- Create a sample table
CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    FirstName VARCHAR(50),
    LastName VARCHAR(50),
    Salary DECIMAL(10, 2)
);

-- Insert data
INSERT INTO Employees (EmployeeID, FirstName, LastName, Salary)
VALUES (1, 'John', 'Doe', 50000.00);

-- Select data
SELECT * FROM Employees;

-- Update data
UPDATE Employees
SET Salary = 55000.00
WHERE EmployeeID = 1;

-- Delete data
-- DELETE FROM Employees WHERE EmployeeID = 1;