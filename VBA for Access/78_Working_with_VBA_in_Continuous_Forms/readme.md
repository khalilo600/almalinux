# 78: Working with VBA in Continuous Forms

A **Continuous Form** is a form where the `Default View` property is set to `Continuous Forms`. It displays multiple records at once, with the controls in the Detail section being repeated for each record.

This view is excellent for displaying lists of data that the user can scroll through. However, writing VBA code for a continuous form requires understanding a key concept: there is only **one** set of controls.

## The Key Concept: One Set of Controls

Even though you see 20 rows of records, each with its own `txtProductID` textbox, there is only **one** `txtProductID` control on the form. Access cleverly reuses this single control, changing the data it displays as you scroll.

This has important implications for your VBA code:

-   You **cannot** directly change the property of a control for just one row. For example, `Me.txtStatus.BackColor = vbRed` will change the background color for that control in **every visible row**.
-   When you are in an event procedure (like a button's `Click` event), `Me.txtProductID.Value` will give you the value of the product ID for the **current row** (the row where the button was clicked).

## How to Get Values from the Current Row

This works exactly as you would expect. If you have a button on each row, the code in its `Click` event will operate on the current record.

**Setup:**
-   A continuous form displaying a list of products.
-   Each row has a `txtProductID` control and a `btnProcess` button.

**VBA Code:**
```vba
' In the continuous form's code module

Private Sub btnProcess_Click()
    Dim currentID As Long
    
    ' Me.txtProductID refers to the value for the row where the button was clicked.
    currentID = Me.txtProductID.Value
    
    MsgBox "You clicked the button for Product ID: " & currentID
End Sub
```

## How to Conditionally Format a Control

Since you can't change a control's property for a single row directly in VBA, how do you highlight certain rows? You must use **Conditional Formatting**.

**Example:** Make the `txtStatus` control have a red background if its value is "Inactive".

1.  Open the form in Design View.
2.  Select the `txtStatus` textbox in the Detail section.
3.  On the `Format` tab on the ribbon, choose `Conditional Formatting`.
4.  Click `New Rule`.
5.  Choose `Field Value Is` equal to `"Inactive"`.
6.  Set the desired formatting (e.g., a red background color).
7.  Click OK.

Now, when you view the form, only the rows where the status is "Inactive" will have the red background. Access applies this formatting as it renders each row.

## Looping Through Records in a Continuous Form

If you need to loop through all the records currently displayed on the form, you should use the form's `RecordsetClone` (see Topic 14). This allows you to process the data without interfering with the user's view.

```vba
Private Sub btnProcessAll_Click()
    Dim rs As DAO.Recordset
    Set rs = Me.RecordsetClone
    
    rs.MoveFirst
    Do While Not rs.EOF
        Debug.Print "Processing Product ID: " & rs!ProductID
        rs.MoveNext
    Loop
    
    MsgBox "All records have been processed."
    rs.Close
End Sub
```

Understanding that a continuous form is a repeating view of a single set of controls is the key to working with it effectively in VBA.
