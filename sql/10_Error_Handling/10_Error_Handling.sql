-- This script demonstrates error handling in SQL using TRY...CATCH (SQL Server example).

BEGIN TRY
    -- This code might cause an error (e.g., division by zero)
    SELECT 1 / 0 AS Result;
END TRY
BEGIN CATCH
    PRINT 'An error occurred!';
    PRINT 'Error Number: ' + CAST(ERROR_NUMBER() AS VARCHAR);
    PRINT 'Error Message: ' + ERROR_MESSAGE();
END CATCH;