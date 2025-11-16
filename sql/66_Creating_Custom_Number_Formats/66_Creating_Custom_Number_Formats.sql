-- This script demonstrates custom number formatting in SQL (SQL Server example).

SELECT FORMAT(12345.67, 'C', 'en-US') AS CurrencyFormat; -- $12,345.67
SELECT FORMAT(0.85, 'P', 'en-US') AS PercentageFormat; -- 85.00 %