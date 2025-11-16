# 63: Drag-and-Drop in UserForms

While not a built-in feature, you can implement drag-and-drop functionality for controls on a UserForm using their mouse events. This can be useful for creating more interactive and intuitive interfaces, like allowing users to reorder items in a list.

This is an advanced technique that requires a class module to handle the events cleanly.

## The Concept

1.  **`MouseDown` Event:** When the user presses the mouse button on a control, we record that this control is now being "dragged". We also store the initial X and Y coordinates of the mouse relative to the control's top-left corner.
2.  **`MouseMove` Event:** As the user moves the mouse, if a control is being dragged, we update its `Left` and `Top` properties to match the mouse cursor's position, adjusted by the initial offset. This makes the control appear to move with the mouse.
3.  **`MouseUp` Event:** When the user releases the mouse button, we stop the drag operation.

## Example: Dragging a Label

This example will allow the user to drag a `Label` control around the UserForm.

### Step 1: The Draggable Control Class (`CDraggable`)

Create a class module to encapsulate the drag logic. This makes it reusable for any control.

```vba
' In Class Module: CDraggable

Option Explicit

Public WithEvents DraggableControl As MSForms.Control

Private isDragging As Boolean
Private xOffset As Single
Private yOffset As Single

' Event handler for when the mouse button is pressed down
Private Sub DraggableControl_MouseDown(ByVal Button As Integer, ByVal Shift As Integer, ByVal X As Single, ByVal Y As Single)
    If Button = 1 Then ' If the left mouse button was pressed
        isDragging = True
        ' Record the mouse position relative to the control's corner
        xOffset = X
        yOffset = Y
    End If
End Sub

' Event handler for when the mouse is moved
Private Sub DraggableControl_MouseMove(ByVal Button As Integer, ByVal Shift As Integer, ByVal X As Single, ByVal Y As Single)
    If isDragging Then
        ' Move the control
        DraggableControl.Left = DraggableControl.Left + X - xOffset
        DraggableControl.Top = DraggableControl.Top + Y - yOffset
    End If
End Sub

' Event handler for when the mouse button is released
Private Sub DraggableControl_MouseUp(ByVal Button As Integer, ByVal Shift As Integer, ByVal X As Single, ByVal Y As Single)
    isDragging = False
End Sub
```

### Step 2: The UserForm

1.  Create a UserForm.
2.  Add a `Label` control. Name it `lblDraggable`, give it a `Caption` like "Drag Me!", and set its `BackColor` and `BorderStyle` to make it more visible.
3.  Add any other controls you want to test with.

### Step 3: The UserForm Code

In the UserForm's code, we create an instance of our `CDraggable` class and link it to the label.

```vba
' In the UserForm's Code Module

Option Explicit

' Collection to hold our handler(s)
Private draggableHandlers As Collection

Private Sub UserForm_Initialize()
    Set draggableHandlers = New Collection
    
    ' Make the label draggable
    MakeDraggable Me.lblDraggable
    
    ' You could make other controls draggable too!
    ' MakeDraggable Me.CommandButton1
End Sub

' A helper sub to make any control draggable
Private Sub MakeDraggable(ByVal ctrl As MSForms.Control)
    Dim handler As New CDraggable
    
    ' Link the control to the handler class
    Set handler.DraggableControl = ctrl
    
    ' Add the handler to the collection to keep it alive
    draggableHandlers.Add handler
End Sub

Private Sub UserForm_Terminate()
    Set draggableHandlers = Nothing
End Sub
```

### How to Run It

Show the UserForm. You can now click and hold the left mouse button on the "Drag Me!" label and move it anywhere around the form. The logic is fully contained within the `CDraggable` class, and you can apply it to any control on your form by calling the `MakeDraggable` helper sub.
