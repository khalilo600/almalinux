-- This script provides an introduction to the XML data type in SQL Server.

DECLARE @xmlDoc XML;
SET @xmlDoc = '<root><item>Value</item></root>';

SELECT @xmlDoc AS XmlContent;