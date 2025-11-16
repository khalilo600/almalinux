-- This script demonstrates using regular expressions for input validation with a CHECK constraint (MySQL/PostgreSQL).

-- CREATE TABLE Users (
--     UserID INT PRIMARY KEY,
--     Email VARCHAR(255) CHECK (Email REGEXP '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$')
-- );
SELECT 'This script demonstrates regex validation with SQL CHECK constraints.' AS Info;