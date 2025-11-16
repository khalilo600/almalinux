# 82: Creating a Custom Error Handling Class

While a global error logging function (as in Topic 47) is very effective, you can take error handling a step further by creating a dedicated **error handling class**. 

This object-oriented approach encapsulates all the logic related to an error—logging it, displaying it to the user, and managing its properties—within a single, reusable object.

## Design of the `CError` Class

Our error class will:
1.  Be instantiated in the `ErrorHandler` block of a procedure.
2.  Capture all the relevant properties from the global `Err` object in its `Initialize` event.
3.  Have methods to `.Log` the error to a table and `.Show` a friendly message to the user.

### The `CError` Class Module

```vba
' In Class Module: CError

Option Explicit

' Private variables to store the error details
Private m_Number As Long
Private m_Description As String
Private m_ModuleName As String
Private m_ProcedureName As String

' The constructor for the class
Public Sub Initialize(ByVal moduleName As String, ByVal procedureName As String)
    m_Number = Err.Number
    m_Description = Err.Description
    m_ModuleName = moduleName
    m_ProcedureName = procedureName
End Sub

' Method to write the error to a table
Public Sub LogToTable()
    On Error Resume Next ' Prevent an error in the logger from causing a loop
    
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("tblErrorLog")
    
    rs.AddNew
        rs!ErrorTime = Now()
        rs!Err_Number = m_Number
        rs!Err_Description = m_Description
        rs!ModuleName = m_ModuleName
        rs!ProcedureName = m_ProcedureName
        rs!UserName = Environ("USERNAME")
    rs.Update
    
    rs.Close
    Set db = Nothing
End Sub

' Method to show a user-friendly message
Public Sub ShowToUser()
    Dim msg As String
    msg = "An unexpected error has occurred and has been logged." & vbCrLf & vbCrLf & _
          "Please contact technical support and provide the following details:" & vbCrLf & _
          "Error #: " & m_Number & vbCrLf & _
          "Description: " & m_Description
          
    MsgBox msg, vbCritical, "Application Error"
End Sub
```

## Using the Error Class

Now, we can refactor our procedure's error handler to use this new class. This makes the error handling block itself much cleaner.

```vba
' In any other module

Public Sub DoSomethingImportant()
    On Error GoTo ErrorHandler
    
    Dim x As Integer
    x = 1 / 0 ' Force an error
    
CleanExit:
    Exit Sub

ErrorHandler:
    ' --- The new, cleaner error handling block ---
    Dim errHandler As New CError
    
    ' Initialize the object with the current error info
    errHandler.Initialize "modMain", "DoSomethingImportant"
    
    ' Use the object's methods
    errHandler.LogToTable
    errHandler.ShowToUser
    
    ' The object is automatically destroyed when the sub ends
    Resume CleanExit
End Sub
```

## Advantages of this Approach

-   **Encapsulation:** All the logic for how an error is logged and displayed is contained within the `CError` class. If you decide to change from logging to a table to logging to a text file, you only have to change the `.LogToTable` method in the class; you don't have to change the error handler in every procedure in your application.
-   **Readability:** The `ErrorHandler` block becomes much simpler and easier to read. Its intent is very clear: create an error object, log it, and show it.
-   **Reusability:** The `CError` class can be exported and reused in any of your other Access projects.

This object-oriented approach to error handling is a sign of a mature, well-structured application.
