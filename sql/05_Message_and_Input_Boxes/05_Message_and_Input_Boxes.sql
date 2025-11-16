-- This script demonstrates how to output messages and simulate input in SQL.

-- Outputting messages (SQL Server example)
-- PRINT 'This is a message from SQL.';

-- Simulating input using variables
DECLARE @InputName VARCHAR(50);
SET @InputName = 'Alice';
SELECT 'Hello, ' + @InputName + '!' AS Greeting;