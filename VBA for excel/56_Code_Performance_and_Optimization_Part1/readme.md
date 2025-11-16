# 56: Code Performance & Optimization (Part 1)

When your macros are slow, it's often not because VBA is inherently slow, but because the code is interacting with the Excel application inefficiently. The single biggest source of slowdowns is repeated interaction with the worksheet (reading, writing, formatting cells).

This topic covers the "big three" settings you should use in almost any macro that modifies the worksheet.

## The Optimization Template

It's a best practice to create a standard template for your macros that turns these settings off at the beginning and, crucially, ensures they are turned back on at the end, even if an error occurs.

```vba
Public Sub MyOptimizedMacro()
    ' --- 1. Store current Excel settings ---
    Dim calcState As XlCalculation
    Dim eventState As Boolean
    Dim screenState As Boolean
    
    calcState = Application.Calculation
    eventState = Application.EnableEvents
    screenState = Application.ScreenUpdating
    
    ' --- 2. Turn settings OFF for performance ---
    Application.Calculation = xlCalculationManual
    Application.EnableEvents = False
    Application.ScreenUpdating = False
    
    ' --- 3. Add an error handler to ensure settings are restored ---
    On Error GoTo Cleanup
    
    ' **************************************************
    ' ***                                            ***
    ' ***          YOUR MAIN CODE GOES HERE          ***
    ' ***                                            ***
    ' **************************************************
    
Cleanup:
    ' --- 4. Restore original Excel settings ---
    Application.Calculation = calcState
    Application.EnableEvents = eventState
    Application.ScreenUpdating = screenState
    
    ' Optional: Report any error that occurred
    If Err.Number <> 0 Then
        MsgBox "An error occurred: " & Err.Description, vbCritical, "Error"
    End If
End Sub
```

## The "Big Three" Settings Explained

### 1. `Application.ScreenUpdating = False`

-   **What it does:** This stops Excel from redrawing the screen every time your macro makes a change. If your code is looping through 10,000 cells and changing their color, Excel tries to repaint the window 10,000 times. This is extremely slow.
-   **Impact:** This is often the **single most effective** optimization you can make. The performance gain is huge.

### 2. `Application.Calculation = xlCalculationManual`

-   **What it does:** This stops Excel from automatically recalculating the entire workbook every time you change a cell that might affect a formula. If you are writing thousands of values to cells, you are triggering thousands of recalculations.
-   **Impact:** Very significant, especially in workbooks with many complex formulas.
-   **Important:** If your code *needs* a calculated value part-way through, you can manually trigger a recalculation of a specific range (`myRange.Calculate`) or the entire workbook (`Application.Calculate`) before turning automatic calculation back on at the end.

### 3. `Application.EnableEvents = False`

-   **What it does:** This prevents event-handler code (like `Worksheet_Change` or `Workbook_Open`) from running. If you have a `Worksheet_Change` event that does something complex, and your main macro is changing thousands of cells, you are unintentionally running that event code thousands of times.
-   **Impact:** Can be dramatic if your workbook has event code. It also prevents infinite loops, where your `Worksheet_Change` code makes a change, which in turn re-triggers the `Worksheet_Change` event.

By using this standard template, you ensure your code runs as fast as possible and that Excel is always returned to a usable state for the user, even if your code hits an error.
