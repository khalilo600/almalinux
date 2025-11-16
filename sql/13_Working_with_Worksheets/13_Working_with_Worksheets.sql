-- This script demonstrates joining multiple tables.

CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE
);

CREATE TABLE Customers (
    CustomerID INT PRIMARY KEY,
    CustomerName VARCHAR(50)
);

INSERT INTO Customers (CustomerID, CustomerName) VALUES (1, 'Alice'), (2, 'Bob');
INSERT INTO Orders (OrderID, CustomerID, OrderDate) VALUES (101, 1, '2025-01-01'), (102, 2, '2025-01-02');

SELECT
    o.OrderID,
    c.CustomerName,
    o.OrderDate
FROM Orders o
JOIN Customers c ON o.CustomerID = c.CustomerID;