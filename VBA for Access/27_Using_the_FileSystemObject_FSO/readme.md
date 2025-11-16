# 27: Using the FileSystemObject (FSO)

The `FileSystemObject` (FSO) provides a powerful, object-oriented way to access and manipulate the computer's file system. It is part of the **Microsoft Scripting Runtime** library.

In Access, FSO is extremely useful for tasks like:
-   Checking if a file exists before trying to import it.
-   Creating a specific folder structure for exported reports or files.
-   Reading data from a configuration text file.
-   Cleaning up temporary files created by your application.

## Creating the FileSystemObject

It's best to use **Late Binding** to create the FSO, as this makes your application more portable and avoids issues with broken references.

```vba
Dim fso As Object
Set fso = CreateObject("Scripting.FileSystemObject")
```

## Common FSO Tasks in Access

### 1. Checking if a File Exists

This is a classic use case before running an import.

```vba
Sub CheckBeforeImport()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    
    Dim importFilePath As String
    importFilePath = "C:\Imports\DailySales.csv"
    
    If fso.FileExists(importFilePath) Then
        ' If the file exists, run the import specification
        DoCmd.TransferText acImportDelim, "DailySalesImportSpec", "tblTempSales", importFilePath, True
        MsgBox "Import complete."
    Else
        MsgBox "The import file was not found at: " & importFilePath, vbCritical, "File Not Found"
    End If
    
    Set fso = Nothing
End Sub
```

### 2. Creating a Folder for Exports

When you export a report as a PDF, you can use FSO to ensure the destination folder exists first.

```vba
Sub ExportReportToFolder()
    Dim fso As Object
    Set fso = CreateObject("Scripting.FileSystemObject")
    
    Dim exportFolder As String
    Dim reportPath As String
    
    ' Define the folder path
    exportFolder = CurrentProject.Path & "\Invoices"
    
    ' Create the folder if it doesn't already exist
    If Not fso.FolderExists(exportFolder) Then
        fso.CreateFolder exportFolder
        Debug.Print "Created folder: " & exportFolder
    End If
    
    ' Define the full path for the PDF file
    reportPath = exportFolder & "\Invoice_101.pdf"
    
    ' Export the report
    DoCmd.OpenReport "rptInvoice", acViewPreview, WhereCondition:="[InvoiceID]=101"
    DoCmd.OutputTo acOutputReport, "rptInvoice", acFormatPDF, reportPath
    DoCmd.Close acReport, "rptInvoice"
    
    MsgBox "Invoice has been saved to: " & reportPath
    
    Set fso = Nothing
End Sub
```

### 3. Reading a Configuration File

FSO provides an easy way to read the contents of a text file.

```vba
Sub ReadConfigFile()
    Dim fso As Object
    Dim ts As Object ' TextStream
    Dim configPath As String
    Dim connectionString As String
    
    Set fso = CreateObject("Scripting.FileSystemObject")
    configPath = CurrentProject.Path & "\config.txt"
    
    If fso.FileExists(configPath) Then
        ' Open the text file for reading (1 = ForReading)
        Set ts = fso.OpenTextFile(configPath, 1)
        
        ' Read the first line from the file
        connectionString = ts.ReadLine
        ts.Close
        
        Debug.Print "Connection string from config file: " & connectionString
    Else
        MsgBox "Config file not found!"
    End If
    
    Set fso = Nothing
End Sub
```

The FSO is a versatile tool that should be part of every Access developer's toolkit for interacting with the world outside the database.
