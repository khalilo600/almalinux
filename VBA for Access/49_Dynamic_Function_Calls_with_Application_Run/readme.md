# 49: Dynamic Function Calls with `Application.Run`

`Application.Run` is a powerful and flexible method that allows you to call a `Public` procedure (a `Sub` or `Function`) by its name, which is provided as a string.

This enables you to decide which procedure to run dynamically at runtime, based on user input or other conditions.

## Syntax

`Application.Run(Procedure, [Arg1], [Arg2], ...)`

-   **`Procedure`**: A string containing the name of the procedure to run.
-   **`Arg1`, `Arg2`, ...**: Optional arguments to pass to the procedure.

## Example 1: A Simple Dynamic Call

```vba
' In a Standard Module

Sub Main()
    Dim procedureName As String
    
    procedureName = "ShowMessage1"
    Application.Run procedureName
    
    procedureName = "ShowMessage2"
    Application.Run procedureName, "This is a custom message."
End Sub

Public Sub ShowMessage1()
    MsgBox "Hello from ShowMessage1!"
End Sub

Public Sub ShowMessage2(ByVal message As String)
    MsgBox message
End Sub
```

## Example 2: A Simple Dispatcher

A more practical use is to create a "dispatcher" based on user input. Imagine you have a form with several buttons, and instead of creating a separate `_Click` event for each, you can have them all call the same central function.

**Setup:**
-   A form with three buttons: `btnTaskA`, `btnTaskB`, `btnTaskC`.
-   In the `Tag` property of each button, enter the name of the function it should run: `RunTaskA`, `RunTaskB`, `RunTaskC`.

**VBA Code:**

```vba
' In the form's code module

' All three buttons will have their OnClick event set to "=HandleClick()"
' This is a special function that returns a value, but we use it like a sub.
Public Function HandleClick() As Variant
    Dim procedureToRun As String
    
    ' Get the name of the procedure from the clicked button's Tag property
    procedureToRun = Me.ActiveControl.Tag
    
    If procedureToRun <> "" Then
        ' Use Application.Run to call the procedure by its name
        Application.Run procedureToRun
    End If
End Function

' In a Standard Module

Public Sub RunTaskA()
    MsgBox "Running Task A..."
End Sub

Public Sub RunTaskB()
    MsgBox "Running Task B..."
End Sub

Public Sub RunTaskC()
    MsgBox "Running Task C..."
End Sub
```

Now, when you click `btnTaskA`, the `HandleClick` function gets the string "RunTaskA" from its `Tag` property and uses `Application.Run` to execute the `RunTaskA` sub.

## Using `Eval()`

`Eval()` is a related function that evaluates a string expression and returns the result. It can be used to call functions, but it can also evaluate complex expressions.

**`Eval()` can:**
-   Call built-in VBA functions: `Eval("Date()")`
-   Call your own public functions: `Eval("MyCustomFunction(10)")`
-   Refer to form controls: `Eval("Forms!MyForm!MyControl")`
-   Evaluate mathematical expressions: `Eval("10 * 5 + 2")`

### `Eval()` vs. `Application.Run`

-   Use `Application.Run` when you want to call a `Sub` or a `Function` and you don't necessarily need a return value.
-   Use `Eval()` when you need to get the return value of a function or evaluate a more complex expression that may involve form controls or operators.

**Example with `Eval()`:**

```vba
Sub TestEval()
    Dim result As Variant
    
    ' Call a custom function and get its return value
    result = Eval("MySum(5, 10)")
    Debug.Print result ' Prints 15
    
    ' Get the value of a control on an open form
    DoCmd.OpenForm "frmMain"
    result = Eval("Forms!frmMain!txtSomeField.Value")
    Debug.Print result
End Sub

Public Function MySum(a As Integer, b As Integer) As Integer
    MySum = a + b
End Function
```

Both `Application.Run` and `Eval()` are powerful tools for creating dynamic and data-driven applications, allowing you to separate your application's logic from its user interface.
