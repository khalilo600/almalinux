# 70: Automating Goal Seek and Solver

Excel provides powerful tools for performing "reverse" calculations. Instead of calculating a result from inputs, you can use **Goal Seek** to find the input needed to achieve a desired result. For more complex problems, you can use the **Solver** add-in.

VBA can automate both of these tools.

## Automating Goal Seek

Goal Seek is a method of the `Range` object. It adjusts one input cell to make another cell (containing a formula) reach a specific value.

**Syntax:** `formulaCell.GoalSeek(Goal, ChangingCell)`

### Example

Let's use the same profit model from the Scenarios topic:
-   Cell **B1**: `Units Sold` (Input Cell)
-   Cell **B2**: `Price per Unit` (Value: 50)
-   Cell **B3**: `Cost per Unit` (Value: 25)
-   Cell **B6**: `Profit` (Formula: `=(B1*B2)-(B1*B3)`)

**Question:** How many units do we need to sell to achieve a profit of $50,000?

```vba
Sub RunGoalSeek()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model")
    
    Dim formulaCell As Range
    Dim changingCell As Range
    
    Set formulaCell = ws.Range("B6") ' The cell with the formula (Profit)
    Set changingCell = ws.Range("B1") ' The cell to change (Units Sold)
    
    Dim desiredProfit As Double
    desiredProfit = 50000
    
    ' --- Run Goal Seek ---
    Dim success As Boolean
    success = formulaCell.GoalSeek(Goal:=desiredProfit, ChangingCell:=changingCell)
    
    If success Then
        MsgBox "Goal Seek found a solution:" & vbCrLf & vbCrLf & _
               "To make a profit of " & Format(desiredProfit, "$#,##0") & ", " & _
               "you must sell " & Format(changingCell.Value, "#,##0") & " units."
    Else
        MsgBox "Goal Seek could not find a solution."
    End If
End Sub
```

## Automating the Solver Add-In

The Solver is much more powerful than Goal Seek. It can change multiple input cells and work with constraints.

**Important:** The Solver is an add-in. Before you can automate it, you must ensure it is enabled and you have set a reference to it in the VBE.
1.  **Enable Add-In:** Go to `File > Options > Add-ins`. Select "Excel Add-ins" and click `Go`. Check the box for `Solver Add-in`.
2.  **Set VBE Reference:** In the VBE, go to `Tools > References...`. Check the box for `Solver`.

### Solver Functions

-   `SolverReset`: Clears all previous Solver settings.
-   `SolverOk`: Defines the objective cell, the target value, and the changing cells.
-   `SolverAdd`: Adds constraints to the problem.
-   `SolverSolve`: Runs the Solver. The `UserFinish` argument can be set to `True` to show the final dialog or `False` to accept the solution automatically.

### Example

Using the same model, let's ask a more complex question:
*Maximize profit (B6) by changing Units Sold (B1) and Price (B2), subject to the constraints that Units Sold must be <= 2000 and Price must be between $40 and $60.*

```vba
Sub RunSolver()
    ' Requires reference to the Solver library
    
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model")
    
    ' 1. Reset Solver to clear any old settings
    SolverReset
    
    ' 2. Define the problem
    ' Set the objective: Maximize cell B6
    ' MaxMinVal:=1 means Maximize. 2=Minimize, 3=Set to specific value.
    SolverOk SetCell:=ws.Range("B6"), _
             MaxMinVal:=1, _
             ByChange:=ws.Range("B1:B2"), _
             Engine:=1 ' 1 = GRG Nonlinear (standard)
             
    ' 3. Add constraints
    ' Constraint 1: Units Sold (B1) <= 2000
    SolverAdd CellRef:=ws.Range("B1"), Relation:=1, FormulaText:="2000" ' 1 = <= 
    
    ' Constraint 2: Price (B2) <= 60
    SolverAdd CellRef:=ws.Range("B2"), Relation:=1, FormulaText:="60"
    
    ' Constraint 3: Price (B2) >= 40
    SolverAdd CellRef:=ws.Range("B2"), Relation:=3, FormulaText:="40" ' 3 = >= 
    
    ' 4. Solve the problem
    ' UserFinish:=True shows the final Solver dialog to the user.
    ' Set to False to automatically keep the solution.
    Dim result As Integer
    result = SolverSolve(UserFinish:=True)
    
    ' Check the result code
    If result = 0 Or result = 1 Or result = 2 Then
        MsgBox "Solver found a solution."
    Else
        MsgBox "Solver could not find a solution. Result code: " & result
    End If
End Sub
```
