# 69: Working with Scenarios

Excel's **Scenario Manager** is a tool that allows you to save and compare different sets of input values for a model. Each set of input values is called a "scenario." This is useful for "what-if" analysis.

VBA provides full control over the Scenario Manager, allowing you to create, delete, and show scenarios programmatically.

## The Scenario Manager Objects

-   `Worksheet.Scenarios`: The collection of all scenarios on a worksheet.
-   `Scenario`: A single scenario object.

## Example Setup

Let's create a simple profit projection model on a worksheet named "Model".

-   Cell **B1**: `Units Sold` (Input Cell)
-   Cell **B2**: `Price per Unit` (Input Cell)
-   Cell **B3**: `Cost per Unit` (Input Cell)
-   Cell **B4**: `Revenue` (Formula: `=B1*B2`)
-   Cell **B5**: `Total Cost` (Formula: `=B1*B3`)
-   Cell **B6**: `Profit` (Formula: `=B4-B5`) (Result Cell)

Our scenarios will change the input cells (B1, B2, B3) to see the effect on the result cell (B6).

## Creating Scenarios with VBA

This code will add three scenarios: "Best Case", "Worst Case", and "Most Likely".

```vba
Sub CreateScenarios()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model")
    
    ' It's good practice to delete old scenarios before creating new ones
    On Error Resume Next ' In case there are no scenarios to delete
    ws.Scenarios.Delete
    On Error GoTo 0
    
    ' --- Add "Best Case" Scenario ---
    ws.Scenarios.Add Name:="Best Case", _
                     ChangingCells:=ws.Range("B1:B3"), _
                     Values:=Array(1500, 55, 20), _
                     Comment:="High sales, high price, low cost."
                     
    ' --- Add "Worst Case" Scenario ---
    ws.Scenarios.Add Name:="Worst Case", _
                     ChangingCells:=ws.Range("B1:B3"), _
                     Values:=Array(800, 45, 28), _
                     Comment:="Low sales, low price, high cost."

    ' --- Add "Most Likely" Scenario ---
    ws.Scenarios.Add Name:="Most Likely", _
                     ChangingCells:=ws.Range("B1:B3"), _
                     Values:=Array(1200, 50, 25), _
                     Comment:="Standard business forecast."
                     
    MsgBox "Three scenarios have been created."
End Sub
```

### Explanation of `.Add`

-   `Name`: The name of the scenario.
-   `ChangingCells`: The range containing the input cells that will be changed.
-   `Values`: An array of the values that will be placed in the `ChangingCells`. The order must match the order of the cells in the range.

## Showing a Scenario

To see the effect of a scenario, you use its `.Show` method.

```vba
Sub ShowScenarioByName()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model")
    
    On Error Resume Next
    ws.Scenarios("Best Case").Show
    If Err.Number <> 0 Then
        MsgBox "The scenario 'Best Case' was not found."
    End If
    On Error GoTo 0
End Sub
```
When you run this, the values in cells B1, B2, and B3 will change to `1500`, `55`, and `20`, and the formula cells will update accordingly.

## Creating a Scenario Summary Report

The most powerful feature of the Scenario Manager is its ability to create a summary report that neatly compares the results of all scenarios.

```vba
Sub CreateSummaryReport()
    Dim ws As Worksheet
    Set ws = ThisWorkbook.Sheets("Model")
    
    ' Create a summary report showing the effect on the Profit cell (B6)
    ws.Scenarios.CreateSummary ResultCells:=ws.Range("B6")
    
    MsgBox "A Scenario Summary report has been created on a new sheet."
End Sub
```
This single line of code will generate a brand new, professionally formatted worksheet that shows the input values for each scenario and what the resulting profit would be, allowing for easy comparison.
