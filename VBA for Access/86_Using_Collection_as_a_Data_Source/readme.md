# 86: Using a Collection as a Data Source

This is a highly advanced technique that allows you to use a custom collection of objects as the `Recordset` for an Access form. This completely decouples your form from the database, allowing you to display data from any source (e.g., a web API, a text file, a complex business object) as long as you can load it into a collection.

This technique relies on a special, undocumented feature of the `Form.Recordset` property.

## The Process

1.  **Create a Class:** You need a class module for the objects you want to display (e.g., `CProduct`).
2.  **Populate a Collection:** Create a standard VBA `Collection` and fill it with instances of your custom class.
3.  **Convert to a Recordset:** Write a special function that converts the `Collection` of objects into a disconnected `ADODB.Recordset`.
4.  **Bind the Form:** Set the form's `.Recordset` property to this newly created, in-memory recordset.

## Example: Displaying Objects on a Form

### 1. The `CProduct` Class

```vba
' In Class Module: CProduct

Public ID As Long
Public ProductName As String
Public UnitPrice As Currency
```

### 2. The Conversion Function

This function takes a collection of `CProduct` objects and converts it into an ADO recordset.

```vba
' In a Standard Module
' Requires reference to ADO library

Public Function ProductCollectionToRecordset(ByVal colProducts As Collection) As ADODB.Recordset
    Dim rs As New ADODB.Recordset
    Dim prod As CProduct
    
    ' Define the fields for the in-memory recordset
    rs.Fields.Append "ID", adInteger
    rs.Fields.Append "ProductName", adVarChar, 255
    rs.Fields.Append "UnitPrice", adCurrency
    
    rs.Open
    
    ' Loop through the collection and add a row to the recordset for each object
    For Each prod In colProducts
        rs.AddNew
        rs!ID = prod.ID
        rs!ProductName = prod.ProductName
        rs!UnitPrice = prod.UnitPrice
        rs.Update
    Next prod
    
    rs.MoveFirst
    Set ProductCollectionToRecordset = rs
End Function
```

### 3. The Form Code

**Setup:**
-   An unbound form named `frmProducts`.
-   Three textboxes on the form: `txtID`, `txtProductName`, `txtUnitPrice`.
-   Set the `Control Source` of each textbox to the corresponding field name (`ID`, `ProductName`, `UnitPrice`).

**VBA Code:**

```vba
' In the code module for frmProducts

Private Sub Form_Load()
    ' 1. Create a collection of custom objects
    Dim myProducts As New Collection
    Dim p As CProduct
    
    Set p = New CProduct: p.ID = 1: p.ProductName = "Widget": p.UnitPrice = 19.99
    myProducts.Add p
    
    Set p = New CProduct: p.ID = 2: p.ProductName = "Gadget": p.UnitPrice = 25.5
    myProducts.Add p
    
    ' 2. Convert the collection to a recordset
    Dim rs As ADODB.Recordset
    Set rs = ProductCollectionToRecordset(myProducts)
    
    ' 3. Bind the form to the in-memory recordset
    Set Me.Recordset = rs
    
    Set rs = Nothing
End Sub
```

### How It Works

When you open `frmProducts`, the `Form_Load` event fires. It creates a collection of custom `CProduct` objects. It then calls the conversion function to create a disconnected ADO recordset that has the same data and structure as the collection. 

The final, crucial line `Set Me.Recordset = rs` tells the form to stop looking at the database and to use this in-memory recordset as its data source instead. The form is now fully functional (you can navigate, sort, filter) but is completely disconnected from the database tables.

This is a very advanced pattern, but it provides the ultimate level of abstraction between your user interface (the View) and your data source (the Model).
