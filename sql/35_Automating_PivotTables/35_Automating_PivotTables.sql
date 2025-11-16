-- This script demonstrates aggregating data using GROUP BY, similar to a pivot table.

CREATE TABLE Sales (
    Region VARCHAR(50),
    Product VARCHAR(50),
    Amount DECIMAL(10, 2)
);

INSERT INTO Sales (Region, Product, Amount) VALUES
('East', 'A', 100), ('East', 'B', 150),
('West', 'A', 200), ('East', 'A', 50);

SELECT
    Region,
    SUM(Amount) AS TotalSales
FROM Sales
GROUP BY Region;