# 29: Introduction to Class Modules

Up to this point, you have worked with data (in variables) and behaviors (in `Sub` and `Function` procedures). A **Class Module** allows you to combine both data and behavior into a single, reusable object definition. In essence, a class is a blueprint for creating your own custom objects.

Think of built-in Excel objects you already use: a `Worksheet` object has data (properties) like `.Name` and `.Visible`, and it has behaviors (methods) like `.Delete` and `.Copy`. Class modules let you create your own objects just like that.

## Why Use Class Modules?

-   **Organization:** They help you model real-world things (like an Employee, an Invoice, or a Product) by grouping the data and actions related to that thing in one place.
-   **Reusability:** Once you define a class, you can create multiple instances (objects) of it, just like you can have multiple `Worksheet` objects in a workbook.
-   **Maintainability:** Code becomes cleaner and easier to manage, especially in large projects.

## Creating a Class Module

1.  In the VBE, go to `Insert` > `Class Module`.
2.  In the Properties window (F4), give your class a meaningful name. By convention, class names often have a prefix like `C` or `cls`. Let's name it `CEmployee`.

## Key Components of a Class

### 1. Member Variables (Data)

These are private variables declared at the top of the class module. They hold the internal data for the object.

```vba
' In the CEmployee Class Module

Private m_firstName As String
Private m_lastName As String
Private m_employeeID As Long
```
*Convention: Use a prefix like `m_` for private member variables to distinguish them from other variables.*

### 2. Properties (Access to Data)

You should not allow code outside the class to directly change the member variables. Instead, you provide controlled access through **Property Procedures**.

-   `Property Get`: A function that *retrieves* the value of a property.
-   `Property Let`: A sub that *assigns* a value to a property.

```vba
' In the CEmployee Class Module

'-- FirstName Property --
Public Property Get FirstName() As String
    FirstName = m_firstName
End Property

Public Property Let FirstName(ByVal value As String)
    m_firstName = value
End Property

'-- LastName Property --
Public Property Get LastName() As String
    LastName = m_lastName
End Property

Public Property Let LastName(ByVal value As String)
    m_lastName = value
End Property
```

### 3. Methods (Behaviors)

Methods are simply `Public Sub` or `Public Function` procedures inside the class module. They define the actions the object can perform.

```vba
' In the CEmployee Class Module

Public Function FullName() As String
    FullName = m_firstName & " " & m_lastName
End Function

Public Sub Display()
    MsgBox "ID: " & m_employeeID & vbCrLf & "Name: " & Me.FullName
End Sub
```
*Note: Inside a class, `Me` refers to the specific instance of the object itself.*

In the next topic, we will see how to put all this together and actually *use* the `CEmployee` class to create objects.
