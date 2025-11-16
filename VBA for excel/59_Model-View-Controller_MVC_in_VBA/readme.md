# 59: Model-View-Controller (MVC) in VBA

The **Model-View-Controller (MVC)** is a software design pattern that separates the representation of information from the user's interaction with it. While often associated with large-scale web applications, its principles can be applied to VBA to create more organized, maintainable, and scalable projects, especially those involving UserForms.

## The Three Components

1.  **Model:**
    -   **Responsibility:** The data and the business logic. It manages the state of the application.
    -   **In VBA:** This is typically a **Class Module**. It holds the data (e.g., a `CEmployee` class with properties like `Name` and `ID`) and contains the rules for how that data can be changed. The Model should have no knowledge of the user interface.

2.  **View:**
    -   **Responsibility:** The user interface (what the user sees). It displays the data from the Model.
    -   **In VBA:** This is almost always a **UserForm**. The UserForm should be "dumb"—its only job is to display data and tell the Controller when the user does something (like click a button).

3.  **Controller:**
    -   **Responsibility:** The mediator between the Model and the View.
    -   It listens for user actions from the View (e.g., `btnSave_Click`).
    -   It then instructs the Model to update its data.
    -   Finally, it tells the View to update its display with the new data from the Model.
    -   **In VBA:** This can be the **UserForm's code-behind** or, for more complex scenarios, a separate Class Module.

## Simple MVC Example: Employee Editor

Let's create a simple application to edit an employee's name.

### 1. The Model (`CEmployee` Class)

This class holds the data and notifies listeners when it changes.

```vba
' In Class Module: CEmployee

Option Explicit
Public Event DataChanged()

Private m_Name As String

Public Property Get Name() As String
    Name = m_Name
End Property

Public Property Let Name(ByVal value As String)
    If m_Name <> value Then
        m_Name = value
        RaiseEvent DataChanged ' Notify listeners of the change
    End If
End Property

Public Sub LoadEmployee(ByVal employeeID As Long)
    ' In a real app, this would load from a database
    Me.Name = "Employee " & employeeID
End Sub
```

### 2. The View (`frmEmployee` UserForm)

Create a UserForm with:
-   A `TextBox` named `txtName`.
-   A `CommandButton` named `btnSave`.

**The View should have almost no code.**

### 3. The Controller (`CViewController` Class)

This class connects the Model and the View.

```vba
' In Class Module: CViewController

Option Explicit

Private WithEvents m_Model As CEmployee
Private WithEvents m_View As frmEmployee

Public Sub Init(ByVal model As CEmployee, ByVal view As frmEmployee)
    Set m_Model = model
    Set m_View = view
    UpdateView ' Initial display
    m_View.Show
End Sub

' --- Respond to Model changes ---
Private Sub m_Model_DataChanged()
    UpdateView
End Sub

' --- Respond to View changes (user actions) ---
Private Sub m_View_btnSave_Click()
    ' Tell the Model to update itself
    m_Model.Name = m_View.txtName.Value
End Sub

Private Sub UpdateView()
    ' Update the View with data from the Model
    m_View.txtName.Value = m_Model.Name
End Sub
```
*Note: To handle form control events like this, the controls on the UserForm (`btnSave`, `txtName`) must have their `Modifiers` property set to `Public` in the VBE Properties window.*

### 4. The Main Subroutine

This sub starts the application.

```vba
' In a Standard Module

Sub StartApp()
    Dim model As New CEmployee
    Dim view As New frmEmployee
    Dim controller As New CViewController
    
    model.LoadEmployee 101
    controller.Init model, view
End Sub
```

### Benefits of this Pattern

-   **Organization:** Each part has a clear responsibility.
-   **Testability:** You can test the Model's logic without ever creating a UserForm.
-   **Flexibility:** You could swap out the UserForm for a different View (e.g., writing to a worksheet) without changing the Model at all.
