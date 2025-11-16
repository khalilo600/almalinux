# 47: Creating a Table-Based Error Log

A professional application should never show the default VBA error message to a user. A robust error handling system logs detailed error information to a permanent location (like a text file or a database table) so that developers can diagnose and fix problems.

Logging errors to a table within your Access database is a great, self-contained solution.

## 1. Create the Error Log Table

First, create a table to store the error information. Name it `tblErrorLog`.

| Field Name | Data Type | Description |
| :--- | :--- | :--- |
| `ErrorID` | AutoNumber | Primary Key. |
| `ErrorTime` | Date/Time | When the error occurred. |
| `Err_Number` | Number (Long) | The value from `Err.Number`. |
| `Err_Description` | Long Text | The value from `Err.Description`. |
| `ModuleName` | Text (255) | The form, report, or module where the error occurred. |
| `ProcedureName` | Text (255) | The name of the `Sub` or `Function` that failed. |
| `UserName` | Text (255) | The name of the user who experienced the error. |

## 2. Create a Global Error Logging Function

Next, create a single, public function in a standard module that can be called from any error handler in your application.

```vba
' In a Standard Module (e.g., modError)

Option Explicit

Public Sub LogError(ByVal moduleName As String, ByVal procedureName As String)
    On Error GoTo FallbackErrorHandler ' In case logging itself fails
    
    Dim db As DAO.Database
    Dim rs As DAO.Recordset
    
    Set db = CurrentDb
    Set rs = db.OpenRecordset("tblErrorLog", dbOpenDynaset)
    
    rs.AddNew
    rs!ErrorTime = Now()
    rs!Err_Number = Err.Number
    rs!Err_Description = Err.Description
    rs!ModuleName = moduleName
    rs!ProcedureName = procedureName
    rs!UserName = Environ("USERNAME") ' Get the Windows username
    rs.Update
    
    rs.Close
    Set rs = Nothing
    Set db = Nothing
    
    Exit Sub

FallbackErrorHandler:
    ' If logging to the table fails, write to a text file as a backup.
    Dim fileNum As Integer
    fileNum = FreeFile
    Open "C:\Logs\CRITICAL_ERROR.log" For Append As #fileNum
    Print #fileNum, Now() & ": FAILED TO WRITE TO TBLERRORLOG. Error: " & Err.Description
    Close #fileNum
End Sub
```

## 3. Implement in a Procedure

Now, you can update your standard error handling block to call this global function.

```vba
Public Sub SomeRiskyProcedure()
    On Error GoTo ErrorHandler
    
    Dim x As Integer
    x = 1 / 0 ' Force a division-by-zero error
    
CleanExit:
    Exit Sub

ErrorHandler:
    ' Call the global logging function, passing the name of this module and procedure
    LogError "modMyModule", "SomeRiskyProcedure"
    
    ' Show a user-friendly message
    MsgBox "An unexpected error occurred. The event has been logged for the administrator.", _
           vbCritical, "Application Error"
           
    Resume CleanExit
End Sub
```

### How It Works

1.  When the error occurs in `SomeRiskyProcedure`, execution jumps to its `ErrorHandler` block.
2.  The first thing it does is call our global `LogError` function.
3.  It passes its own module and procedure name so the log knows exactly where the error came from.
4.  The `LogError` function opens the `tblErrorLog` table, adds a new record, and populates it with all the relevant information from the `Err` object and the arguments it received.
5.  After logging, the original procedure shows a simple, non-technical message to the user and exits gracefully.

Now, instead of relying on users to remember the details of an error message, you have a permanent, detailed record of every error that occurs in your application, making debugging significantly easier.
