# 30: Creating and Using a Custom Class

This topic builds on the introduction to class modules by showing you how to take the class we defined (`CEmployee`) and use it in your code to create and manage objects.

## The `CEmployee` Class

First, let's put all the pieces from the previous topic into a single class module named `CEmployee`.

```vba
'--- In Class Module: CEmployee ---

Option Explicit

' Private member variables to hold the object's data
Private m_firstName As String
Private m_lastName As String
Private m_employeeID As Long

' Public properties to provide controlled access to the data
Public Property Get FirstName() As String
    FirstName = m_firstName
End Property

Public Property Let FirstName(ByVal value As String)
    m_firstName = Trim(value) ' Good practice to clean inputs
End Property

Public Property Get LastName() As String
    LastName = m_lastName
End Property

Public Property Let LastName(ByVal value As String)
    m_lastName = Trim(value)
End Property

Public Property Get EmployeeID() As Long
    EmployeeID = m_employeeID
End Property

Public Property Let EmployeeID(ByVal value As Long)
    If value > 0 Then ' Add some validation
        m_employeeID = value
    End If
End Property

' Public method to perform an action
Public Function FullName() As String
    FullName = Me.FirstName & " " & Me.LastName
End Function

' Public method to display the object's info
Public Sub DisplayInfo()
    Dim info As String
    info = "--- Employee Details ---" & vbCrLf
    info = info & "ID: " & Me.EmployeeID & vbCrLf
    info = info & "Full Name: " & Me.FullName()
    MsgBox info
End Sub
```

## Using the Custom Class

Now that we have our `CEmployee` blueprint, we can use it in a **standard module** to create instances (objects) of that class.

### The `New` Keyword

To create an object from a class, you must first declare a variable of the class type, and then instantiate it using the `New` keyword.

`Dim myEmployee As CEmployee`
`Set myEmployee = New CEmployee`

Or, you can combine them:

`Dim myEmployee As New CEmployee`

### Example Code

Place this code in a **standard module**.

```vba
'--- In a Standard Module ---

Sub ManageEmployees()
    ' --- Create the first employee object ---
    Dim emp1 As CEmployee
    Set emp1 = New CEmployee
    
    ' Assign data to the object using its properties
    emp1.FirstName = "John"
    emp1.LastName = "Doe"
    emp1.EmployeeID = 101
    
    ' Call the object's methods
    MsgBox emp1.FullName() ' Calls the FullName function
    emp1.DisplayInfo()       ' Calls the DisplayInfo sub
    
    
    ' --- Create a second employee object ---
    Dim emp2 As New CEmployee
    
    emp2.FirstName = "Jane"
    emp2.LastName = "Smith"
    emp2.EmployeeID = 102
    
    ' Each object is independent and holds its own data
    emp2.DisplayInfo()
    
    
    ' --- Using objects in a collection ---
    Dim allEmployees As Collection
    Set allEmployees = New Collection
    
    allEmployees.Add emp1
    allEmployees.Add emp2
    
    ' Loop through the collection of objects
    Dim currentEmp As CEmployee
    For Each currentEmp In allEmployees
        Debug.Print "Processing employee: " & currentEmp.FullName()
    Next currentEmp
    
    ' Clean up memory
    Set emp1 = Nothing
    Set emp2 = Nothing
    Set allEmployees = Nothing
End Sub
```

This example demonstrates the power of classes. You can create multiple, independent `CEmployee` objects, each with its own set of data. You can then treat these objects just like any other variable, even storing them in collections or arrays to manage them as a group.
