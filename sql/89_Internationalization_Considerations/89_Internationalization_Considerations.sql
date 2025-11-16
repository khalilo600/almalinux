-- This script demonstrates using collations for internationalization in SQL.

-- Create a table with a specific collation
CREATE TABLE Products_i18n (
    ProductName NVARCHAR(50) COLLATE Latin1_General_CI_AS
);

-- Perform a case-sensitive search
SELECT * FROM Products_i18n WHERE ProductName COLLATE Latin1_General_CS_AS = 'apple';