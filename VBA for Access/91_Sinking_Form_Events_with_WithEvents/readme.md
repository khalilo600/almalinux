# 91: Sinking Form Events with `WithEvents`

This advanced technique allows you to handle events from a form and its controls in a separate class module, rather than in the form's own code-behind module. This is a powerful way to apply the same logic to multiple forms or to separate complex UI logic from the form's design.

This is a practical application of the Model-View-Controller (MVC) or Model-View-ViewModel (MVVM) patterns.

## The Process

1.  **The View:** A form with its controls. The controls must have their `Event Proc.` set to `[Event Procedure]`, but the procedures in the form's code-behind will be empty.
2.  **The Controller/ViewModel Class:** A separate class module that:
    -   Declares a `Private WithEvents` variable for the form itself.
    -   Declares `Private WithEvents` variables for any controls on the form whose events it needs to handle.
    -   Has a `Public` method to initialize itself and link its `WithEvents` variables to the actual form and its controls.
    -   Contains the event handler procedures (e.g., `myButton_Click`).
3.  **The Startup Code:** In the form's `Load` event, you create an instance of your Controller class and call its initialization method.

## Example: A Form Controller Class

**1. The Form (`frmMyView`):**
-   A simple form with a textbox `txtName` and a command button `btnValidate`.
-   The `OnClick` property for `btnValidate` is set to `[Event Procedure]`, but the sub in the form's module is empty.

**2. The Controller Class (`CFormController`):**

```vba
' In Class Module: CFormController

Option Explicit

' Declare WithEvents variables for the form and its controls
Private WithEvents m_Form As Form
Private WithEvents m_ValidateButton As CommandButton

' Public method to attach this controller to a form instance
Public Sub AttachToForm(ByVal frm As Form)
    Set m_Form = frm
    
    ' Link the control variables
    Set m_ValidateButton = frm.Controls("btnValidate")
    
    Debug.Print "Controller attached to form " & frm.Name
End Sub

' --- Event Handlers --- 
' These are now in the class, not the form!

Private Sub m_ValidateButton_Click()
    Debug.Print "Validate button was clicked. Event handled in CFormController."
    
    ' Access the form's controls through the m_Form variable
    If m_Form.Controls("txtName").Value = "" Then
        MsgBox "Name cannot be empty! (Message from Controller Class)"
    Else
        MsgBox "Validation passed! (Handled by Controller Class)"
    End If
End Sub

Private Sub m_Form_Unload(Cancel As Integer)
    Debug.Print "Form is unloading. Controller will be destroyed."
End Sub
```

**3. The Form's Code-Behind (`frmMyView`):**

The only code in the form is to create the controller.

```vba
' In the code module for form frmMyView

Option Explicit

' Module-level variable to hold the controller object.
' This is CRITICAL to keep the controller alive.
Private m_Controller As CFormController

Private Sub Form_Load()
    ' Create an instance of our controller
    Set m_Controller = New CFormController
    
    ' Attach it to this form instance (Me)
    m_Controller.AttachToForm Me
End Sub

' This event procedure is required by the button's property,
' but the logic has been moved to the controller class.
Private Sub btnValidate_Click()
    ' Do nothing here.
End Sub
```

### How It Works

1.  When `frmMyView` loads, it creates a `CFormController` object and keeps it alive in the `m_Controller` variable.
2.  It calls `m_Controller.AttachToForm Me`, passing a reference of itself to the controller.
3.  The controller takes that reference and points its `WithEvents` variables (`m_Form`, `m_ValidateButton`) to the actual form and the button on it.
4.  Now, when the user clicks the `btnValidate` button on the form, the `m_ValidateButton_Click` event *in the class module* fires, not the one in the form's module.

This pattern completely separates the UI (the form) from the logic (the controller class), leading to much cleaner, more organized, and more testable code in complex applications.
