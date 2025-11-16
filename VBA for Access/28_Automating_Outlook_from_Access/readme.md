# 28: Automating Outlook from Access

Automating Microsoft Outlook is a very common requirement for Access applications. You can programmatically create and send emails, optionally attaching reports or data, to notify users or distribute information.

We will use **Late Binding** to create the Outlook objects, which makes the application more robust if users have different versions of Office installed.

## The Process

1.  Get or create an instance of the Outlook application.
2.  Create a new `MailItem` object.
3.  Set the properties of the email (To, CC, Subject, Body, Attachments).
4.  Either `.Display` the email for the user to review and send manually, or use `.Send` to send it automatically.

## Example: Emailing a Report as a PDF

This example will first generate a PDF of a specific invoice report and then create an email with that PDF as an attachment.

```vba
Sub EmailInvoiceReport()
    Dim outlookApp As Object
    Dim mailItem As Object
    Dim reportPath As String
    Dim invoiceID As Long
    
    invoiceID = 101 ' The invoice we want to send
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Generate the PDF Report ---
    reportPath = CurrentProject.Path & "\Invoice_" & invoiceID & ".pdf"
    
    ' Export the report as a PDF
    DoCmd.OpenReport "rptInvoice", acViewPreview, WhereCondition:="[InvoiceID]=" & invoiceID
    DoCmd.OutputTo acOutputReport, "rptInvoice", acFormatPDF, reportPath, False
    DoCmd.Close acReport, "rptInvoice"
    
    ' --- 2. Create the Outlook Application and Mail Item ---
    On Error Resume Next
    Set outlookApp = GetObject(, "Outlook.Application")
    If Err.Number <> 0 Then
        Set outlookApp = CreateObject("Outlook.Application")
    End If
    On Error GoTo ErrorHandler
    
    ' Create a new email (olMailItem = 0)
    Set mailItem = outlookApp.CreateItem(0)
    
    ' --- 3. Configure the Email ---
    With mailItem
        .To = "customer@example.com" ' You could look this up from a customer table
        .Subject = "Your Invoice: " & invoiceID
        .Body = "Dear Customer," & vbCrLf & vbCrLf & _
                "Please find your invoice attached." & vbCrLf & vbCrLf & _
                "Thank you for your business!"
        
        ' Add the PDF we just created as an attachment
        .Attachments.Add reportPath
        
        ' Use .Display to show the email to the user before sending
        .Display
        
        ' WARNING: Use .Send to send the email automatically without review.
        ' Be very careful with this!
        ' .Send
    End With
    
    ' --- 4. Clean Up ---
    ' Delete the temporary PDF file
    Kill reportPath
    
    MsgBox "Email has been created and is ready for you to send.", vbInformation

CleanUp:
    Set mailItem = Nothing
    Set outlookApp = Nothing
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred: " & Err.Description, vbCritical
    Resume CleanUp
End Sub
```

### Explanation

1.  **Generate PDF:** We first use `DoCmd.OutputTo` to create the PDF file we want to attach. We save it to a known location.
2.  **Get Outlook:** We use the standard `GetObject`/`CreateObject` pattern to get an instance of the Outlook application.
3.  **Create `MailItem`:** `outlookApp.CreateItem(0)` creates a new email object. The `0` is the value of the `olMailItem` constant, which we must use with late binding.
4.  **Set Properties:** We populate the `.To`, `.Subject`, and `.Body` fields.
5.  **`.Attachments.Add`**: This method adds our newly created PDF to the email.
6.  **`.Display` vs. `.Send`**: `.Display` is the safe method for development and for most applications, as it gives the user final control. `.Send` is powerful for fully automated notifications but should be used with care.
7.  **`Kill`**: We delete the temporary PDF file after it has been attached to the email.
