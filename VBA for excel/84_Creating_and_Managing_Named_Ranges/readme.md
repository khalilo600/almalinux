# 84: Creating and Managing Named Ranges

A **Named Range** is a human-readable name given to a cell or a range of cells. Using named ranges makes your formulas and your VBA code much easier to read and maintain.

Instead of referring to `Sheets("Data").Range("C2:C50")`, you can refer to it by a simple name like `SalesData`.

## The `Names` Collection

You can manage named ranges through the `ThisWorkbook.Names` or `Worksheet.Names` collection.

-   `ThisWorkbook.Names`: A name with workbook scope can be referred to from any sheet (e.g., `=SUM(SalesData)`).
-   `Worksheet.Names`: A name with worksheet scope can only be referred to from within that sheet. You must include the sheet name to use it elsewhere (e.g., `=SUM(Sheet1!LocalName)`).

## Adding a Named Range

You use the `.Add` method to create a new named range.

**Syntax:** `object.Names.Add(Name, RefersTo)`

-   `Name`: The string for the name (e.g., "SalesData").
-   `RefersTo`: A string that defines what the name refers to. It must start with an `=` sign, just like a formula (e.g., `"=Sheet1!$A$1:$A$10"`).

### Example

```vba
Sub CreateNamedRanges()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Sheet1")
    
    ' --- Create a Workbook-level Named Range ---
    On Error Resume Next ' In case the name already exists
    ThisWorkbook.Names.Add Name:="TaxRate", _
                           RefersTo:="=0.075"
    On Error GoTo 0
    ' If it exists, you can just change what it refers to:
    ThisWorkbook.Names("TaxRate").RefersTo = "=0.075"
    
    
    ' --- Create a Worksheet-level Named Range ---
    Dim dataRange As Range
    Set dataRange = ws.Range("A1:A10")
    
    On Error Resume Next
    ws.Names.Add Name:="LocalData", _
                 RefersTo:="=" & dataRange.Address
    On Error GoTo 0
    ws.Names("LocalData").RefersTo = "=" & dataRange.Address
    
    MsgBox "Named ranges have been created."
End Sub
```

## Using Named Ranges in VBA

You can use the `Range` object to access a named range, just as you would for a cell address.

```vba
Sub UseNamedRanges()
    Dim taxRate As Double
    Dim dataRange As Range
    
    ' Get the value from the named range "TaxRate"
    taxRate = ThisWorkbook.Range("TaxRate").Value
    
    MsgBox "The current tax rate is: " & Format(taxRate, "0.00%")
    
    ' Get a reference to the range named "LocalData" on Sheet1
    Set dataRange = ThisWorkbook.Sheets("Sheet1").Range("LocalData")
    
    dataRange.Value = "Hello"
End Sub
```

## Deleting a Named Range

To delete a name, you call the `.Delete` method on the specific `Name` object.

```vba
Sub DeleteNamedRange()
    On Error Resume Next ' In case the name doesn't exist
    ThisWorkbook.Names("TaxRate").Delete
    On Error GoTo 0
    
    MsgBox "The 'TaxRate' named range has been deleted."
End Sub
```
