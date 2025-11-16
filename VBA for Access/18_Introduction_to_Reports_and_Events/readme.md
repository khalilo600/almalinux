# 18: Introduction to Reports and Events

Reports in Access are designed for formatting, calculating, and printing or saving data. While they are not interactive in the same way as forms, they still have a rich event model that you can use to dynamically control their appearance and content.

Most report VBA code is written in the event procedures of the report itself or the sections and controls within it.

## Report Sections

A typical report has several sections:
-   **Report Header/Footer:** Appears once at the very beginning/end of the entire report.
-   **Page Header/Footer:** Appears at the top/bottom of every page.
-   **Group Header/Footer:** (Optional) Appears at the beginning/end of each group of records.
-   **Detail:** This is the main section. It prints once for every record in the report's source.

## Key Report Events

-   **`Open`**: Fires when the report is opened, but before its underlying query is run. You can use this event to prompt the user for parameters.
-   **`Close`**: Fires when the report is closed.
-   **`NoData`**: This is a very useful event. It fires only if the report's record source is empty. You can use it to cancel the report and show a friendly message to the user.

## The `Format` Event (The Most Important One)

-   **Fires on:** Report sections (e.g., `Detail_Format`, `GroupHeader0_Format`).
-   **When it fires:** Just before Access arranges the data in that section to be printed or previewed.
-   **What it's for:** This is your primary tool for **conditional formatting** in reports. You can use it to hide or show controls, change colors, or perform calculations that depend on the values in the current record.

### Example: Conditional Formatting in the `Detail_Format` Event

Let's say you have a sales report and you want to highlight any sale amount over $1000 in red.

**Setup:**
-   A report based on a sales table.
-   In the Detail section, you have a textbox named `txtSalesAmount`.

**VBA Code:**
```vba
' In the report's code module

Private Sub Detail_Format(Cancel As Integer, FormatCount As Integer)
    ' This event runs for every single record just before it's displayed.
    
    ' Check the value of the sales amount for the current record
    If Me.txtSalesAmount.Value > 1000 Then
        ' If it's > 1000, make the text red and bold
        Me.txtSalesAmount.ForeColor = vbRed
        Me.txtSalesAmount.FontBold = True
    Else
        ' IMPORTANT: You must always have an Else condition
        ' to reset the formatting for other records.
        Me.txtSalesAmount.ForeColor = vbBlack
        Me.txtSalesAmount.FontBold = False
    End If
End Sub
```
**Why the `Else` is crucial:** Reports reuse the formatting from the previous record. If you don't explicitly reset the format in the `Else` block, every record after the first one that was turned red would also appear red, regardless of its value.

## Example: Handling an Empty Report

This code prevents a blank report from being shown to the user.

```vba
' In the report's code module

Private Sub Report_NoData(Cancel As Integer)
    MsgBox "There are no records that match your criteria. The report will not be opened.", _
           vbInformation, "No Data Found"
           
    ' Cancel = True stops the report from opening
    Cancel = True
End Sub
```
By using these events, you can turn a static report into a dynamic and intelligent document.
