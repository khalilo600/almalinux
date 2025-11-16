-- This script demonstrates creating a User Defined Function (UDF).

-- Scalar Function (SQL Server example)
CREATE FUNCTION GetFullName (
    @FirstName VARCHAR(50),
    @LastName VARCHAR(50)
)
RETURNS VARCHAR(101)
AS
BEGIN
    RETURN @FirstName + ' ' + @LastName;
END;

-- SELECT dbo.GetFullName('Jane', 'Doe') AS FullName;