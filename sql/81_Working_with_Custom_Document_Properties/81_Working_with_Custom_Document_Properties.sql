-- This script demonstrates using SQL Server Extended Properties to add custom metadata.

-- Add an extended property to a table
EXEC sp_addextendedproperty
    @name = N'Description',
    @value = N'Stores employee information',
    @level0type = N'SCHEMA', @level0name = N'dbo',
    @level1type = N'TABLE', @level1name = N'Employees';

-- Retrieve an extended property
SELECT
    value AS PropertyValue
FROM fn_listextendedproperty (
    N'Description',
    N'SCHEMA', N'dbo',
    N'TABLE', N'Employees',
    NULL, NULL
);