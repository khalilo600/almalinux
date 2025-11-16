# 36: Report Calculations and Summaries

Reports are not just for displaying data; they are excellent for performing calculations and showing summaries like totals, averages, and counts.

This can be done through **calculated controls** in the report's design or programmatically using VBA in the report's events.

## Using Calculated Controls

This is the simplest method and requires no code. You can place a textbox on the report and set its `Control Source` to an expression.

**Examples:**

-   **Line Item Total:** In the Detail section, a textbox with `Control Source` = `=[Quantity]*[UnitPrice]` will calculate the total for each record.

-   **Group Subtotal:** In a *Group Footer* section, a textbox with `Control Source` = `=Sum([LineItemTotal])` will calculate the sum of all the line item totals for that specific group.

-   **Report Grand Total:** In the *Report Footer* section, a textbox with `Control Source` = `=Sum([LineItemTotal])` will calculate the grand total for the entire report.

-   **Other Aggregates:** You can use `Avg()`, `Count()`, `Min()`, `Max()` in the same way.

## Running Sums

A common requirement is a "running total" that accumulates down the page. This is easily done using the `Running Sum` property of a textbox.

1.  Place a textbox in the Detail section with `Control Source` = `[SaleAmount]`.
2.  In the Property Sheet, find the **`Running Sum`** property.
3.  Set it to:
    -   **`Over Group`**: The total will accumulate within each group and reset for the next group.
    -   **`Over All`**: The total will accumulate for the entire report.

## Performing Calculations in VBA

For more complex calculations that can't be expressed in a simple control source, you can use the `Format` or `Print` events of a report section.

-   **`Format` Event:** Fires just before Access formats the section. Use this to affect layout and visibility.
-   **`Print` Event:** Fires just before the section is actually printed. This is the better event for performing calculations, as all the data for the section is guaranteed to be available.

### Example: Calculating a Commission in the `Print` Event

Let's say a commission calculation is too complex for a single expression. We can use a VBA function.

**Setup:**
-   A report with a `SalesAmount` textbox in the Detail section.
-   An unbound textbox named `txtCommission` in the Detail section.

**VBA Code:**
```vba
' In the report's code module

' Declare a module-level variable to hold the grand total
Private m_GrandTotalCommission As Currency

' Initialize the variable in the Report Header's Format event
Private Sub Report_Header_Format(Cancel As Integer, FormatCount As Integer)
    m_GrandTotalCommission = 0
End Sub

' The main calculation happens in the Detail section's Print event
Private Sub Detail_Print(Cancel As Integer, PrintCount As Integer)
    Dim commission As Currency
    
    ' Call a custom function to perform the complex calculation
    commission = CalculateCommission(Me.SalesAmount.Value)
    
    ' Assign the result to the unbound textbox
    Me.txtCommission.Value = commission
    
    ' Add the value to our running total
    m_GrandTotalCommission = m_GrandTotalCommission + commission
End Sub

' In the Report Footer, display the grand total
Private Sub Report_Footer_Format(Cancel As Integer, FormatCount As Integer)
    Me.txtGrandTotalCommission.Value = m_GrandTotalCommission
End Sub

' A separate function (could be in a standard module)
Public Function CalculateCommission(ByVal saleAmt As Currency) As Currency
    ' ... complex business logic here ...
    If saleAmt > 1000 Then
        CalculateCommission = saleAmt * 0.15
    Else
        CalculateCommission = saleAmt * 0.1
    End If
End Function
```
This approach provides maximum flexibility. You can declare module-level variables to hold running totals and perform any calculation you need as Access processes each record in the report.
