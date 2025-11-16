-- This script demonstrates using a CURSOR to iterate through a result set (SQL Server example).

DECLARE @CustomerName VARCHAR(50);

DECLARE CustomerCursor CURSOR FOR
SELECT CustomerName FROM Customers;

OPEN CustomerCursor;

FETCH NEXT FROM CustomerCursor INTO @CustomerName;

WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT 'Customer: ' + @CustomerName;
    FETCH NEXT FROM CustomerCursor INTO @CustomerName;
END;

CLOSE CustomerCursor;
DEALLOCATE CustomerCursor;