-- This script demonstrates reading XML data using XML methods in SQL Server.

DECLARE @xmlDoc XML;
SET @xmlDoc = '<books><book><title>SQL Basics</title></book></books>';

SELECT @xmlDoc.value('(/books/book/title)[1]', 'VARCHAR(50)') AS BookTitle;