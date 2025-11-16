-- This script demonstrates working with JSON data types in SQL (e.g., PostgreSQL, MySQL 5.7+, SQL Server 2016+).

CREATE TABLE ProductsWithJson (
    ProductID INT PRIMARY KEY,
    Details JSON
);

INSERT INTO ProductsWithJson (ProductID, Details)
VALUES (1, '{"name": "Laptop", "features": ["fast", "light"]}');

SELECT Details->>'name' AS ProductName FROM ProductsWithJson WHERE ProductID = 1; -- PostgreSQL/MySQL
-- SELECT JSON_VALUE(Details, '$.name') AS ProductName FROM ProductsWithJson WHERE ProductID = 1; -- SQL Server