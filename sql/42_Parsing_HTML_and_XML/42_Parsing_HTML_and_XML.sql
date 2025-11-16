-- This script demonstrates working with XML data type in SQL Server.

DECLARE @xmlData XML;
SET @xmlData = '<data><item>Value 1</item><item>Value 2</item></data>';

SELECT @xmlData.query('/data/item') AS Items;