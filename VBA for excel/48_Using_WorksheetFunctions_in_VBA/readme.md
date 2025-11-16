# 48: Using WorksheetFunctions in VBA

You can use most of Excel's built-in worksheet functions (like `VLOOKUP`, `SUMIF`, `MATCH`, etc.) directly in your VBA code. This is often much simpler and faster than writing the logic from scratch in VBA.

You access these functions through the `WorksheetFunction` property of the `Application` object.

## Syntax

`Application.WorksheetFunction.FunctionName(argument1, argument2, ...)`

## Example 1: Using `Sum` and `Average`

This is a straightforward use case where you can perform a calculation on a range.

```vba
Sub UseMathFunctions()
    Dim dataRange As Range
    Set dataRange = ThisWorkbook.Sheets(1).Range("A1:A100")
    
    ' Fill the range with some random numbers for the example
    dataRange.Formula = "=RANDBETWEEN(1, 1000)"
    dataRange.Value = dataRange.Value ' Convert formulas to values
    
    Dim total As Double
    Dim avg As Double
    
    ' Use the Sum function
    total = Application.WorksheetFunction.Sum(dataRange)
    
    ' Use the Average function
    avg = Application.WorksheetFunction.Average(dataRange)
    
    MsgBox "Total: " & total & vbCrLf & "Average: " & avg
End Sub
```

## Example 2: Using `VLookup`

Using lookup functions is very common. You can look up a value without ever putting a formula in a cell.

```vba
Sub UseVLookupInVBA()
    Dim lookupValue As String
    Dim lookupRange As Range
    Dim result As String
    
    ' Setup: Create some sample data
    With ThisWorkbook.Sheets(1)
        .Range("C1:D4").Value = Array(Array("ID", "Name"), _
                                     Array(101, "Alice"), _
                                     Array(102, "Bob"), _
                                     Array(103, "Charlie"))
    End With
    
    lookupValue = 102
    Set lookupRange = ThisWorkbook.Sheets(1).Range("C1:D4")
    
    On Error Resume Next ' IMPORTANT for lookups that might fail
    result = Application.WorksheetFunction.VLookup(lookupValue, lookupRange, 2, False)
    On Error GoTo 0
    
    If result = "" Then
        MsgBox "Employee ID " & lookupValue & " not found."
    Else
        MsgBox "The name for ID " & lookupValue & " is " & result & "."
    End If
End Sub
```

## `Application.WorksheetFunction` vs. `Application`

There is a subtle but very important difference between these two methods when a function can cause an error (like `VLOOKUP` not finding a value).

-   **`Application.WorksheetFunction.VLookup(...)`**
    -   If the lookup is successful, it returns the value.
    -   If the lookup fails, it generates a **VBA run-time error** (error 1004). You **must** use an `On Error Resume Next` statement to handle this error, as shown in the example above.

-   **`Application.VLookup(...)`** (without `WorksheetFunction`)
    -   If the lookup is successful, it returns the value.
    -   If the lookup fails, it does **not** cause a VBA error. Instead, it returns an **error value** (e.g., `Error 2042`, which is the value for `#N/A`) into the `Variant` variable.
    -   You can then use VBA's `IsError()` function to check if the call failed.

### Example with `Application.VLookup` (Safer)

```vba
Sub UseAppVLookup()
    Dim lookupValue As String
    Dim lookupRange As Range
    Dim result As Variant ' Must be Variant to hold a potential error value
    
    lookupValue = 999 ' A value that doesn't exist
    Set lookupRange = ThisWorkbook.Sheets(1).Range("C1:D4")
    
    ' This will NOT cause a VBA error if the value is not found
    result = Application.VLookup(lookupValue, lookupRange, 2, False)
    
    ' Check if the result is an error
    If IsError(result) Then
        MsgBox "Employee ID " & lookupValue & " not found."
    Else
        MsgBox "The name for ID " & lookupValue & " is " & result & "."
    End If
End Sub
```

**Best Practice:** For functions that can fail (like `VLOOKUP`, `MATCH`), using `Application.FunctionName` and checking the result with `IsError` is often cleaner and safer than setting up an `On Error Resume Next` block.
