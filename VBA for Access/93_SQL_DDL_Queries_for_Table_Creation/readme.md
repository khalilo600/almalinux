# 93: SQL DDL Queries for Table Creation

In addition to using the DAO object model (`TableDef`, `CreateField`), you can also create and modify tables using **Data Definition Language (DDL)** queries.

DDL is a subset of SQL that deals with defining and managing database objects. The main commands are:
-   `CREATE TABLE`
-   `ALTER TABLE`
-   `DROP TABLE`
-   `CREATE INDEX`

You can execute these SQL statements directly from VBA using `CurrentDb.Execute`.

## Advantages and Disadvantages

-   **Pros:**
    -   The SQL syntax is standard and may be more familiar to developers coming from other database platforms.
    -   A single `CREATE TABLE` statement can be more concise than the many lines of code required to create and append DAO objects.
    -   It's easy to store DDL statements in a text file or table and execute them.

-   **Cons:**
    -   The syntax can be complex and unforgiving.
    -   You have less granular control over specific Access-only field properties compared to the DAO object model.

## `CREATE TABLE`

This statement creates a new table with all its fields defined.

**Syntax:**
`CREATE TABLE TableName (FieldName1 DataType [Constraint], FieldName2 DataType [Constraint], ...);`

### Example

```vba
Sub CreateTableWithSQL()
    Dim strSQL As String
    
    strSQL = "CREATE TABLE tblInvoices (" & _
                "InvoiceID LONG CONSTRAINT PK_Invoices PRIMARY KEY, " & _
                "CustomerID LONG, " & _
                "InvoiceDate DATETIME, " & _
                "Amount CURRENCY, " & _
                "Notes MEMO);"
                
    On Error Resume Next
    CurrentDb.Execute "DROP TABLE tblInvoices;" ' Delete old table if it exists
    On Error GoTo 0
    
    CurrentDb.Execute strSQL, dbFailOnError
    
    MsgBox "Table 'tblInvoices' created successfully."
End Sub
```
-   **Data Types:** You use SQL data types (`LONG`, `TEXT(50)`, `DATETIME`, `CURRENCY`, `MEMO`).
-   **Constraints:** You can define a `PRIMARY KEY` directly in the statement.

## `ALTER TABLE`

This statement modifies an existing table. You can use it to add, delete, or modify columns.

### Example

```vba
Sub AlterTableWithSQL()
    Dim strSQL As String
    
    ' Add a new column named "IsPaid" of type YESNO (Boolean)
    strSQL = "ALTER TABLE tblInvoices ADD COLUMN IsPaid YESNO;"
    CurrentDb.Execute strSQL, dbFailOnError
    
    ' Change the data type of a column
    ' strSQL = "ALTER TABLE tblInvoices ALTER COLUMN Notes TEXT(255);"
    ' CurrentDb.Execute strSQL, dbFailOnError
    
    ' Delete a column
    ' strSQL = "ALTER TABLE tblInvoices DROP COLUMN Notes;"
    ' CurrentDb.Execute strSQL, dbFailOnError
    
    MsgBox "Table 'tblInvoices' has been altered."
End Sub
```

## `CREATE INDEX`

You can create an index on a field to improve query performance.

### Example

```vba
Sub CreateIndexWithSQL()
    Dim strSQL As String
    
    ' Create a non-unique index on the CustomerID foreign key field
    strSQL = "CREATE INDEX IX_CustomerID ON tblInvoices (CustomerID);"
    
    CurrentDb.Execute strSQL, dbFailOnError
    
    MsgBox "Index on CustomerID has been created."
End Sub
```

Using DDL queries is a fast and powerful way to manage your database schema, especially for setup or migration routines where you need to build or modify many tables at once.
