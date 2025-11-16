-- This script demonstrates advanced error handling with custom error messages (SQL Server example).

BEGIN TRY
    RAISERROR('This is a custom error message.', 16, 1);
END TRY
BEGIN CATCH
    PRINT 'Custom Error Caught!';
    PRINT 'Error Message: ' + ERROR_MESSAGE();
END CATCH;