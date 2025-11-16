# 07: Intro to DAO vs. ADO

When you need to manipulate data in your database using VBA, you need to use a data access technology. For Access, there are two main options: **DAO** and **ADO**.

## DAO: Data Access Objects

-   **What it is:** DAO is the native data access model for the Access/Jet database engine. It is specifically designed to work with `.accdb` and `.mdb` files.
-   **Object Library:** `Microsoft Office XX.X Access database engine Object Library` (where XX.X is your version). This reference is usually enabled by default in Access.
-   **Key Objects:** `Database`, `Recordset`, `TableDef`, `QueryDef`.
-   **Connection:** You typically get a `Database` object by using the `CurrentDb` function.

**When to use DAO:**
-   When you are working exclusively within an Access database (`.accdb`).
-   When you need to manipulate the structure of the database itself (e.g., create tables and fields, which is easier with DAO's `TableDef` objects).
-   It is generally considered faster and more efficient for working with Access data than ADO.

**DAO is the default and recommended choice for most Access-to-Access database operations.**

### DAO Example Snippet

```vba
' Requires reference to "Microsoft Office XX.X Access database engine Object Library"

Dim db As DAO.Database
Dim rs As DAO.Recordset

' Get the current database
Set db = CurrentDb

' Open a recordset on the Employees table
Set rs = db.OpenRecordset("SELECT * FROM Employees")

' ... loop through records ...

rs.Close
Set rs = Nothing
Set db = Nothing
```

## ADO: ActiveX Data Objects

-   **What it is:** ADO is a more general-purpose data access model from Microsoft. It is designed to connect to a wide variety of data sources, not just Access.
-   **Object Library:** `Microsoft ActiveX Data Objects X.X Library` (you must manually add this reference in the VBE).
-   **Key Objects:** `Connection`, `Recordset`, `Command`.
-   **Connection:** You must create a `Connection` object and provide it with a connection string.

**When to use ADO:**
-   When you need to connect to an external, non-Access database from within your Access application (e.g., **SQL Server**, **Oracle**, **MySQL**).
-   When you are writing code in another application (like Excel) and need to connect to an Access database.
-   When you need to use features specific to ADO, like disconnected recordsets.

### ADO Example Snippet

```vba
' Requires reference to "Microsoft ActiveX Data Objects X.X Library"

Dim conn As ADODB.Connection
Dim rs As ADODB.Recordset

Set conn = New ADODB.Connection
Set rs = New ADODB.Recordset

' Open a connection to the current database
conn.Open "Provider=Microsoft.ACE.OLEDB.12.0;" & _
          "Data Source=" & CurrentProject.FullName

' Open a recordset
rs.Open "SELECT * FROM Employees", conn, adOpenStatic, adLockReadOnly

' ... loop through records ...

rs.Close
conn.Close
Set rs = Nothing
Set conn = Nothing
```

## Summary

| Feature | DAO | ADO |
| :--- | :--- | :--- |
| **Primary Use** | Access-to-Access | Connecting to any data source |
| **Default?** | Yes, in Access | No, must add reference |
| **Performance** | Generally faster within Access | Generally slower for Access data |
| **Connection** | Simple (`CurrentDb`) | Requires `Connection` object and string |
| **Flexibility** | Limited to Jet/ACE engine | Highly flexible, can connect to almost anything |

**Conclusion:** If your front-end and back-end are both in Access, **use DAO**. If you need to connect your Access front-end to an external database like SQL Server, **use ADO**.
