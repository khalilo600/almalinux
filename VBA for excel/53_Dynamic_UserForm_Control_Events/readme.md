# 53: Dynamic UserForm Control Events

When you add a control (like a button) to a UserForm at design time, you can simply double-click it to create its `_Click()` event handler.

But what if you add controls **dynamically** at runtime? How do you handle their events?

The solution is to create a separate **Class Module** that acts as an event handler for the dynamically created controls.

## The Process

1.  **Create a Handler Class:** Create a class module that has a `Public WithEvents` variable for the type of control you want to handle (e.g., `CommandButton`).
2.  **Write Event Procedures:** Inside this class, write the event procedures for the `WithEvents` variable (e.g., `myButton_Click`).
3.  **In the UserForm:**
    -   Declare a `Collection` to hold all of your handler objects.
    -   When you dynamically create a control, you also create a **new instance** of your handler class.
    -   You then link the newly created control to the `WithEvents` variable in the new handler object.
    -   Finally, you add the handler object to the collection to keep it alive.

## Example: Creating Buttons Dynamically

### Step 1: Create the Handler Class (`CButtonHandler`)

```vba
' In Class Module: CButtonHandler

Option Explicit

' 1. Declare a public variable for the control type using WithEvents
Public WithEvents DynamicButton As MSForms.CommandButton

' 2. Write the event handler for this variable
Private Sub DynamicButton_Click()
    ' This code will run when ANY button linked to an instance
    ' of this class is clicked.
    
    MsgBox "You clicked the button named '" & DynamicButton.Name & "' " & _
           "with caption '" & DynamicButton.Caption & ".'"
End Sub
```

### Step 2: Write the UserForm Code

On a UserForm, add a single button with the name `btnCreate` and the caption "Create Buttons".

```vba
' In the UserForm's Code Module

Option Explicit

' 1. Declare a collection to keep our handler objects alive
Private buttonHandlers As Collection

' Initialize the collection when the form starts
Private Sub UserForm_Initialize()
    Set buttonHandlers = New Collection
End Sub

' This code runs when you click the "Create Buttons" button
Private Sub btnCreate_Click()
    Dim i As Integer
    Dim newButton As MSForms.CommandButton
    Dim newHandler As CButtonHandler
    
    For i = 1 To 5
        ' --- Create the Button ---
        Set newButton = Me.Controls.Add("Forms.CommandButton.1")
        With newButton
            .Name = "btnDyn" & i
            .Caption = "Button " & i
            .Left = 10
            .Top = 40 + ((i - 1) * 30)
        End With
        
        ' --- Create and Link the Handler ---
        ' 2. Create a new instance of our handler class
        Set newHandler = New CButtonHandler
        
        ' 3. Link the new button to the handler's WithEvents variable
        Set newHandler.DynamicButton = newButton
        
        ' 4. Add the handler to the collection to keep it in memory
        buttonHandlers.Add newHandler
    Next i
End Sub

' Clean up the collection when the form closes
Private Sub UserForm_Terminate()
    Set buttonHandlers = Nothing
End Sub
```

### How It Works

1.  When you click "Create Buttons", the loop runs five times.
2.  In each loop, a new `CommandButton` is created on the form.
3.  Crucially, a **new `CButtonHandler` object** is also created.
4.  The line `Set newHandler.DynamicButton = newButton` establishes the link. The `WithEvents` variable inside the handler object is now pointing to the actual button on the form.
5.  The handler object is added to the `buttonHandlers` collection. This is **essential**. If you didn't do this, the `newHandler` variable would go out of scope at the end of the loop and be destroyed, and the event link would be broken.
6.  Now, when you click any of the dynamically created buttons, the `DynamicButton_Click` event in its corresponding handler object is triggered.
