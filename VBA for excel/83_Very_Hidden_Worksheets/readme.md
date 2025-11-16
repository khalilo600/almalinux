# 83: Very Hidden Worksheets

A worksheet's `Visible` property has three possible states, not just two.

1.  `xlSheetVisible` (or `True`): The sheet is visible as a normal tab.
2.  `xlSheetHidden` (or `False`): The sheet is hidden from view, but a user can easily unhide it by right-clicking any other tab and selecting "Unhide...".
3.  `xlSheetVeryHidden`: The sheet is hidden, and it **cannot** be unhidden through the user interface. It does not appear in the "Unhide" dialog box. The only way to make it visible again is by using VBA.

## Why Use `xlSheetVeryHidden`?

This is the standard and best practice for hiding worksheets that contain sensitive data, configuration settings, or lists for data validation that you do not want the user to see or tamper with.

It provides a strong level of protection from the average user, as they would need to know how to open the VBA Editor to even know the sheet exists.

## How to Use It

The syntax is as simple as setting the `Visible` property to the correct constant.

### Example

This code will create a new worksheet, place some configuration data on it, and then make it very hidden.

```vba
Sub CreateAndHideConfigSheet()
    Dim ws As Worksheet
    
    ' --- Create and populate the sheet ---
    On Error Resume Next
    Application.DisplayAlerts = False
    ThisWorkbook.Sheets("Config").Delete ' Delete old one if it exists
    Application.DisplayAlerts = True
    On Error GoTo 0
    
    Set ws = ThisWorkbook.Worksheets.Add
    ws.Name = "Config"
    
    ws.Range("A1").Value = "SettingName"
    ws.Range("B1").Value = "SettingValue"
    ws.Range("A2").Value = "API_Key"
    ws.Range("B2").Value = "abcdef123456"
    ws.Range("A3").Value = "Timeout"
    ws.Range("B3").Value = 30
    
    ' --- Make the sheet very hidden ---
    ws.Visible = xlSheetVeryHidden
    
    MsgBox "The 'Config' sheet has been created and is now very hidden."
End Sub

Sub ReadFromVeryHiddenSheet()
    Dim ws As Worksheet
    Dim apiKey As String
    
    On Error Resume Next
    Set ws = ThisWorkbook.Sheets("Config")
    If ws Is Nothing Then
        MsgBox "Configuration sheet not found! Please run the creation macro first.", vbCritical
        Exit Sub
    End If
    On Error GoTo 0
    
    ' Your VBA code can still access the sheet and its cells perfectly fine
    apiKey = ws.Range("B2").Value
    
    MsgBox "The API Key read from the very hidden sheet is: " & apiKey
End Sub

Sub MakeSheetVisibleAgain()
    On Error Resume Next
    ThisWorkbook.Sheets("Config").Visible = xlSheetVisible
    If Err.Number <> 0 Then
        MsgBox "The 'Config' sheet does not exist."
    Else
        MsgBox "The 'Config' sheet is now visible."
    End If
    On Error GoTo 0
End Sub
```

### How to Set it Manually

You can also set a sheet to be very hidden without code:
1.  Open the VBA Editor (`Alt+F11`).
2.  In the Project Explorer, select the worksheet you want to hide.
3.  In the Properties window (F4), find the `Visible` property.
4.  Change its value from `-1 - xlSheetVisible` to `2 - xlSheetVeryHidden`.

This is the recommended method for hiding any sheet that the user should not have easy access to.
