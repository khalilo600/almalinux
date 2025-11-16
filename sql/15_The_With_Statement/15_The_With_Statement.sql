-- This script demonstrates using Common Table Expressions (CTEs) with the WITH clause.

WITH RegionalSales AS (
    SELECT
        Region,
        SUM(SalesAmount) AS TotalSales
    FROM Sales
    GROUP BY Region
)
SELECT
    Region,
    TotalSales
FROM RegionalSales
WHERE TotalSales > 100000;