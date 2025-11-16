# 43: Polymorphism with Interfaces and `Implements`

**Polymorphism** is a core concept in object-oriented programming that allows you to treat different objects in the same way, as long as they share a common interface. The word means "many forms."

In VBA, polymorphism is achieved by defining an **Interface** (a special class module that acts as a contract) and then having multiple classes **Implement** that interface.

## The Concept

1.  **The Interface:** You create a class module that defines a set of methods and properties (the "contract"). It contains no actual code.
2.  **The Concrete Classes:** You create several different classes that each use the `Implements` keyword to promise they will fulfill the interface's contract. Each class must provide its own code for all the methods and properties in the interface.
3.  **Polymorphic Code:** You can now write a procedure that is designed to work with the *interface type*, not the concrete class types. This procedure can then accept *any* object that implements the interface, and it will work correctly.

## Example: A Notification System

Let's design a system that can send a notification. The notification could be an email, a text message, or a log entry. We want our main application to not care about *how* the notification is sent, only that it *can* be sent.

### Step 1: Create the Interface (`INotifier`)

```vba
' In Class Module: INotifier

Option Explicit

' This is the contract. Any class that implements INotifier
' MUST have a public SendNotification sub.
Public Sub SendNotification(ByVal message As String)
End Sub
```

### Step 2: Create Concrete Implementations

```vba
' In Class Module: CEmailNotifier
Implements INotifier

' This is the required implementation of the interface's method
Private Sub INotifier_SendNotification(ByVal message As String)
    Debug.Print "--- SENDING EMAIL ---"
    Debug.Print "Message: " & message
    Debug.Print "---------------------"
End Sub

' In Class Module: CLogNotifier
Implements INotifier

' This class also implements the method, but does something different
Private Sub INotifier_SendNotification(ByVal message As String)
    Debug.Print "Writing to log file: " & message
End Sub
```
**Important:** The implemented procedures must be named `InterfaceName_ProcedureName`.

### Step 3: Write the Polymorphic Code

Now we can write code that uses these objects. The key is that our main procedure will work with the `INotifier` interface type.

```vba
' In a Standard Module

Sub Main()
    Dim emailer As New CEmailNotifier
    Dim logger As New CLogNotifier
    
    ' Send a notification using the emailer
    ProcessOrder 101, emailer
    
    Debug.Print ""
    
    ' Send a notification using the logger
    ProcessOrder 102, logger
End Sub

' This procedure is polymorphic. It can accept ANY object
' that implements the INotifier interface.
Public Sub ProcessOrder(ByVal orderID As Long, ByVal notifier As INotifier)
    Debug.Print "Processing order #" & orderID & "..."
    
    ' ... complex order processing logic ...
    
    ' Send a notification. This code doesn't know or care if it's an
    ' email or a log entry. It just calls the method from the interface.
    notifier.SendNotification "Order #" & orderID & " has been successfully processed."
End Sub
```

**Output:**
```
Processing order #101...
--- SENDING EMAIL ---
Message: Order #101 has been successfully processed.
---------------------

Processing order #102...
Writing to log file: Order #102 has been successfully processed.
```

As you can see, the `ProcessOrder` sub works with both objects identically. We can create a new `CTextMessageNotifier` class in the future, and as long as it implements `INotifier`, we can pass it to `ProcessOrder` without changing a single line of that procedure's code. This makes the system incredibly flexible and extensible.
