# 33: Advanced Form Techniques

Beyond the basics, there are several techniques you can use to make your forms more dynamic, powerful, and user-friendly.

## 1. Using the Form's Timer Event

A form's `TimerInterval` property, when set to a value greater than zero, will cause the `Form_Timer()` event to fire repeatedly at that interval (in milliseconds).

This is useful for:
-   Creating a clock or a countdown on a form.
-   Automatically refreshing data from an external source.
-   Checking application state in the background.

**Example: A Simple Clock**
1.  Create a form with a `Label` control named `lblClock`.
2.  In the form's Property Sheet, set the **`Timer Interval`** to `1000` (which is 1000 milliseconds, or 1 second).

```vba
' In the form's code module

Private Sub Form_Timer()
    ' This code will run every 1 second
    Me.lblClock.Caption = "Current Time: " & Now()
End Sub

' To stop the timer, set the interval back to 0
Private Sub btnStopClock_Click()
    Me.TimerInterval = 0
    Me.lblClock.Caption = "Timer stopped."
End Sub
```

## 2. Creating Custom Form Properties

You can add your own custom properties to a form's code module. This is useful for passing information into a form when you open it, or for the form to pass information back to the code that called it.

**Example: An `OpenMode` Property**

Let's create a property that tells the form whether it should open in "Edit" mode or "Read-Only" mode.

```vba
' In the code module for frmCustomer

' Private variable to hold the property value
Private m_OpenMode As String

' Public Property to set the mode (write-only)
Public Property Let OpenMode(ByVal mode As String)
    m_OpenMode = UCase(mode)
End Property

' In the Form_Load event, check the property and configure the form
Private Sub Form_Load()
    Select Case m_OpenMode
        Case "EDIT"
            Me.AllowEdits = True
            Me.AllowDeletions = True
            Me.AllowAdditions = True
            Me.Caption = "Edit Customer"
        Case "READONLY"
            Me.AllowEdits = False
            Me.AllowDeletions = False
            Me.AllowAdditions = False
            Me.Caption = "View Customer"
        Case Else
            ' Default behavior
            Me.AllowEdits = True
    End Select
End Sub
```

**How to Use It:**

```vba
' In another form or module

Sub OpenCustomerFormReadOnly()
    DoCmd.OpenForm "frmCustomer"
    
    ' Set the custom property AFTER opening the form
    Forms!frmCustomer.OpenMode = "READONLY"
End Sub
```

## 3. Using `OpenArgs` for Simple Values

For passing a single, simple value to a form, using a custom property can be overkill. The `OpenArgs` argument of `DoCmd.OpenForm` is designed for this.

**Example:**

```vba
' In the calling procedure

Sub OpenCustomerWithOpenArgs()
    Dim customerID As Long
    customerID = 101
    
    ' Pass the customer ID in the OpenArgs argument
    DoCmd.OpenForm "frmCustomer", OpenArgs:=CStr(customerID)
End Sub

' In the frmCustomer's Form_Load event

Private Sub Form_Load()
    Dim customerID As Long
    
    ' Check if OpenArgs has a value
    If Not IsNull(Me.OpenArgs) And IsNumeric(Me.OpenArgs) Then
        customerID = CLng(Me.OpenArgs)
        
        ' Filter the form to that specific customer
        Me.Filter = "[CustomerID] = " & customerID
        Me.FilterOn = True
    End If
End Sub
```
-   **`OpenArgs`** is always a string, so you may need to convert it (`CLng`, `CDate`, etc.).
-   It's great for passing one value, but for multiple values, a custom class or properties are a better, more structured approach.
