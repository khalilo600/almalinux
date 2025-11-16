# 26: Creating a Custom Data Collection Class

After creating a class for a single object (like `CCustomer`), the next logical step is to create a **collection class** to manage a group of those objects.

A custom collection class is a wrapper around VBA's built-in `Collection` object. It provides a way to create a strongly-typed collection, meaning it can be designed to hold only one type of object (e.g., only `CCustomer` objects).

## Why Create a Collection Class?

-   **Type Safety:** A standard `Collection` can hold anything (strings, numbers, different object types). A custom collection ensures you can only add the correct type of object, preventing errors.
-   **Custom Methods:** You can add custom methods to your collection, such as `.LoadByCountry` or `.GetTotalSales`, that operate on the entire set of objects.
-   **Encapsulation:** It hides the implementation details of how the collection is managed.

## Example: A `CCustomers` Collection

This class will be designed to hold a group of `CCustomer` objects (from the previous topic).

### 1. Create the Collection Class Module

1.  Create a new Class Module and name it `CCustomers`.

### 2. Write the Collection Class Code

```vba
' In Class Module: CCustomers

Option Explicit

' Private variable to hold the collection
Private m_Collection As Collection

' The Initialize event is the constructor for the class
Private Sub Class_Initialize()
    Set m_Collection = New Collection
End Sub

' --- Public Interface --- 

' A custom Add method that only accepts CCustomer objects
Public Sub Add(ByVal cust As CCustomer)
    ' Use the customer's ID as the key for the collection
    m_Collection.Add Item:=cust, Key:=CStr(cust.ID)
End Sub

' A custom Item method to retrieve a customer by ID
Public Function Item(ByVal customerID As Long) As CCustomer
    Set Item = m_Collection.Item(CStr(customerID))
End Function

' A custom Remove method
Public Sub Remove(ByVal customerID As Long)
    m_Collection.Remove CStr(customerID)
End Sub

' A read-only Count property
Public Property Get Count() As Long
    Count = m_Collection.Count
End Property

' This allows you to use a For Each loop on your custom collection
Public Property Get NewEnum() As IUnknown
    Set NewEnum = m_Collection.[_NewEnum]
End Property

' --- Custom Method --- 

' A method to load all customers from a specific country
Public Sub LoadByCountry(ByVal country As String)
    Dim rs As DAO.Recordset
    Dim sql As String
    
    sql = "SELECT CustomerID FROM tblCustomers WHERE Country = '" & country & "'"
    Set rs = CurrentDb.OpenRecordset(sql)
    
    Do While Not rs.EOF
        Dim cust As New CCustomer
        cust.LoadByID rs!CustomerID
        Me.Add cust ' Use our own Add method
        rs.MoveNext
    Loop
    
    rs.Close
    Set rs = Nothing
End Sub
```
**Important:** For the `For Each` loop to work, you must go to the `NewEnum` property procedure, open the `Tools > Procedure Attributes` menu, select `NewEnum` from the dropdown, click `Advanced`, and set the `Procedure ID` to `-4`.

### 3. Use the Custom Collection

Now, in a form or standard module, you can work with this powerful, custom collection.

```vba
' In a Standard Module

Sub TestCustomerCollection()
    ' Create an instance of our collection class
    Dim customersInUK As New CCustomers
    
    ' Call our custom method to load the data
    customersInUK.LoadByCountry "UK"
    
    Debug.Print "Found " & customersInUK.Count & " customers in the UK."
    
    ' Loop through the strongly-typed collection
    Dim cust As CCustomer
    For Each cust In customersInUK
        Debug.Print cust.ID & " - " & cust.FullName
    Next cust
    
    ' Get a specific customer from the collection
    Dim specificCust As CCustomer
    Set specificCust = customersInUK.Item(105) ' Assuming a customer with ID 105 exists
    Debug.Print "Found specific customer: " & specificCust.FullName
End Sub
```
