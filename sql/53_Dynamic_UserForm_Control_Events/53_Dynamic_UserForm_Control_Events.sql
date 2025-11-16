-- This script demonstrates using dynamic SQL.
-- Dynamic SQL allows you to construct and execute SQL statements at runtime.

DECLARE @TableName VARCHAR(50) = 'Employees';
DECLARE @SQL NVARCHAR(MAX);

SET @SQL = 'SELECT * FROM ' + @TableName;

EXEC sp_executesql @SQL;