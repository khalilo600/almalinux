-- This script demonstrates creating a simple stored procedure and function in SQL.

-- Example for MySQL/SQL Server
-- Stored Procedure
DELIMITER //
CREATE PROCEDURE GetCustomerCount()
BEGIN
    SELECT COUNT(*) FROM Customers;
END //
DELIMITER ;

-- Function
DELIMITER //
CREATE FUNCTION AddNumbers(a INT, b INT)
RETURNS INT
DETERMINISTIC
BEGIN
    RETURN a + b;
END //
DELIMITER ;

-- Example for PostgreSQL
-- CREATE FUNCTION AddNumbers(a INT, b INT)
-- RETURNS INT AS $$
-- BEGIN
--     RETURN a + b;
-- END;
-- $$ LANGUAGE plpgsql;