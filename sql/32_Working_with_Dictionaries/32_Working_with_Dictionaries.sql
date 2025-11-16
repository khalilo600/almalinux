-- This script demonstrates using a table to store key-value pairs, similar to a dictionary.

CREATE TABLE Settings (
    SettingKey VARCHAR(50) PRIMARY KEY,
    SettingValue VARCHAR(255)
);

INSERT INTO Settings (SettingKey, SettingValue) VALUES ('Theme', 'Dark'), ('Language', 'en');

SELECT SettingValue FROM Settings WHERE SettingKey = 'Theme';