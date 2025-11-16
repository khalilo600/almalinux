# 45: Using Option Groups on Forms

An **Option Group** is a special control that acts as a container for other controls, typically `Option Button`s (also called radio buttons), but it can also contain `Check Box`es or `Toggle Button`s.

Its purpose is to bind a single choice from a group of options to a single field in your table.

## How it Works

1.  You place an Option Group control on your form.
2.  You place several Option Buttons *inside* the Option Group.
3.  Each Option Button is assigned a unique numeric **`Option Value`** (e.g., 1, 2, 3).
4.  The Option Group itself has a `Control Source` that is bound to a single field in your form's underlying table (e.g., a field named `ShippingMethodID`).
5.  When the user clicks an option button, the `Option Value` of that button becomes the value of the entire Option Group, which is then stored in the bound field.

This allows you to store a simple number (1, 2, 3) in your table while presenting the user with friendly text labels.

## Example: Shipping Method

**Setup:**
-   A table `tblOrders` with a numeric field `ShippingMethodID`.
-   A form `frmOrders` bound to `tblOrders`.

**Creating the Option Group:**
1.  On the `frmOrders` form, add an **`Option Group`** control from the control toolbox. The wizard will start.
2.  **Label Names:** Enter the labels you want the user to see for each option (e.g., "Standard Mail", "Express Courier", "Overnight Air").
3.  **Default Choice:** You can set a default option.
4.  **Values:** The wizard automatically assigns the values 1, 2, 3, etc., to each option you entered. You can change these if needed.
5.  **Store the value in this field:** This is the most important step. Choose the field from your table where the selected value (1, 2, or 3) should be stored. Select `ShippingMethodID`.
6.  **Choose Control Type:** Select `Option buttons` and a style.
7.  **Caption:** Give the group a caption, like "Shipping Method".

When you finish the wizard, you will have a frame on your form containing three option buttons. If you look at the properties of the Option Group frame, its `Control Source` is `ShippingMethodID`. If you look at each option button, its `Option Value` is 1, 2, or 3.

## Using the Option Group in VBA

The value of the Option Group *is* the value of the selected option. You can refer to the Option Group control directly.

```vba
' In the code module for frmOrders

Private Sub btnConfirmShipping_Click()
    Dim selectedMethod As String
    
    ' The .Value of the Option Group is the Option Value of the selected button
    Select Case Me.fraShippingMethod.Value ' fraShippingMethod is the name of our Option Group
        Case 1
            selectedMethod = "Standard Mail"
        Case 2
            selectedMethod = "Express Courier"
        Case 3
            selectedMethod = "Overnight Air"
        Case Else
            selectedMethod = "Not selected"
    End Select
    
    MsgBox "You chose: " & selectedMethod
End Sub

' You can also set the value programmatically
Private Sub btnSetDefault_Click()
    ' This will automatically check the "Express Courier" option button
    Me.fraShippingMethod.Value = 2
End Sub
```

Option Groups are the standard and best way to handle a single choice from a small, fixed set of options.
