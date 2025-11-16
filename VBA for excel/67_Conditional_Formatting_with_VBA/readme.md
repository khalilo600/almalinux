# 67: Conditional Formatting with VBA

Conditional Formatting allows you to dynamically change a cell's format (like its color or font) based on its value or the value of another cell. While it's easy to set up manually, you can also create and manage conditional formatting rules entirely with VBA.

This is useful for applying complex or dynamic rules as part of an automated report generation process.

## The `FormatConditions` Collection

All conditional formatting rules for a range are stored in its `FormatConditions` collection.

-   To add a new rule, you use the `.Add` or `.AddColorScale`, `.AddDatabar`, `.AddIconSetCondition` methods.
-   To delete existing rules, you use `.Delete`.

It's almost always a best practice to delete existing rules on a range before applying new ones to prevent multiple, conflicting rules from building up.

## Example 1: Highlighting Cells Based on Value

This example will highlight any cell in a range that contains a value greater than 50.

```vba
Sub HighlightCellsByValue()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    
    Dim targetRange As Range
    Set targetRange = ws.Range("A1:D10")
    
    ' Create some sample data
    targetRange.Formula = "=RANDBETWEEN(1, 100)"
    targetRange.Value = targetRange.Value
    
    ' --- Apply the Conditional Formatting ---
    
    ' 1. Delete any existing rules on this range
    targetRange.FormatConditions.Delete
    
    ' 2. Add a new rule
    ' .Add(Type, [Operator], [Formula1], [Formula2])
    Dim cf As FormatCondition
    Set cf = targetRange.FormatConditions.Add( _
        Type:=xlCellValue, _
        Operator:=xlGreater, _
        Formula1:="=50")
        
    ' 3. Define the format for the rule
    With cf.Interior
        .PatternColorIndex = xlAutomatic
        .Color = RGB(255, 199, 206) ' Light red
    End With
    With cf.Font
        .Color = RGB(156, 0, 6) ' Dark red
    End With
End Sub
```

## Example 2: Using a Formula-Based Rule

Formula-based rules are the most powerful. The formula must return `True` for the format to be applied. The formula should be written as if it were for the top-left cell of the range, and Excel will adjust it for the other cells.

This example highlights the entire row if the value in column C is "Shipped".

```vba
Sub HighlightRowByFormula()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets(1)
    ws.Cells.Clear
    
    ' Create sample data
    ws.Range("A1:C5").Value = Array( _
        Array("ID", "Product", "Status"), _
        Array(1, "A", "Pending"), _
        Array(2, "B", "Shipped"), _
        Array(3, "C", "Shipped"), _
        Array(4, "D", "Pending"))
        
    Dim targetRange As Range
    Set targetRange = ws.Range("A2:C5")
    
    targetRange.FormatConditions.Delete
    
    ' Add a rule based on a formula
    ' The formula must use relative/absolute references correctly.
    ' We use $C2 so the column is fixed but the row adjusts.
    Dim cf As FormatCondition
    Set cf = targetRange.FormatConditions.Add( _
        Type:=xlExpression, _
        Formula1:="=$C2=\"Shipped\"")
        
    ' Set the format
    With cf.Interior
        .Color = RGB(204, 255, 204) ' Light green
    End With
End Sub
```

