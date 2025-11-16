# 76: Using FollowHyperlink

The `FollowHyperlink` method of the `Workbook` object allows you to programmatically open a hyperlink from VBA. This is equivalent to a user clicking on a link in a worksheet.

You can use it to open web pages, local files, or even a specific location in another workbook.

## Syntax

`ThisWorkbook.FollowHyperlink(Address, [SubAddress], [NewWindow], [AddHistory], [ExtraInfo], [Method], [HeaderInfo])`

-   **`Address`**: The required URL or file path to open.
-   **`SubAddress`**: Optional. A location within the target document (e.g., a cell address or named range in another workbook, or a bookmark in a Word document).
-   The other arguments are rarely used.

## Example 1: Opening a Web Page

This is the most straightforward use case.

```vba
Sub OpenWebPage()
    Dim url As String
    url = "https://www.google.com"
    
    On Error Resume Next ' In case the address is invalid or there's no internet
    ThisWorkbook.FollowHyperlink Address:=url
    If Err.Number <> 0 Then
        MsgBox "Could not open the web page.", vbCritical
    End If
    On Error GoTo 0
End Sub
```

## Example 2: Opening a Local File

You can open any file on your computer or network drive, and it will launch in its default application.

```vba
Sub OpenLocalFile()
    Dim filePath As String
    
    ' Open a PDF file located in the same folder as the workbook
    filePath = ThisWorkbook.Path & "\MyReport.pdf"
    
    If Dir(filePath) = "" Then
        MsgBox "File not found: " & filePath, vbExclamation
        Exit Sub
    End If
    
    ThisWorkbook.FollowHyperlink Address:=filePath
End Sub
```

## Example 3: Opening a Specific Location in Another Workbook

By using the `SubAddress` argument, you can open another Excel workbook and navigate directly to a specific sheet and cell.

```vba
Sub OpenAnotherWorkbookLocation()
    Dim filePath As String
    Dim location As String
    
    filePath = ThisWorkbook.Path & "\TargetWorkbook.xlsx"
    location = "'Sheet2'!D10" ' The sheet and cell to go to
    
    If Dir(filePath) = "" Then
        MsgBox "Target workbook not found!", vbExclamation
        Exit Sub
    End If
    
    ' FollowHyperlink will open the workbook if it's not already open
    ThisWorkbook.FollowHyperlink Address:=filePath, SubAddress:=location
End Sub
```

## Example 4: Creating a Mailto Link

You can use `FollowHyperlink` to create a new email in the user's default email client.

```vba
Sub CreateNewEmail()
    Dim email As String
    Dim subject As String
    Dim body As String
    Dim mailtoLink As String
    
    email = "recipient@example.com"
    subject = "Automated Report"
    body = "Please find the report attached."
    
    ' URL-encode the subject and body to handle spaces and special characters
    subject = Application.WorksheetFunction.EncodeURL(subject)
    body = Application.WorksheetFunction.EncodeURL(body)
    
    mailtoLink = "mailto:" & email & "?subject=" & subject & "&body=" & body
    
    ThisWorkbook.FollowHyperlink mailtoLink
End Sub
```

`FollowHyperlink` is a simple but versatile method for launching external resources and navigating between files as part of a larger VBA application.
