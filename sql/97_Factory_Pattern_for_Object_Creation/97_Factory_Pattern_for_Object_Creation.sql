-- This script demonstrates dynamic object creation in SQL (e.g., creating tables based on input).

DECLARE @NewTableName VARCHAR(50) = 'NewProducts';
DECLARE @SQL NVARCHAR(MAX);

SET @SQL = 'CREATE TABLE ' + QUOTENAME(@NewTableName) + ' (ProductID INT, ProductName VARCHAR(50)) ';

EXEC sp_executesql @SQL;