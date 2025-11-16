-- This script demonstrates using SQL constraints for data validation.

CREATE TABLE Users (
    UserID INT PRIMARY KEY,
    Email VARCHAR(255) UNIQUE,
    Age INT CHECK (Age >= 18)
);