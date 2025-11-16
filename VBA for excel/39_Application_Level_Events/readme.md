# 39: Application-Level Events

So far, you have seen how to handle events for specific workbooks (`Workbook_Open`) and worksheets (`Worksheet_Change`). However, you can also create handlers that respond to events for the **entire Excel application** itself.

This allows you to create code that runs whenever *any* workbook is opened, or *any* new sheet is created, regardless of which file the code is in. This is very powerful for creating add-ins or custom utility tools.

## How It Works

Capturing application-level events requires two components:
1.  **A Class Module:** To define an application variable `WithEvents`. The `WithEvents` keyword is what allows the class to "listen" for events from that object.
2.  **A Standard Module:** To create an instance of the class and keep it alive.

### Step 1: Create the Class Module

1.  Insert a new **Class Module**.
2.  In the Properties window (F4), name it `CAppEvents`.
3.  Add the following code to the class module:

```vba
' In Class Module: CAppEvents

Option Explicit

' 1. Declare a public application variable WithEvents
Public WithEvents App As Excel.Application

' 2. From the dropdowns at the top of the code window, 
'    select "App" from the left and then an event from the right.

' This event fires whenever ANY workbook is opened in Excel.
Private Sub App_WorkbookOpen(ByVal Wb As Workbook)
    MsgBox "You opened a workbook!" & vbCrLf & _
           "Name: " & Wb.Name & vbCrLf & _
           "Path: " & Wb.Path, vbInformation, "Workbook Opened"
End Sub

' This event fires just before ANY workbook is saved.
Private Sub App_WorkbookBeforeSave(ByVal Wb As Workbook, ByVal SaveAsUI As Boolean, Cancel As Boolean)
    Dim response As VbMsgBoxResult
    response = MsgBox("Are you sure you want to save " & Wb.Name & "?", vbYesNo + vbQuestion)
    
    If response = vbNo Then
        Cancel = True ' This cancels the save operation
    End If
End Sub

' This event fires whenever a new sheet is created in ANY workbook.
Private Sub App_NewSheet(ByVal Wb As Object, ByVal Sh As Object)
    MsgBox "A new sheet named '" & Sh.Name & "' was created in " & Wb.Name & "."
End Sub
```

### Step 2: Create the Standard Module

Now we need a standard module to create an instance of our `CAppEvents` class and activate it.

1.  Insert a new **Standard Module**.
2.  Add the following code:

```vba
' In a Standard Module

Option Explicit

' Declare a variable to hold our event handler object
' It must be declared at the module level to stay in memory.
Dim myAppEventHandler As CAppEvents

' This sub initializes our event handler.
Sub StartEventHandler()
    ' Create a new instance of our event class
    Set myAppEventHandler = New CAppEvents
    
    ' Link the class's App variable to the actual Excel Application
    Set myAppEventHandler.App = Application
    
    MsgBox "Application-level event handler is now active."
End Sub

' This sub stops the event handler by destroying the object.
Sub StopEventHandler()
    Set myAppEventHandler = Nothing
    MsgBox "Application-level event handler has been stopped."
End Sub
```

### How to Use It

1.  Run the `StartEventHandler` macro once.
2.  The message box will confirm that the handler is active.
3.  Now, try performing actions in Excel:
    -   Open any other Excel file.
    -   Try to save any workbook.
    -   Create a new worksheet.
4.  You will see the message boxes from our class module appear in response to these actions.
5.  To stop the behavior, run the `StopEventHandler` macro.

**Important:** The `myAppEventHandler` variable must be declared at the top of the standard module, not inside a `Sub`. If it were declared inside a `Sub`, it would be destroyed as soon as the `Sub` finished, and the event handling would stop.
