-- This script demonstrates using a table variable as an array-like structure (SQL Server example).

DECLARE @MyArray TABLE (
    ID INT IDENTITY(1,1),
    Value VARCHAR(50)
);

INSERT INTO @MyArray (Value) VALUES ('Apple'), ('Banana'), ('Cherry');

SELECT * FROM @MyArray;