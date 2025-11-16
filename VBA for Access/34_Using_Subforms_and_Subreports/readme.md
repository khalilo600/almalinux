# 34: Using Subforms and Subreports

A **Subform** or **Subreport** is a control that you place on a main form/report to display data from another form or report. This is the standard way to create a **one-to-many** interface.

**Classic Example:**
-   A main form displays a single **Customer**.
-   A subform on that main form displays all the **Orders** for that customer.

## Linking the Main Form and Subform

The magic of the subform control is its ability to automatically link the records it displays to the current record on the main form. This is controlled by two properties of the subform *control*:

-   **`Link Master Fields`**: The name of the field on the **main form** that contains the primary key (e.g., `CustomerID`).
-   **`Link Child Fields`**: The name of the field on the **subform** that contains the corresponding foreign key (e.g., `CustomerID`).

When you set these properties, Access automatically filters the subform. As you navigate from one customer to another on the main form, the subform instantly updates to show only the orders for the currently selected customer.

Access is often smart enough to set these properties for you if you have already defined a relationship between the underlying tables.

## Referring to Subform Controls

As covered in Topic 05, the syntax for referring to subforms and their controls is a common point of confusion.

**From the Main Form's Code:**
Use the `.Form` property of the subform control.
`Me!MySubformControlName.Form!ControlOnSubform`

**From the Subform's Code:**
Use the `.Parent` property to refer to the main form.
`Me.Parent!ControlOnMainForm`

## Requerying a Subform

A very common task is to have an action on the main form that requires the subform to refresh its data. For example, after adding a new order on the main form, you want it to appear in the subform's list.

You do this by calling the `.Requery` method of the subform *control*.

```vba
' In the code for the MAIN form

Private Sub btnAddNewOrder_Click()
    ' ... code to add a new order record for the current customer ...
    MsgBox "New order has been added."
    
    ' Now, tell the subform control to refresh its data source
    ' to show the newly added order.
    Me.subOrders.Requery
End Sub
```

## Subreports

Subreports work on the exact same principle as subforms. You place a subreport control on a main report and link it using the `Link Master Fields` and `Link Child Fields` properties. This allows you to create complex, grouped reports, like an invoice that shows the main invoice details in the header and then lists all the line items in a subreport in the detail section.

### Example: Calculating a Subreport Total

You can perform calculations in a subreport and then display the result on the main report.

**1. In the Subreport:**
-   Create a textbox in the *Report Footer* of the subreport.
-   Set its `Control Source` to `=Sum([LineItemTotal])`.
-   Give this textbox a name, e.g., `txtSubreportTotal`.

**2. In the Main Report:**
-   Create a textbox where you want to display the total.
-   Set its `Control Source` using a full reference to the control on the subreport:
    `=[subInvoiceDetails].[Report]![txtSubreportTotal]`

This creates a live link, so the total on the main report will always reflect the calculated sum from the subreport.
