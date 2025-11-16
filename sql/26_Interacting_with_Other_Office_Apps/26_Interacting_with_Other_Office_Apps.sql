-- This script demonstrates interacting with other data sources using Linked Servers (SQL Server example).

-- EXEC sp_addlinkedserver
--    @server = 'ExcelServer',
--    @srvproduct = 'Excel',
--    @provider = 'Microsoft.ACE.OLEDB.12.0',
--    @datasrc = 'C:\Path\To\Your\ExcelFile.xlsx',
--    @provstr = 'Excel 12.0;HDR=YES';

-- SELECT * FROM OPENROWSET('Microsoft.ACE.OLEDB.12.0',
--    'Excel 12.0;Database=C:\Path\To\Your\ExcelFile.xlsx;HDR=YES',
--    'SELECT * FROM [Sheet1$]');
SELECT 'This script demonstrates interacting with other data sources via Linked Servers.' AS Info;