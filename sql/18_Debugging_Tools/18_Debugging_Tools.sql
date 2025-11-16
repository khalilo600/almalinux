-- This script demonstrates basic debugging techniques in SQL.

-- Using PRINT statements (SQL Server)
DECLARE @DebugValue INT = 10;
PRINT 'Debug: @DebugValue is ' + CAST(@DebugValue AS VARCHAR);

-- Using SELECT to inspect values
SELECT @DebugValue AS CurrentDebugValue;

-- Using SQL Profiler or similar tools for tracing queries.