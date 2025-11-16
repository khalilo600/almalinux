# 42: Using `WithEvents` for Custom Events

In VBA, the `WithEvents` keyword allows an object variable to respond to the events raised by the object it holds. You have already seen this with form controls (`Private WithEvents MyButton As CommandButton`).

This same technique is the key to handling **custom events** that you declare in your own class modules. It allows you to create objects that can signal back to their owner when something interesting happens.

## The Process

1.  **In the Child Class (the one raising the event):**
    -   Declare a `Public Event` with any arguments you need.
    -   At the appropriate point in your code, use the `RaiseEvent` statement to fire the event.

2.  **In the Parent Class (the one listening for the event):**
    -   Declare a private object variable for the child class using the `WithEvents` keyword.
    -   Instantiate the object and assign it to this variable.
    -   Create an event handler subroutine with the special syntax `Private Sub objectVariable_EventName(...)`.

## Example: A Long-Running Process Notifier

Let's create a `CDataProcessor` class that performs a task and raises events to report its progress. A form will then listen for these events and update a progress bar.

### Step 1: The Child Class (`CDataProcessor`)

```vba
' In Class Module: CDataProcessor

Option Explicit

' 1. Declare the events
Public Event ProgressChanged(ByVal Percentage As Integer)
Public Event ProcessComplete()

' A public method to start the process
Public Sub Start()
    Dim i As Integer
    For i = 1 To 100
        ' Simulate doing some work
        If i Mod 10 = 0 Then
            ' 2. Raise the progress event every 10 steps
            RaiseEvent ProgressChanged(i)
            DoEvents ' Allow UI to update
        End If
    Next i
    
    ' 3. Raise the completion event
    RaiseEvent ProcessComplete
End Sub
```

### Step 2: The Parent Form (`frmMain`)

**Setup:**
-   A form named `frmMain`.
-   A `Label` control named `lblStatus`.
-   A `Command Button` named `btnStart`.

**VBA Code:**
```vba
' In the code module for frmMain

Option Explicit

' 1. Declare the object variable using WithEvents
Private WithEvents m_Processor As CDataProcessor

' When the form loads, create an instance of our processor class
Private Sub Form_Load()
    Set m_Processor = New CDataProcessor
End Sub

' When the user clicks the button, start the process
Private Sub btnStart_Click()
    Me.lblStatus.Caption = "Starting process..."
    Me.btnStart.Enabled = False
    
    ' Call the method on our processor object
    m_Processor.Start
End Sub

' --- Event Handlers for our Custom Events ---

' 2. This runs when the m_Processor object raises its ProgressChanged event
Private Sub m_Processor_ProgressChanged(ByVal Percentage As Integer)
    Me.lblStatus.Caption = "Processing... " & Percentage & "% complete."
End Sub

' 3. This runs when the m_Processor object raises its ProcessComplete event
Private Sub m_Processor_ProcessComplete()
    Me.lblStatus.Caption = "Process complete!"
    Me.btnStart.Enabled = True
    MsgBox "All tasks have finished.", vbInformation
End Sub
```

### How It Works

1.  When `frmMain` loads, it creates its own private instance of `CDataProcessor`.
2.  When the user clicks `btnStart`, the form calls the `.Start` method on the `m_Processor` object.
3.  The `Start` method begins its loop. Every time it calls `RaiseEvent ProgressChanged(i)`, the `m_Processor_ProgressChanged` event handler *in the form* is automatically triggered, and the form updates its status label.
4.  When the loop finishes, `Start` calls `RaiseEvent ProcessComplete`, which triggers the `m_Processor_ProcessComplete` event handler in the form, showing the final message.

This creates a clean separation of concerns. The `CDataProcessor` class is responsible for the work, and the `frmMain` is responsible for the UI. The two are loosely coupled via the event contract.
