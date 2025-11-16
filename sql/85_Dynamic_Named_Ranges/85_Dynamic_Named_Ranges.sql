-- This script demonstrates using dynamic aliases in SQL (often through dynamic SQL).

DECLARE @ColumnAlias VARCHAR(50) = 'EmployeeName';
DECLARE @SQL NVARCHAR(MAX);

SET @SQL = 'SELECT FirstName + '' '' + LastName AS ' + QUOTENAME(@ColumnAlias) + ' FROM Employees';

EXEC sp_executesql @SQL;