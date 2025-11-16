# 28: Automating Outlook from Excel

Automating Outlook is one of the most common and powerful uses of VBA. You can write code in Excel to create, display, and even automatically send emails. This is perfect for sending reports, notifications, or data to colleagues.

As with the Word example, we will use **Late Binding** to ensure the code works on computers with different versions of Outlook.

## Example: Send a Report as an Attachment

This example will perform the following steps:
1.  Create a new workbook with some data.
2.  Save this new workbook as a temporary file.
3.  Create a new email in Outlook.
4.  Attach the temporary workbook to the email.
5.  Fill in the To, Subject, and Body fields.
6.  Display the email for the user to review and send.

### VBA Code

Place this code in a standard module in Excel.

```vba
Sub CreateAndEmailReport()
    Dim outlookApp As Object
    Dim mailItem As Object
    Dim reportWb As Workbook
    Dim tempFilePath As String
    
    ' --- 1. CREATE AND SAVE THE REPORT WORKBOOK --- 
    ' Create a new workbook to act as our report
    Set reportWb = Workbooks.Add
    With reportWb.Sheets(1)
        .Range("A1").Value = "Report Data"
        .Range("A2").Value = "This is the report generated on " & Now()
    End With
    
    ' Define a temporary path to save the report
    tempFilePath = ThisWorkbook.Path & "\TempReport.xlsx"
    
    ' Save and close the report workbook
    Application.DisplayAlerts = False
    reportWb.SaveAs tempFilePath
    reportWb.Close SaveChanges:=False
    Application.DisplayAlerts = True
    
    ' --- 2. CREATE THE OUTLOOK EMAIL --- 
    ' Get or create an instance of Outlook
    On Error Resume Next
    Set outlookApp = GetObject(, "Outlook.Application")
    If Err.Number <> 0 Then
        Set outlookApp = CreateObject("Outlook.Application")
    End If
    On Error GoTo 0
    
    ' Create a new email item
    ' olMailItem = 0
    Set mailItem = outlookApp.CreateItem(0)
    
    ' --- 3. CONFIGURE THE EMAIL --- 
    With mailItem
        .To = "recipient@example.com" ' Change this!
        .CC = "manager@example.com"   ' Optional
        .Subject = "Automated Report: " & Format(Date, "yyyy-mm-dd")
        
        .Body = "Hello," & vbCrLf & vbCrLf & _
                "Please find the attached report for your review." & vbCrLf & vbCrLf & _
                "Best regards," & vbCrLf & _
                "Automated Excel System"
        
        ' Add the report as an attachment
        .Attachments.Add tempFilePath
        
        ' .Display will show the email to the user
        .Display
        
        ' --- IMPORTANT --- 
        ' Use .Send to send the email automatically without user review.
        ' Be very careful with this!
        ' .Send
    End With
    
    ' --- 4. CLEAN UP --- 
    ' Delete the temporary file
    Kill tempFilePath
    
    ' Release the object variables
    Set mailItem = Nothing
    Set outlookApp = Nothing
    
    MsgBox "Email has been created and is ready to send."
End Sub
```

### Explanation

1.  **Create Report:** We first create and save a separate workbook file. This is what we will attach to the email.
2.  **Create Outlook Instance:** Just like with Word, we use `GetObject` or `CreateObject` to get a handle on the Outlook application.
3.  **Create Mail Item:** `outlookApp.CreateItem(0)` creates a new email. The `0` comes from the Outlook constant `olMailItem`. When using late binding, we must use the numeric value of constants.
4.  **Configure Email:** We use a `With` block to easily set the `.To`, `.Subject`, `.Body`, and add the attachment with `.Attachments.Add`.
5.  **Display vs. Send:** `.Display` is the safe option. It opens the email draft in Outlook, allowing the user to check it before clicking Send manually. `.Send` will send the email immediately in the background. **Always develop and test with `.Display` first.**
6.  **Cleanup:** We use `Kill` to delete the temporary report file and set our object variables to `Nothing` to release them from memory.
