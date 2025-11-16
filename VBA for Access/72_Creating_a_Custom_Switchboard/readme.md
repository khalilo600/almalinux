# 72: Creating a Custom Switchboard

A **switchboard** or main menu is the first form that users see when they open your application. Its purpose is to provide a simple, user-friendly interface for navigating to the application's main forms and reports.

While the modern `Navigation Control` (Topic 39) is often used for this, a traditional switchboard built from a simple unbound form with command buttons is still a very common and effective approach.

## Design Principles

-   **Unbound:** The switchboard form should be unbound (have no `Record Source`) so it loads instantly.
-   **Simple:** It should not be cluttered. Use large, clearly labeled buttons for the main tasks.
-   **Branding:** Include the application title, logo, and perhaps a version number.
-   **Exit Button:** Always provide a clear `Exit Application` button.

## Creating the Switchboard Form

1.  Create a new, blank form and save it as `frmSwitchboard`.
2.  In the form's Property Sheet, set properties to make it look like a dialog:
    -   `Pop Up`: Yes
    -   `Modal`: Yes
    -   `Border Style`: Dialog
    -   `Record Selectors`: No
    -   `Navigation Buttons`: No
    -   `Scroll Bars`: Neither
3.  Add a label at the top with your application's title.
4.  Add `Command Button` controls for each main action.
    -   `btnCustomers`: Caption = "View/Edit Customers"
    -   `btnOrders`: Caption = "Enter New Order"
    -   `btnReports`: Caption = "Run Reports"
    -   `btnExit`: Caption = "Exit Application"

## Writing the VBA Code

The code for a switchboard is typically very simple. Each button's `Click` event calls a `DoCmd` method to open another object.

```vba
' In the code module for frmSwitchboard

Option Explicit

Private Sub btnCustomers_Click()
    ' Open the main customer form
    DoCmd.OpenForm "frmCustomerList"
End Sub

Private Sub btnOrders_Click()
    ' Open the order form to a new record
    DoCmd.OpenForm "frmOrders", DataMode:=acFormAdd
End Sub

Private Sub btnReports_Click()
    ' Open a form that contains links to various reports
    DoCmd.OpenForm "frmReportMenu"
End Sub

Private Sub btnExit_Click()
    ' Close the Access application
    DoCmd.Quit acQuitSaveNone
End Sub
```

## Setting the Startup Form

To make your switchboard appear automatically when the database opens:

1.  Go to `File > Options > Current Database`.
2.  In the **`Display Form`** dropdown, select your `frmSwitchboard`.
3.  Click `OK`.

Now, when a user opens the database, they will be greeted with your custom menu instead of the default Access interface. This is a fundamental step in creating a professional application and abstracting the underlying database objects from the end-user.
