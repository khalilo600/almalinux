-- This script demonstrates creating XML from query results using FOR XML.

SELECT EmployeeID, FirstName, LastName
FROM Employees
FOR XML PATH('Employee'), ROOT('Employees');