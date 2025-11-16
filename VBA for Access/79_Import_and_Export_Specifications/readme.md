# 79: Import and Export Specifications

When you import or export a text file (`.csv`, `.txt`) or a spreadsheet, Access gives you the option to save the steps you took as a **specification**. 

Saving an import/export specification is extremely useful because it stores all the details about the operation:
-   The file format (delimited, fixed-width).
-   The delimiter (comma, tab, etc.).
-   Whether the first row contains field names.
-   The data types for each column.
-   For fixed-width files, the exact width of each column.

Once you have a saved specification, you can then call it from your VBA code to perform the same import or export operation repeatedly in a reliable and consistent way.

## Creating a Specification

1.  Go to the `External Data` tab on the ribbon.
2.  Choose `New Data Source > From File` and select `Text File` or `Excel`.
3.  Walk through the import or export wizard. On the **final step** of the wizard, there will be a button labeled **`Advanced...`** and a checkbox that says **`Save import steps`** or **`Save export steps`**.
4.  Click the checkbox.
5.  Give the specification a name (e.g., `ImportDailySalesSpec`).
6.  Click `Save Import` or `Save Export`.

The specification is now saved within the database.

## Using a Specification in VBA

You use the `DoCmd.TransferText` (for text files) or `DoCmd.TransferSpreadsheet` (for Excel files) methods and provide the name of your saved specification.

### Example 1: Running a Saved Text Import

This code will import a CSV file into a table named `tblTempSales` using a saved specification.

```vba
Sub RunSavedImport()
    Dim importFile As String
    importFile = "C:\Data\DailySales.csv"
    
    Dim specName As String
    specName = "ImportDailySalesSpec"
    
    If Dir(importFile) = "" Then
        MsgBox "Import file not found!", vbCritical
        Exit Sub
    End If
    
    On Error GoTo ErrorHandler
    
    ' Run the import using the saved specification name
    DoCmd.TransferText TransferType:=acImportDelim, _
                       SpecificationName:=specName, _
                       TableName:="tblTempSales", _
                       FileName:=importFile, _
                       HasFieldNames:=False ' The spec handles this, but it's a required arg
                       
    MsgBox "Import completed successfully."
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred during the import: " & Err.Description, vbCritical
End Sub
```

### Example 2: Running a Saved Excel Export

This code exports the data from a query named `qryFinalReport` to an Excel file using a specification.

```vba
Sub RunSavedExport()
    Dim exportFile As String
    exportFile = CurrentProject.Path & "\MonthlyReport.xlsx"
    
    Dim specName As String
    specName = "ExportMonthlyReportSpec"
    
    On Error GoTo ErrorHandler
    
    DoCmd.TransferSpreadsheet TransferType:=acExport, _
                              SpreadsheetType:=acSpreadsheetTypeExcel12Xml, _
                              TableName:="qryFinalReport", _
                              FileName:=exportFile, _
                              HasFieldNames:=True
                              
    ' Note: TransferSpreadsheet does not use a specification name argument.
    ' The specification is implicitly used if it was created for the object
    ' being exported. For more control, you can use the Import/Export Task object model.
    
    MsgBox "Export to Excel completed successfully."
    Exit Sub

ErrorHandler:
    MsgBox "An error occurred during the export: " & Err.Description, vbCritical
End Sub
```

Using saved specifications is the most robust way to automate routine import/export tasks, as it ensures that the data is always processed in the exact same way, avoiding errors from incorrect data types or file layouts.
