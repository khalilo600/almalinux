# 85: Advanced Class Module Techniques

Beyond the basics of properties and methods, you can use more advanced techniques in your class modules to create richer and more interconnected object models.

## The `Class_Terminate` Event

Just as `Class_Initialize` is the constructor for a class (it runs when the object is created), `Class_Terminate` is the **destructor**. It runs automatically when the object is destroyed (i.e., when it goes out of scope or is set to `Nothing`).

This is the perfect place to perform any necessary cleanup, such as closing object references held by the class.

```vba
' In Class Module: CDataConnection

Private m_conn As ADODB.Connection

Private Sub Class_Initialize()
    ' Constructor: Open the connection
    Set m_conn = New ADODB.Connection
    m_conn.Open "..."
    Debug.Print "Connection opened."
End Sub

Private Sub Class_Terminate()
    ' Destructor: Close the connection
    If Not m_conn Is Nothing Then
        If m_conn.State = adStateOpen Then
            m_conn.Close
        End If
    End If
    Set m_conn = Nothing
    Debug.Print "Connection closed and cleaned up."
End Sub

' In a Standard Module
Sub TestConnection()
    Dim dataConn As New CDataConnection
    ' ... use the dataConn object ...
    Set dataConn = Nothing ' This line triggers the Class_Terminate event
End Sub
```

## Creating Parent-Child Relationships

Sometimes you want an object in a collection (a "child") to be able to refer back to the collection that contains it (the "parent"). You can achieve this by creating a `Parent` property on the child object.

**Example:** An `CInvoice` object contains a collection of `CLineItem` objects. Each `CLineItem` should know which invoice it belongs to.

**The Child Class (`CLineItem`):**

```vba
' In Class Module: CLineItem

' Private variable to hold a reference to the parent
Private m_Parent As CInvoice

Public Description As String
Public Amount As Currency

' A read-only property to get the parent
Public Property Get Parent() As CInvoice
    Set Parent = m_Parent
End Property

' A "Friend" property to set the parent. "Friend" means it can only
' be called by other modules within the same VBA project.
Friend Property Set Parent(ByVal parentInvoice As CInvoice)
    Set m_Parent = parentInvoice
End Property
```

**The Parent Class (`CInvoice`):**

When the parent adds a child to its collection, it also sets the child's `Parent` property to itself.

```vba
' In Class Module: CInvoice

Private m_LineItems As Collection

Private Sub Class_Initialize()
    Set m_LineItems = New Collection
End Sub

Public Sub AddLineItem(ByVal desc As String, ByVal amt As Currency)
    Dim newItem As New CLineItem
    newItem.Description = desc
    newItem.Amount = amt
    
    ' Set the back-reference to the parent (this invoice object)
    Set newItem.Parent = Me
    
    m_LineItems.Add newItem
End Sub

' A method to demonstrate the link
Public Sub ShowLineItemInvoiceIDs()
    Dim item As CLineItem
    For Each item In m_LineItems
        ' The line item can now access properties of its parent invoice
        Debug.Print "Item '" & item.Description & "' belongs to Invoice #" & item.Parent.InvoiceID
    Next item
End Sub

Public Property Get InvoiceID() As Long
    ' ... code to get ID ...
End Property
```

This creates a robust, two-way link between parent and child objects, allowing for more complex and intelligent object models.
