# 25: Introduction to Class Modules in Access

While most Access VBA is written in form and report modules, **Class Modules** are essential for creating more advanced, organized, and reusable applications. 

A class module is a blueprint for creating your own custom objects. An object combines both data (properties) and behavior (methods) into a single, self-contained unit.

## Why Use Classes in Access?

-   **Model Real-World Things:** You can create objects that represent the things your database is about, like a `Customer`, an `Invoice`, or a `Product`. This makes your code more intuitive.
-   **Encapsulation:** A class can hide its internal complexity. For example, a `CInvoice` object could have a `.CalculateTotal` method. The form that uses the invoice object doesn't need to know *how* the total is calculated, only that it can ask the object to do it.
-   **Centralize Business Logic:** Instead of scattering your business rules across dozens of different form events, you can centralize them in your class modules. This makes your application much easier to maintain and update.

## Example: A Simple `CCustomer` Class

Let's create a class to represent a single customer. It will hold the customer's data and have a method to return their full name.

### 1. Create the Class Module

1.  In the VBE, go to `Insert > Class Module`.
2.  In the Properties window (F4), change the `(Name)` of the class to `CCustomer`.

### 2. Write the Class Code

```vba
' In Class Module: CCustomer

Option Explicit

' Private member variables to hold the data
Private m_ID As Long
Private m_FirstName As String
Private m_LastName As String
Private m_JoinDate As Date

' Public properties to provide controlled access to the data
Public Property Get ID() As Long
    ID = m_ID
End Property

Public Property Get FirstName() As String
    FirstName = m_FirstName
End Property
Public Property Let FirstName(ByVal value As String)
    m_FirstName = value
End Property

Public Property Get LastName() As String
    LastName = m_LastName
End Property
Public Property Let LastName(ByVal value As String)
    m_LastName = value
End Property

Public Property Get JoinDate() As Date
    JoinDate = m_JoinDate
End Property

' A public method (behavior)
Public Function FullName() As String
    FullName = Trim(m_FirstName & " " & m_LastName)
End Function

' A sub to load data into the object
Public Sub LoadByID(ByVal customerID As Long)
    Dim rs As DAO.Recordset
    Set rs = CurrentDb.OpenRecordset("SELECT * FROM tblCustomers WHERE CustomerID = " & customerID)
    
    If Not rs.EOF Then
        m_ID = rs!CustomerID
        m_FirstName = rs!FirstName
        m_LastName = rs!LastName
        m_JoinDate = rs!JoinDate
    End If
    
    rs.Close
    Set rs = Nothing
End Sub
```

### 3. Use the Custom Object

Now, in a form or a standard module, you can create and use instances of your `CCustomer` object.

```vba
' In a Form or Standard Module

Sub TestCustomerClass()
    ' Create a new instance of our custom object
    Dim cust As New CCustomer
    
    ' Call the LoadByID method to populate the object
    cust.LoadByID 101
    
    ' Now we can use the object's properties and methods
    If cust.ID > 0 Then
        MsgBox "Customer Name: " & cust.FullName()
        MsgBox cust.FirstName & " joined on " & cust.JoinDate
    Else
        MsgBox "Customer not found."
    End If
    
    Set cust = Nothing
End Sub
```

This is a simple example, but it demonstrates the core principle: the `CCustomer` class is now responsible for all the logic related to a customer, including how to load itself from the database. The form code just needs to create the object and ask it for the information it needs.
