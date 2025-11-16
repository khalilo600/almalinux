# 51: Custom Class Events

Just as built-in objects like worksheets and workbooks can raise events (e.g., `Worksheet_Change`), your own custom classes can also declare and raise their own events. This allows you to create objects that can notify other parts of your program when something important happens.

This technique is fundamental for creating loosely coupled components.

## The Process

1.  **In the Class Module:**
    -   Declare a public event with the `Event` keyword.
    -   In a method within the class, use the `RaiseEvent` statement to fire the event.
2.  **In a Different Module (Standard or another Class):**
    -   Declare a variable for your custom object using the `WithEvents` keyword.
    -   Create a subroutine to handle the custom event, with the correct name and arguments.

## Example: A Data Processor Class

Let's create a class that processes data and raises events to report its progress and completion.

### Step 1: Create the Class (`CProcessor`)

```vba
' In Class Module: CProcessor

Option Explicit

' 1. Declare the events
Public Event ProgressChanged(ByVal Percentage As Integer, ByVal Status As String)
Public Event ProcessCompleted(ByVal FinalMessage As String)

' A public method that performs a long task
Public Sub StartProcess()
    Dim i As Integer
    
    ' Simulate a long process
    For i = 1 To 10
        ' Simulate work being done
        Application.Wait Now + TimeValue("00:00:01")
        
        ' 2. Raise the progress event
        RaiseEvent ProgressChanged(i * 10, "Processing item " & i & " of 10...")
    Next i
    
    ' 3. Raise the completion event
    RaiseEvent ProcessCompleted("All items have been processed successfully.")
End Sub
```

### Step 2: Create the Event Handler

Now, in a standard module, we will create an object that "listens" for the events from `CProcessor`.

```vba
' In a Standard Module

Option Explicit

' 1. Declare the object variable using WithEvents
' This must be at the module level.
Private WithEvents myProcessor As CProcessor

' This sub starts the whole process
Public Sub RunTheProcess()
    ' Instantiate the processor object
    Set myProcessor = New CProcessor
    
    Debug.Print "Starting the process..."
    
    ' Call the method that will raise the events
    myProcessor.StartProcess
    
    Debug.Print "The StartProcess sub has finished."
End Sub

' 2. Create the event handler for the ProgressChanged event
' The name must be objectVariable_EventName
Private Sub myProcessor_ProgressChanged(ByVal Percentage As Integer, ByVal Status As String)
    ' This code runs every time the event is raised
    Debug.Print "Progress: " & Percentage & "% - " & Status
    
    ' You could update a UserForm progress bar here
    ' UserForm1.ProgressBar1.Value = Percentage
    ' UserForm1.lblStatus.Caption = Status
End Sub

' 3. Create the event handler for the ProcessCompleted event
Private Sub myProcessor_ProcessCompleted(ByVal FinalMessage As String)
    MsgBox "Process Complete!", vbInformation, "Status"
    Debug.Print "Completion message: " & FinalMessage
    
    ' Clean up the object
    Set myProcessor = Nothing
End Sub
```

### How to Run It

1.  Run the `RunTheProcess` macro.
2.  Open the Immediate Window (`Ctrl+G`).
3.  You will see the "Progress..." messages appear one by one, every second, even though the main `RunTheProcess` sub appears to finish immediately. Finally, the "Process Complete!" message box will appear.

This shows that the `myProcessor` object is still alive and is calling back into our standard module whenever it raises an event.
