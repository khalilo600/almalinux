-- This script demonstrates creating a simple logging table and inserting log entries.

CREATE TABLE EventLog (
    LogID INT PRIMARY KEY IDENTITY(1,1),
    EventTime DATETIME DEFAULT CURRENT_TIMESTAMP,
    EventType VARCHAR(50),
    Message NVARCHAR(MAX)
);

INSERT INTO EventLog (EventType, Message) VALUES ('INFO', 'Application started.');
INSERT INTO EventLog (EventType, Message) VALUES ('WARNING', 'Low disk space.');