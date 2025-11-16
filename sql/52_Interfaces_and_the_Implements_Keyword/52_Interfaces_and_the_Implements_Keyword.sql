-- This script demonstrates creating a User-Defined Table Type (UDTT) in SQL Server.
-- UDTTs can be used as table-valued parameters in stored procedures and functions.

CREATE TYPE EmployeeTableType AS TABLE (
    EmployeeID INT,
    FirstName VARCHAR(50),
    LastName VARCHAR(50)
);