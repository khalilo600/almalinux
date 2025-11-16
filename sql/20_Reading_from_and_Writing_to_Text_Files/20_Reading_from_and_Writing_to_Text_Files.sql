-- This script demonstrates concepts related to importing and exporting data.

-- Example of exporting data to a CSV (SQL Server BCP utility)
-- BCP "SELECT * FROM Employees" OUT "C:\temp\employees.csv" -T -c -t,

-- Example of importing data from a CSV (SQL Server BULK INSERT)
-- BULK INSERT Employees
-- FROM 'C:\temp\new_employees.csv'
-- WITH (FIELDTERMINATOR = ',', ROWTERMINATOR = '\n');
SELECT 'This script demonstrates data import/export concepts.' AS Info;