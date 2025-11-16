# 90: Creating a Simple Logging Framework

When you have a complex, long-running VBA application, it's helpful to create a log file to record what the application is doing, what decisions it's making, and any errors that occur. This is invaluable for debugging problems, especially when they happen on a user's machine where you can't debug directly.

This topic shows how to create a very simple but effective logging framework.

## The Concept

We will create a single procedure that can be called from anywhere in our project to write a message to a text file. The procedure will automatically handle:
-   Opening and closing the log file.
-   Adding a timestamp to every message.
-   Specifying a log level (e.g., INFO, WARNING, ERROR).
-   Creating a new log file each day.

## The Logging Code

Place this code in a new, dedicated **standard module** named `modLog`.

```vba
' In Standard Module: modLog

Option Explicit

' Enum to define the different levels of log messages
Public Enum LogLevel
    INFO
    WARNING
    SEVERE_ERROR
End Enum

' The main procedure to write a message to the log file
Public Sub WriteLog(ByVal message As String, ByVal level As LogLevel)
    Dim logFilePath As String
    Dim fileNum As Integer
    Dim levelStr As String
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Determine the log file path (e.g., one file per day) ---
    logFilePath = ThisWorkbook.Path & "\Logs\AppLog_" & Format(Date, "yyyy-mm-dd") & ".log"
    
    ' Create the "Logs" directory if it doesn't exist
    If Dir(ThisWorkbook.Path & "\Logs", vbDirectory) = "" Then
        MkDir ThisWorkbook.Path & "\Logs"
    End If
    
    ' --- 2. Get the next available file number and open the file ---
    fileNum = FreeFile
    ' Open the file in Append mode, so we add to the end of it
    Open logFilePath For Append As #fileNum
    
    ' --- 3. Format the log message ---
    Select Case level
        Case LogLevel.INFO: levelStr = "INFO"
        Case LogLevel.WARNING: levelStr = "WARNING"
        Case LogLevel.SEVERE_ERROR: levelStr = "ERROR"
        Case Else: levelStr = "UNKNOWN"
    End Select
    
    Dim formattedMessage As String
    formattedMessage = Format(Now(), "yyyy-mm-dd hh:mm:ss") & " [" & levelStr & "] - " & message
    
    ' --- 4. Write to the file and close it ---
    Print #fileNum, formattedMessage
    Close #fileNum
    
    Exit Sub

ErrorHandler:
    ' If something goes wrong with the logging itself, write it to the Immediate Window
    Debug.Print "!!! LOGGING FAILED: " & Err.Description
    On Error Resume Next
    Close #fileNum ' Attempt to close the file just in case
End Sub
```

## How to Use the Logging Framework

Now, from any other procedure in your project, you can simply call `WriteLog`.

```vba
' In any other module

Sub MainProcess()
    WriteLog "Main process started.", INFO
    
    Dim x As Long
    On Error GoTo CatchError
    
    WriteLog "Attempting a risky calculation...", INFO
    x = 1 / 0 ' This will cause an error
    
    WriteLog "This message will not be reached.", INFO
    
    Exit Sub
    
CatchError:
    ' Instead of a MsgBox, we log the error details
    WriteLog "An error occurred in MainProcess!", SEVERE_ERROR
    WriteLog "Error Number: " & Err.Number, SEVERE_ERROR
    WriteLog "Error Description: " & Err.Description, SEVERE_ERROR
    
    ' Optionally, still inform the user
    MsgBox "An unexpected error occurred. Please check the log file for details.", vbCritical
End Sub

Sub AnotherTask()
    WriteLog "Starting another task.", INFO
    
    If ThisWorkbook.Sheets.Count < 3 Then
        WriteLog "Workbook has fewer than 3 sheets.", WARNING
    End If
    
    WriteLog "Finished another task.", INFO
End Sub
```

### Resulting Log File (`AppLog_2023-10-26.log`)

```
2023-10-26 09:15:01 [INFO] - Main process started.
2023-10-26 09:15:01 [INFO] - Attempting a risky calculation...
2023-10-26 09:15:01 [ERROR] - An error occurred in MainProcess!
2023-10-26 09:15:01 [ERROR] - Error Number: 11
2023-10-26 09:15:01 [ERROR] - Error Description: Division by zero
```

This simple framework provides a robust way to track your application's behavior and diagnose problems without interrupting the user.
