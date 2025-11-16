-- This script demonstrates working with JSON functions in SQL (SQL Server 2016+).

DECLARE @json NVARCHAR(MAX);
SET @json = N'{"name":"John", "surname":"Doe", "age":45, "skills":["SQL", "C#", "Azure"]}';

SELECT JSON_VALUE(@json, '$.name') AS Name,
       JSON_QUERY(@json, '$.skills') AS Skills;