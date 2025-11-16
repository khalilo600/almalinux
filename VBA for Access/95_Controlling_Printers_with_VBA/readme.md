# 95: Controlling Printers with VBA

You can programmatically control printer settings from VBA. This is useful if you need to switch to a specific printer (e.g., a PDF printer or a label printer) before printing a report, and then switch back to the user's original default printer afterwards.

This is managed through the `Application.Printers` collection and the `Application.Printer` object.

## The `Printers` Collection and `Printer` Object

-   **`Application.Printers`**: A collection of all the printers installed on the user's computer.
-   **`Application.Printer`**: The currently active printer for Access. Changing this object changes the printer that will be used for printing operations.

## Example 1: Listing All Available Printers

This code loops through the `Printers` collection and prints the name and port of each installed printer to the Immediate Window.

```vba
Sub ListAllPrinters()
    Dim prt As Printer
    
    Debug.Print "--- INSTALLED PRINTERS ---"
    
    If Application.Printers.Count = 0 Then
        Debug.Print "No printers are installed."
    Else
        For Each prt In Application.Printers
            Debug.Print "Device Name: " & prt.DeviceName
            Debug.Print "Port: " & prt.Port
            Debug.Print "-------------------------"
        Next prt
    End If
End Sub
```

## Example 2: Temporarily Changing the Active Printer

This is the most common use case. The code saves the user's current default printer, switches to a different printer to print a specific report, and then restores the original printer.

```vba
Sub PrintToSpecificPrinter()
    Dim originalPrinter As Printer
    Dim targetPrinter As Printer
    
    On Error GoTo ErrorHandler
    
    ' --- 1. Save the current default printer ---
    Set originalPrinter = Application.Printer
    Debug.Print "Original default printer was: " & originalPrinter.DeviceName
    
    ' --- 2. Find and set the new printer ---
    ' Find the desired printer in the collection. We will use the built-in PDF printer.
    Set targetPrinter = Application.Printers("Microsoft Print to PDF")
    
    ' Set the application's active printer to our target
    Set Application.Printer = targetPrinter
    Debug.Print "Temporarily set printer to: " & Application.Printer.DeviceName
    
    ' --- 3. Print the report ---
    ' This will now go to the PDF printer instead of the user's default
    DoCmd.OpenReport "rptInvoice", acViewNormal, WhereCondition:="[InvoiceID]=101"
    
    MsgBox "Report has been sent to the PDF printer."

CleanUp:
    ' --- 4. CRITICAL: Restore the original printer ---
    If Not originalPrinter Is Nothing Then
        Set Application.Printer = originalPrinter
        Debug.Print "Restored default printer to: " & Application.Printer.DeviceName
    End If
    Set originalPrinter = Nothing
    Set targetPrinter = Nothing
    Exit Sub

ErrorHandler:
    If Err.Number = 91 Then ' Object variable not set - printer not found
        MsgBox "The specified printer could not be found.", vbCritical, "Printer Error"
    Else
        MsgBox "An unexpected error occurred: " & Err.Description, vbCritical
    End If
    Resume CleanUp
End Sub
```

### How It Works

1.  **Save Original:** We store the current `Application.Printer` object in a variable (`originalPrinter`).
2.  **Find Target:** We loop through or directly access the `Application.Printers` collection to find the printer we want to use.
3.  **Set New Printer:** We set `Application.Printer = targetPrinter`. This changes the active printer for Access.
4.  **Print:** We run our `DoCmd.OpenReport` command.
5.  **Restore:** In the `CleanUp` block (which is always executed, even on error), we set `Application.Printer` back to our saved `originalPrinter` object. This step is essential to avoid frustrating the user by permanently changing their default printer settings.
