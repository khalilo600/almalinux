-- This script demonstrates sending emails from SQL Server using Database Mail.

-- EXEC msdb.dbo.sp_send_dbmail
--    @profile_name = 'YourMailProfile',
--    @recipients = 'recipient@example.com',
--    @subject = 'SQL Server Mail Test',
--    @body = 'This is a test email from SQL Server.';
SELECT 'This script demonstrates sending emails from SQL Server.' AS Info;