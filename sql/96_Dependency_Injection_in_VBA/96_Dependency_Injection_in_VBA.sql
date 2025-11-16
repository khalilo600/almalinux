-- This script demonstrates passing dependencies as parameters to stored procedures.

CREATE PROCEDURE ProcessOrder (
    @OrderID INT,
    @ProcessorType VARCHAR(50) -- e.g., 'Standard', 'Premium'
)
AS
BEGIN
    IF @ProcessorType = 'Standard'
    BEGIN
        -- Logic for standard processing
        SELECT 'Processing order ' + CAST(@OrderID AS VARCHAR) + ' with Standard Processor.' AS Status;
    END
    ELSE IF @ProcessorType = 'Premium'
    BEGIN
        -- Logic for premium processing
        SELECT 'Processing order ' + CAST(@OrderID AS VARCHAR) + ' with Premium Processor.' AS Status;
    END
END;