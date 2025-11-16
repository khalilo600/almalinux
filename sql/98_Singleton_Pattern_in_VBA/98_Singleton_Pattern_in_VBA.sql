-- This script demonstrates using a configuration table to store singleton-like settings.

CREATE TABLE GlobalSettings (
    SettingName VARCHAR(50) PRIMARY KEY,
    SettingValue VARCHAR(255)
);

-- Ensure only one row for certain settings
INSERT INTO GlobalSettings (SettingName, SettingValue) VALUES ('MaxUsers', '100');
-- Attempting to insert again would violate PK constraint, enforcing a singleton-like behavior for a setting.