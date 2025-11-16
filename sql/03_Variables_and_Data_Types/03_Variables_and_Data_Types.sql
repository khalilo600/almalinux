-- This script demonstrates common SQL data types.

-- Integer types
CREATE TABLE Products (
    ProductID INT,
    Quantity INT
);

-- Decimal/Numeric types
CREATE TABLE Orders (
    OrderID INT,
    TotalAmount DECIMAL(10, 2)
);

-- String types
CREATE TABLE Customers (
    CustomerID INT,
    FirstName VARCHAR(50),
    LastName VARCHAR(50)
);

-- Date and Time types
CREATE TABLE Events (
    EventID INT,
    EventDate DATE,
    EventTime TIME
);

-- Boolean type (often represented as INT with 0 or 1)
CREATE TABLE Tasks (
    TaskID INT,
    IsCompleted BOOLEAN -- or TINYINT(1)
);