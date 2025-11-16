-- This script demonstrates creating a pivot-like structure using the PIVOT operator (SQL Server example).

SELECT Product, East, West
FROM (
    SELECT Region, Product, Amount
    FROM Sales
) AS SourceTable
PIVOT (
    SUM(Amount)
    FOR Region IN ([East], [West])
) AS PivotTable;