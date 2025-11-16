# 39: Using the Navigation Control

The **Navigation Control** was introduced in Access 2010 as a modern and powerful way to create the main menu and user interface for an application. It provides a polished, web-like experience with tabs or buttons that can switch between different forms and reports in a single, central location.

It is the modern replacement for the traditional "switchboard" form that was common in older Access applications.

## How it Works

1.  You add a `Navigation Control` to a main form (your "Navigation Form").
2.  You add **Navigation Buttons** to the control, giving each one a caption (e.g., "Customers", "Orders", "Reports").
3.  For each button, you set its **`Navigation Target Name`** property to the name of a form or report in your database.
4.  The Navigation Control contains a **Subform/Subreport control** that acts as a container. When a user clicks a navigation button, Access automatically loads the target form or report into this container.

## Creating a Navigation Form

1.  Create a new, blank form. Let's call it `frmMainNavigation`.
2.  In Form Design view, go to the `Design` tab on the ribbon.
3.  In the `Controls` gallery, find the **`Navigation Control`**. Click it and choose a layout (e.g., `Horizontal Tabs`).
4.  Click on the form to place the control.
5.  You will see a layout with `[Add New]` buttons.

### Configuring the Buttons

-   Click on the first `[Add New]` button. Its properties will appear.
    -   **Name:** `navCustomers`
    -   **Caption:** `Customers`
    -   **Navigation Target Name:** `frmCustomerList` (the name of an existing form)
-   Click on the next `[Add New]` button.
    -   **Name:** `navOrders`
    -   **Caption:** `Orders`
    -   **Navigation Target Name:** `frmOrderList`
-   Add another button for a report.
    -   **Name:** `navSalesReport`
    -   **Caption:** `Sales Report`
    -   **Navigation Target Name:** `rptSalesSummary`

Now, save the form and open it in Form View. When you click the "Customers" tab, `frmCustomerList` will appear in the subform area. When you click the "Orders" tab, the content will switch to `frmOrderList`.

## Programming the Navigation Control

While the Navigation Control handles most of the work automatically, you can still interact with it using VBA.

### Referring to the Current Form

The form or report displayed within the navigation control can be referenced through the subform control's `.Form` or `.Report` property.

```vba
' In the code for the main navigation form (frmMainNavigation)

Private Sub btnRefreshContent_Click()
    ' Get a reference to the subform control that holds the content.
    ' Its default name is "NavigationSubform".
    Dim subformCtrl As SubForm
    Set subformCtrl = Me.NavigationSubform
    
    ' Requery the currently displayed form or report
    If Not subformCtrl.SourceObject = "" Then
        subformCtrl.Requery
        MsgBox subformCtrl.SourceObject & " has been refreshed."
    End If
End Sub
```

### Changing the Target Programmatically

You can change the displayed form or report by setting the `NavigationTargetName` of a navigation button and then calling its `.Click` method.

```vba
' In the code for the main navigation form (frmMainNavigation)

Private Sub GoToSpecialReport()
    ' Change the target of the third button
    Me.navSalesReport.NavigationTargetName = "rptSpecialAnalysis"
    
    ' Simulate a click to navigate to the new target
    Me.navSalesReport.Click
End Sub
```

The Navigation Control is the standard for creating a modern, professional main menu in any new Access application.
