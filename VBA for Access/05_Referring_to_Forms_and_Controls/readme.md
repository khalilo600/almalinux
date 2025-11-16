# 05: Referring to Forms and Controls

Being able to correctly refer to forms, subforms, and the controls on them is a fundamental skill in Access VBA. An incorrect reference is one of the most common sources of errors.

## The `Me` Keyword

When you are writing code **inside a form or report's own module**, you should always use the `Me` keyword to refer to that form/report.

`Me` is a shortcut that refers to the specific instance of the object whose code is running. It provides IntelliSense and is the most efficient and robust way to refer to the current object.

**Good (using `Me`):**
```vba
' In the code for frmCustomers

Private Sub btnSave_Click()
    ' Refer to a control on the current form
    If Me.txtFirstName.Value = "" Then
        MsgBox "First Name is required."
    End If
End Sub
```

## Referring to Another Open Form

If you need to refer to a *different* form that is also open, you must use the `Forms` collection.

**Syntax:** `Forms!FormName!ControlName`

-   The `!` (bang) operator is a special shortcut for accessing a member of a collection.

**Example:**
```vba
' Code in a standard module or another form

Sub GetValueFromAnotherForm()
    Dim firstName As String
    
    ' Check if the form is even open first!
    If IsLoaded("frmCustomers") Then
        firstName = Forms!frmCustomers!txtFirstName.Value
        MsgBox "The customer's first name is: " & firstName
    Else
        MsgBox "The customer form is not open."
    End If
End Sub

' Helper function to check if a form is open
Public Function IsLoaded(ByVal formName As String) As Boolean
    IsLoaded = (SysCmd(acSysCmdGetObjectState, acForm, formName) <> 0)
End Function
```

## Referring to Subforms and their Controls

This is where references often get tricky. A subform is not a true form; it is a **control** on the main form. The `Source Object` property of this control tells it which form to display.

To refer to a control on a subform *from the main form's code*, you use the `.Form` property of the subform control.

**Syntax:** `Me!SubformControlName.Form!ControlOnSubform`

**Example:**
Assume you have a main form `frmInvoice` with a subform control named `subInvoiceDetails`. The subform control displays a form named `frmInvoiceSub`. On that subform, there is a textbox named `txtProductID`.

```vba
' In the code for the MAIN form (frmInvoice)

Sub GetSubformValue()
    Dim productID As Long
    
    ' Get the value of txtProductID from the subform
    productID = Me.subInvoiceDetails.Form.txtProductID.Value
    
    MsgBox "The selected Product ID on the subform is: " & productID
End Sub
```

To refer to a control on the main form *from the subform's code*, you use the `.Parent` property.

**Syntax:** `Me.Parent!ControlOnMainForm`

**Example:**
```vba
' In the code for the SUBFORM (frmInvoiceSub)

Sub GetMainFormValue()
    Dim invoiceID As Long
    
    ' Get the value of txtInvoiceID from the main form
    invoiceID = Me.Parent.txtInvoiceID.Value
    
    MsgBox "The main invoice ID is: " & invoiceID
End Sub
```
Mastering these reference syntaxes is essential for building complex, multi-form applications.
