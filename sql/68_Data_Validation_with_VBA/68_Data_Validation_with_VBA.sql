-- This script demonstrates data validation using SQL CHECK constraints.

CREATE TABLE Products (
    ProductID INT PRIMARY KEY,
    ProductName VARCHAR(50),
    Price DECIMAL(10, 2) CHECK (Price > 0)
);