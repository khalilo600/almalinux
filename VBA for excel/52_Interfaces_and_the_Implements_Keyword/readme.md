# 52: Interfaces and the `Implements` Keyword

An **interface** is like a contract. It defines a set of properties and methods that a class *must* have, but it doesn't provide any of the code for them. It's a blueprint for a blueprint.

In VBA, an interface is simply a Class Module that contains only the declarations for `Public` procedures.

When another class **implements** that interface, it is contractually obligated to provide code for every single property and method defined in the interface.

This is a cornerstone of **polymorphism**, allowing you to write code that can work with different objects in a similar way, as long as they all share the same interface.

## Example: A `IShape` Interface

Let's create an interface that defines what it means to be a "shape" in our program. A shape must have a name and must be able to calculate its area.

### Step 1: Create the Interface (`IShape`)

1.  Create a new Class Module and name it `IShape` (the "I" prefix is a common convention for interfaces).
2.  Add the following code. This is just a list of procedures; there is no implementation code.

```vba
' In Class Module: IShape

Option Explicit

' All shapes must have a Name property
Public Property Get Name() As String
End Property

' All shapes must have an Area property (read-only)
Public Property Get Area() As Double
End Property

' All shapes must have a Draw method
Public Sub Draw()
End Sub
```

### Step 2: Create Concrete Classes that Implement the Interface

Now we will create two different classes, `CRectangle` and `CCircle`, that both fulfill the `IShape` contract.

**Class `CRectangle`:**
```vba
' In Class Module: CRectangle

Option Explicit

' Tell VBA that this class signs the IShape contract
Implements IShape

Public Width As Double
Public Height As Double

' --- We MUST now provide code for all of IShape's procedures ---

Private Property Get IShape_Name() As String
    IShape_Name = "Rectangle"
End Property

Private Property Get IShape_Area() As Double
    IShape_Area = Width * Height
End Property

Private Sub IShape_Draw()
    Debug.Print "Drawing a " & Me.Width & "x" & Me.Height & " rectangle."
End Sub
```

**Class `CCircle`:**
```vba
' In Class Module: CCircle

Option Explicit

Implements IShape

Public Radius As Double

' --- Implementation of the IShape contract ---

Private Property Get IShape_Name() As String
    IShape_Name = "Circle"
End Property

Private Property Get IShape_Area() As Double
    Const pi = 3.14159
    IShape_Area = pi * (Radius ^ 2)
End Property

Private Sub IShape_Draw()
    Debug.Print "Drawing a circle with radius " & Me.Radius & "."
End Sub
```
**Important:** Notice that the implemented procedures are `Private` and are named `InterfaceName_ProcedureName`.

### Step 3: Use the Interface Polymorphically

Now, in a standard module, we can write code that works with *any* object that is an `IShape`, without needing to know if it's a `CRectangle` or a `CCircle`.

```vba
' In a Standard Module

Sub TestShapes()
    Dim myShapes As Collection
    Set myShapes = New Collection
    
    Dim rect As CRectangle
    Set rect = New CRectangle
    rect.Width = 10
    rect.Height = 5
    
    Dim circ As CCircle
    Set circ = New CCircle
    circ.Radius = 3
    
    ' Add both objects to the collection
    myShapes.Add rect
    myShapes.Add circ
    
    ' --- Polymorphic Code ---
    Dim currentShape As IShape ' Declare as the INTERFACE type
    
    For Each currentShape In myShapes
        Debug.Print "Shape Type: " & currentShape.Name
        Debug.Print "Shape Area: " & currentShape.Area
        currentShape.Draw
        Debug.Print "---"
    Next currentShape
End Sub
```
When you run `TestShapes`, the `currentShape` variable will hold a `CRectangle` in the first loop and a `CCircle` in the second. But because both objects implement `IShape`, the code `currentShape.Area` works perfectly, calling the correct area calculation for each specific shape.
