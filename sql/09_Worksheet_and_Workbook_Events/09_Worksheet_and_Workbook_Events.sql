-- This script demonstrates creating a simple trigger in SQL.

-- Create an audit table
CREATE TABLE EmployeeAudit (
    AuditID INT PRIMARY KEY AUTO_INCREMENT, -- For MySQL
    -- AuditID INT IDENTITY(1,1) PRIMARY KEY, -- For SQL Server
    EmployeeID INT,
    ChangeType VARCHAR(50),
    ChangeDate DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create a trigger (MySQL example)
DELIMITER //
CREATE TRIGGER AfterInsertEmployee
AFTER INSERT ON Employees
FOR EACH ROW
BEGIN
    INSERT INTO EmployeeAudit (EmployeeID, ChangeType)
    VALUES (NEW.EmployeeID, 'INSERT');
END //
DELIMITER ;

-- Create a trigger (SQL Server example)
-- CREATE TRIGGER AfterInsertEmployee
-- ON Employees
-- AFTER INSERT
-- AS
-- BEGIN
--     INSERT INTO EmployeeAudit (EmployeeID, ChangeType)
--     SELECT EmployeeID, 'INSERT' FROM INSERTED;
-- END;