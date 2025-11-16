# 22: Working with TempVars

`TempVars` is a global collection object that allows you to store temporary variables that are accessible from anywhere in your Access application—including VBA code, queries, forms, and reports.

They were introduced in Access 2007 as a modern, safer alternative to using global public variables in a standard module.

## Advantages of `TempVars` over Global Variables

-   **Persistence:** `TempVars` persist for the entire time the Access application is open. They are only cleared when you close the database.
-   **Resilience:** They do not lose their value if an unhandled error occurs, whereas global variables can be reset.
-   **Data Type:** A `TempVar` is a `Variant`, so it can hold any simple data type (string, number, date) or even an object.
-   **IntelliSense:** They appear in the IntelliSense dropdown list when building expressions in queries or forms.

## `TempVars` Syntax

`TempVars` is a collection, so it has `.Add`, `.Remove`, and `.Value` properties.

### Adding or Setting a `TempVar`

```vba
' Add a new TempVar named "CurrentUserID"
TempVars.Add "CurrentUserID", 101

' You can also set its value directly, which will add it if it doesn't exist
TempVars!CurrentUserID = 101
```

### Reading a `TempVar`

```vba
Dim userID As Long

' Read the value using the .Value property
userID = TempVars!CurrentUserID.Value

' Or, since .Value is the default property, you can use a shortcut
userID = TempVars!CurrentUserID
```

### Removing a `TempVar`

```vba
' Remove a single TempVar
TempVars.Remove "CurrentUserID"

' Remove all TempVars at once
TempVars.RemoveAll
```

## Common Use Cases

### 1. Storing Global Application State

This is the most common use. For example, you can store the logged-in user's ID and name when the application starts.

```vba
' In a login form's code, after successful login

Private Sub btnLogin_Click()
    ' ... validation code ...
    
    ' Store user info globally
    TempVars!LoggedInUserID = Me.cboUser.Value
    TempVars!LoggedInUserName = Me.cboUser.Column(1) ' Get the user name from the combo box
    
    MsgBox "Welcome, " & TempVars!LoggedInUserName & "!"
    DoCmd.Close acForm, Me.Name
End Sub
```

### 2. Passing Values Between Forms

You can use a `TempVar` to pass a value from one form to another without them needing to know about each other.

```vba
' In Form1, when a button is clicked
Private Sub btnOpenForm2_Click()
    TempVars.Add "ValueFromForm1", Me.txtSomeValue.Value
    DoCmd.OpenForm "Form2"
End Sub

' In Form2, in the Form_Load event
Private Sub Form_Load()
    ' Retrieve the value set by Form1
    If Not IsNull(TempVars!ValueFromForm1) Then
        Me.txtDisplay.Value = TempVars!ValueFromForm1
        
        ' Clean up the TempVar now that we are done with it
        TempVars.Remove "ValueFromForm1"
    End If
End Sub
```

### 3. Using in Queries

You can refer to a `TempVar` directly in a query's design grid. This is extremely powerful for creating dynamic queries.

In the criteria row for a field in a query, you can write:

`[TempVars]![LoggedInUserID]`

When you run this query, it will automatically be filtered to the ID of the user who is currently logged in. This is much more secure and flexible than referring to an open form control.
